#!/usr/bin/env node
/**
 * Gera catalog/ui-nova.catalog.schema.json, um catálogo A2UI v1.0, a partir do CÓDIGO da ui-nova.
 *
 * Fontes (só leitura):
 *   - ui-nova-docs/app/generated/components/*.json  → props, controls, defaults, descrições, eventos, slots
 *   - ui-nova-build/src/components/**\/*.types.ts   → props `json` resolvidas via TS Compiler API (lib/resolve-ts.mjs)
 *   - ui-nova-build/src/icons/registry.ts           → iconNames, o registry de ícones exportado pela lib (→ $defs/IconName, D7)
 *   - scripts/catalog.config.mjs                    → DECISÕES (onda, nome, bind, slots, actions, exclusões)
 *   - catalog/vendor/basic-functions.v1_0.json      → funções do catálogo básico A2UI v1.0 (Apache-2.0), reusadas
 *
 * Formato alvo: a2ui-project/a2ui specification/v1_0/json/catalog_definition.json
 *   - refs externos SOMENTE para common_types.json (regra da spec v1.0)
 *   - cada componente: { component: { const: Nome } }; sem oneOf/anyOf no topo (ComponentDefinition)
 *   - metadados próprios em metadata.extensions.ui_nova (chave UAX #31)
 *
 * Uso: node scripts/gen-catalog.mjs [--check]
 *   --check: só valida a estrutura e falha se o arquivo commitado divergir do gerado (para CI)
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ENTRIES, ADAPTER_PRIMITIVES, GLOBAL_EXCLUDED_PROPS } from './catalog.config.mjs'
import { loadTypeScript, createResolver } from './lib/resolve-ts.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const META = process.env.UI_NOVA_META || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../docs/app/generated')
const LIB = process.env.UI_NOVA_SRC || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const OUT = path.join(ROOT, 'catalog/ui-nova.catalog.schema.json')
const CHECK = process.argv.includes('--check')

// D3: id https:// servido pela doc. Domínio provisório, trocado com A2UI_BASE_URL=https://seu-dominio
const BASE_URL = (process.env.A2UI_BASE_URL || 'https://ui-nova.example.com').replace(/\/+$/, '')
const CATALOG_ID = `${BASE_URL}/a2ui/catalog/v1.json`
const LEGACY_CATALOG_ID = 'urn:vueui-nova-kit:a2ui:catalog:v1'
// D8: cores só por token semântico; o renderer traduz para --v-color-*
const COLOR_TOKENS = ['primary', 'info', 'success', 'warning', 'danger', 'neutral']
const CT = (name) => ({ $ref: `common_types.json#/$defs/${name}` })

const index = JSON.parse(fs.readFileSync(path.join(META, 'components-index.json'), 'utf8'))
const meta = Object.fromEntries(
  fs.readdirSync(path.join(META, 'components')).map((f) => {
    const c = JSON.parse(fs.readFileSync(path.join(META, 'components', f), 'utf8'))
    return [c.name, c]
  }),
)

// ------------------------------------------------------------------ checagens de consistência config × código
const missing = Object.keys(meta).filter((n) => !ENTRIES[n])
const extra = Object.keys(ENTRIES).filter((n) => !meta[n])
if (missing.length || extra.length) {
  console.error('config desatualizado. Sem decisão:', missing, '| inexistentes no código:', extra)
  process.exit(1)
}

// ------------------------------------------------------------------ IconName: registry da lib (D7)
function collectIconNames() {
  const rel = 'src/icons/registry.ts'
  const file = path.join(LIB, rel)
  if (!fs.existsSync(file)) {
    console.error(`${rel} não existe em ${LIB}: atualize a lib (vueui-nova-kit exporta iconNames desde a decisão D7)`)
    process.exit(1)
  }
  const block = fs.readFileSync(file, 'utf8').match(/export const iconNames = \[([\s\S]*?)\] as const/)?.[1] || ''
  const names = [...block.matchAll(/'([\w-]+)'/g)].map((m) => m[1])
  if (!names.length) throw new Error(`${rel}: iconNames vazio`)
  return { names: [...new Set(names)].sort(), sources: [rel] }
}
const icons = collectIconNames()

// ------------------------------------------------------------------ TS resolver só para os componentes v1
const v1 = Object.entries(ENTRIES).filter(([, e]) => e.wave === 'v1')
const ts = loadTypeScript([process.env.TS_FROM, path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../docs'), LIB].filter(Boolean))
const typeFiles = v1.map(([n]) => path.join(LIB, meta[n].typesFile)).filter((f) => fs.existsSync(f))
const resolver = createResolver(ts, typeFiles)
const tsProps = Object.fromEntries(
  v1.map(([n]) => [n, resolver.propsOf(path.join(LIB, meta[n].typesFile), `${n}Props`) || {}]),
)

// ------------------------------------------------------------------ helpers de conversão
const DYN = { string: 'DynamicString', number: 'DynamicNumber', boolean: 'DynamicBoolean' }
const report = { excludedNonSerializable: {}, excludedByDecision: {} }

/** Schema resolvido do TS → valor dinâmico do A2UI (literal OU {"@path"} OU {"@call"}). */
function dynamicFrom(schema) {
  if (!schema) return CT('DynamicValue')
  if (schema.$ref) return schema
  if (DYN[schema.type]) return CT(DYN[schema.type])
  if (schema.type === 'array' && schema.items?.type === 'string' && !schema.items.enum) return CT('DynamicStringList')
  if (schema.enum) return { oneOf: [{ enum: schema.enum }, CT('DataBinding')] }
  if (schema.anyOf?.every((s) => DYN[s.type])) return CT('DynamicValue')
  // objetos/arrays estruturados: literal tipado OU ligação a um path do data model
  return { oneOf: [schema, CT('DataBinding')] }
}

function rewriteLocalRefs(node) {
  if (Array.isArray(node)) return node.map(rewriteLocalRefs)
  if (node && typeof node === 'object') {
    const out = {}
    for (const [k, v] of Object.entries(node)) {
      if (k === '$ref' && typeof v === 'string') {
        const name = v.split('/').pop()
        out[k] = ['DynamicString', 'DynamicNumber', 'DynamicBoolean', 'DynamicValue', 'DynamicStringList', 'ChildList', 'Child', 'Action', 'DataBinding'].includes(name)
          ? `common_types.json#/$defs/${name}`
          : `#/$defs/${name}`
      } else out[k] = rewriteLocalRefs(v)
    }
    return out
  }
  return node
}

function propSchema(compName, p) {
  const t = tsProps[compName]?.[p.name]
  const kind = p.control?.kind
  let s
  if (/icon$/i.test(p.name) && (kind === 'text' || t?.schema?.$ref?.endsWith('IconName'))) s = { $ref: '#/$defs/IconName' }
  else if (kind === 'text') s = CT('DynamicString')
  else if (kind === 'boolean') s = CT('DynamicBoolean')
  else if (kind === 'number') s = CT('DynamicNumber')
  else if (kind === 'select') {
    const isNum = p.control.options.every((o) => typeof o === 'number')
    s = { type: isNum ? 'number' : 'string', enum: p.control.options }
  } else {
    // json / sem control → tipo real do .types.ts
    if (!t || t.schema === null) return null
    s = dynamicFrom(rewriteLocalRefs(t.schema))
  }
  const desc = p.description || t?.description
  if (desc) s = { ...s, description: desc }
  if (p.defaultValue !== undefined && p.defaultValue !== null && kind !== 'json') s = { ...s, default: p.defaultValue }
  return s
}

function slotProps(name, entry, excludedSchemas) {
  const out = {}
  for (const [slot, target] of Object.entries(entry.slots || {})) {
    if (target === 'child') out.child = { ...CT('Child'), description: `Conteúdo do slot \`${slot}\` (ID de um componente).` }
    else if (target === 'children') out.children = { ...CT('ChildList'), description: `Filhos do slot \`${slot}\` (lista de IDs ou template ligado a um array).` }
    else if (target === 'actions' || target === 'footer')
      out[target] = { ...CT('ChildList'), description: `Componentes do slot \`${slot}\` (tipicamente Buttons).` }
    else if (target === 'tabs') {
      const item = excludedSchemas.items?.items || { type: 'object', properties: {} }
      out.tabs = {
        type: 'array',
        description: 'Abas: metadados do item (de `items` no .types.ts) + `child` renderizado quando a aba está ativa.',
        items: {
          ...item,
          // ids/testIds de DOM nunca vêm do agente (mesma regra de GLOBAL_EXCLUDED_PROPS)
          properties: { ...omit(item.properties, GLOBAL_EXCLUDED_PROPS), child: CT('Child') },
          required: [...new Set([...(item.required || []), 'child'])],
        },
      }
    } else if (target.startsWith('label:')) {
      const prop = target.split(':')[1]
      out[prop] = { ...CT('DynamicString'), description: `Texto do slot \`${slot}\`.` }
    }
  }
  return out
}

/**
 * Caminhos (a.b.c, arrays implícitos) de props que o renderer converte: datas ISO → Date e nomes de ícone
 * aninhados → IconifyIcon do registry da lib. Os de topo também entram (o renderer trata os dois iguais).
 */
function pathsOf(props, raw = {}) {
  const dates = []
  const icons = []
  const seen = new Set()
  const walk = (node, trail, depth) => {
    if (!node || typeof node !== 'object' || depth > 6) return
    if (node.format === 'date') dates.push(trail.join('.'))
    if (node.$ref === '#/$defs/IconName' && trail.length > 1) icons.push(trail.join('.'))
    for (const k of ['oneOf', 'anyOf', 'allOf']) for (const x of node[k] || []) walk(x, trail, depth + 1)
    if (node.items) walk(node.items, trail, depth + 1)
    if (node.$ref?.startsWith('#/$defs/') && !seen.has(node.$ref + trail.join('.'))) {
      seen.add(node.$ref + trail.join('.'))
      walk(localDefs[node.$ref.slice(8)], trail, depth + 1)
    }
    for (const [k, v] of Object.entries(node.properties || {})) walk(v, [...trail, k], depth + 1)
  }
  for (const [k, v] of Object.entries(props)) walk(v, [k], 0)
  // o tipo TS resolvido guarda format: 'date' mesmo quando o catálogo usa DynamicString
  for (const [k, v] of Object.entries(raw)) walk(v, [k], 0)
  return { ...(dates.length ? { dates: [...new Set(dates)] } : {}), ...(icons.length ? { icons: [...new Set(icons)] } : {}) }
}
const localDefs = {}

// ------------------------------------------------------------------ componentes v1
const components = {}
const mapping = []
for (const [name, entry] of v1) {
  const m = meta[name]
  const binds = [entry.bind, ...(entry.extraBinds || [])].filter(Boolean)
  const exclude = new Set([...GLOBAL_EXCLUDED_PROPS, ...(entry.excludeProps || []), ...binds.map((b) => b.prop)].filter(Boolean))
  const props = {}
  const required = new Set(['component', ...(entry.required || [])])
  const excludedSchemas = {}
  for (const p of m.props) {
    if (p.deprecated) continue
    if (exclude.has(p.name)) {
      ;(report.excludedByDecision[name] ||= []).push(p.name)
      const t = tsProps[name]?.[p.name]
      if (t?.schema) excludedSchemas[p.name] = rewriteLocalRefs(t.schema)
      continue
    }
    const s = propSchema(name, p)
    if (!s) {
      ;(report.excludedNonSerializable[name] ||= []).push(p.name)
      continue
    }
    props[p.name] = s
    if (p.required) required.add(p.name)
  }
  for (const b of binds) {
    const model = tsProps[name]?.[b.prop]?.schema
    props[b.as] = {
      ...dynamicFrom(model ? rewriteLocalRefs(model) : null),
      description: `Valor em duas vias. Use {"@path": "/..."}: o renderer escreve no data model a cada \`${b.event}\` (local; só vai ao agente numa action).`,
    }
  }
  Object.assign(props, slotProps(name, entry, excludedSchemas))
  for (const [evt, actionProp] of Object.entries(entry.actions || {})) {
    props[actionProp] = { ...CT('Action'), description: `Disparada no evento Vue \`${evt}\`.` }
  }
  props.weight = { $ref: '#/$defs/Weight' }

  const own = { type: 'object', properties: { component: { const: entry.a2ui }, ...props }, required: [...required] }
  // inputs ligados ao data model e entradas com `checkable: true` (ex.: Button, como no catálogo básico) aceitam @checks
  const libCategory = m.libCategory ?? m.category // categoria da lib (a doc agrupa por propósito em m.category)
  const isInput = (!!entry.bind && libCategory === 'form') || !!entry.checkable
  const def = {
    type: 'object',
    description: [m.tagline || m.description, entry.note].filter(Boolean).join(' ').replace(/\s+/g, ' ').trim(),
    ...(isInput ? { allOf: [CT('Checkable'), own] } : own),
    ...(entry.allowedParents ? { allowedParents: entry.allowedParents } : {}),
    ...(entry.allowedChildren ? { allowedChildren: entry.allowedChildren } : {}),
    metadata: {
      extensions: {
        ui_nova: {
          component: name,
          category: libCategory,
          wave: entry.wave,
          source: m.typesFile,
          ...(entry.bind ? { bind: entry.bind } : {}),
          ...(entry.extraBinds ? { extraBinds: entry.extraBinds } : {}),
          ...(entry.sensitive ? { sensitive: true } : {}),
          ...pathsOf(props, Object.fromEntries(Object.keys(props).map((k) => [k, tsProps[name]?.[binds.find((b) => b.as === k)?.prop ?? k]?.schema]).filter(([, v]) => v))),
          ...(entry.actions ? { events: entry.actions } : {}),
          ...(entry.slots ? { slots: entry.slots } : {}),
          ...(entry.basic ? { basicEquivalent: entry.basic } : {}),
        },
      },
    },
  }
  components[entry.a2ui] = def
  mapping.push({ name, a2ui: entry.a2ui, props: Object.keys(props).length })
}

// ------------------------------------------------------------------ primitivos do renderer (não existem na lib)
for (const [name, p] of Object.entries(ADAPTER_PRIMITIVES)) {
  const props = rewriteLocalRefs(p.properties)
  components[name] = {
    type: 'object',
    description: p.description,
    properties: { component: { const: name }, ...props, weight: { $ref: '#/$defs/Weight' } },
    required: ['component', ...(p.required || [])],
    metadata: { extensions: { ui_nova: { primitive: true, tokens: p.tokens, basicEquivalent: p.basic } } },
  }
}

// ------------------------------------------------------------------ funções (reuso do catálogo básico)
const vendor = JSON.parse(fs.readFileSync(path.join(ROOT, 'catalog/vendor/basic-functions.v1_0.json'), 'utf8'))
const functions = vendor.functions

const sortedNames = Object.keys(components).sort()
const catalog = {
  $schema: 'https://json-schema.org/draft/2020-12/schema',
  $id: CATALOG_ID,
  protocolVersion: '1.0',
  title: `ui-nova A2UI Catalog v1 (vueui-nova-kit ${index.version})`,
  description:
    'Catálogo A2UI v1.0 da ui-nova (vueui-nova-kit). Gerado por scripts/gen-catalog.mjs a partir do código da lib. NÃO edite à mão.',
  catalogId: CATALOG_ID,
  metadata: {
    extensions: {
      ui_nova: {
        generatedFrom: { library: `vueui-nova-kit@${index.version}`, iconSources: icons.sources },
        legacyCatalogIds: [LEGACY_CATALOG_ID],
        functionsFrom: vendor.$comment,
      },
    },
  },
  instructions: fs.readFileSync(path.join(ROOT, 'catalog/instructions.md'), 'utf8'),
  components: Object.fromEntries(sortedNames.map((n) => [n, components[n]])),
  functions,
  $defs: {
    anyComponent: { oneOf: sortedNames.map((n) => ({ $ref: `#/components/${n}` })), discriminator: { propertyName: 'component' } },
    anyFunction: { oneOf: Object.keys(functions).map((n) => ({ $ref: `#/functions/${n}` })) },
    Weight: {
      type: 'number',
      description: "Peso relativo dentro de um Row ou Column (como flex-grow). Só vale para filhos diretos de Row/Column.",
    },
    IconName: {
      type: 'string',
      description: 'Nome do registry central de ícones keyline (gerado da união dos mapas KEYLINE_ICONS da lib). Nunca SVG ou URL.',
      enum: icons.names,
    },
  },
}

// ------------------------------------------------------------------ D8: props de cor livre → ColorToken
catalog.$defs.ColorToken = {
  type: 'string',
  enum: COLOR_TOKENS,
  description: 'Cor semântica da ui-nova (decisão D8). O renderer traduz para os tokens --v-color-*; cor CSS livre não é aceita.',
}
const colorProps = []
;(function walk(node, trail) {
  if (!node || typeof node !== 'object') return
  for (const [k, v] of Object.entries(node)) {
    if (k === 'properties' && v && typeof v === 'object') {
      for (const [pk, pv] of Object.entries(v)) {
        if (/color$/i.test(pk) && /any CSS color/i.test(pv?.description || '')) {
          v[pk] = { $ref: '#/$defs/ColorToken', description: (pv.description || '').replace(/\s*\(any CSS color\)/i, '') + ' Use um token semântico (D8).' }
          colorProps.push([...trail, pk].join('.'))
        } else walk(pv, [...trail, pk])
      }
    } else walk(v, trail)
  }
})(catalog.components, [])
catalog.metadata.extensions.ui_nova.colorProps = colorProps

// ------------------------------------------------------------------ D12: nada de U+FFFD (mojibake) no catálogo
if (JSON.stringify(catalog).includes('\ufffd')) {
  const where = [...JSON.stringify(catalog, null, 1).split('\n').entries()].filter(([, l]) => l.includes('\ufffd')).slice(0, 5).map(([i, l]) => `${i}: ${l.trim().slice(0, 100)}`)
  console.error('catálogo com U+FFFD (decisão D12). Corrija o texto na lib e regenere a doc:\n - ' + where.join('\n - '))
  process.exit(1)
}

// ------------------------------------------------------------------ validação estrutural (sem dependências)
function validate(cat) {
  const errs = []
  const ident = /^[\p{XID_Start}_][\p{XID_Continue}]*$/u
  for (const [n, d] of Object.entries(cat.components)) {
    if (!ident.test(n)) errs.push(`${n}: nome não é identificador UAX #31`)
    if (d.oneOf || d.anyOf) errs.push(`${n}: oneOf/anyOf no topo é proibido`)
    const own = d.allOf ? d.allOf.find((x) => x.properties) : d
    if (own.properties.component?.const !== n) errs.push(`${n}: component.const divergente`)
    for (const r of own.required) if (!own.properties[r]) errs.push(`${n}: required '${r}' sem propriedade`)
    for (const k of Object.keys(own.properties)) if (k.startsWith('@')) errs.push(`${n}: '${k}' usa prefixo reservado @`)
    for (const k of Object.keys(d.metadata?.extensions || {})) if (!ident.test(k) || k.startsWith('a2ui_')) errs.push(`${n}: extension '${k}' inválida`)
  }
  const refs = JSON.stringify(cat).matchAll(/"\$ref":"([^"]+)"/g)
  for (const [, r] of refs) {
    if (r.startsWith('common_types.json#/$defs/')) continue
    if (r.startsWith('#/')) {
      const target = r.slice(2).split('/').reduce((o, k) => o?.[k], cat)
      if (target === undefined) errs.push(`ref quebrado: ${r}`)
    } else errs.push(`ref externo proibido: ${r}`)
  }
  return errs
}
const errs = validate(catalog)
if (errs.length) {
  console.error('catálogo inválido:\n - ' + errs.join('\n - '))
  process.exit(1)
}

const json = JSON.stringify(catalog, null, 2) + '\n'
if (CHECK) {
  const cur = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : ''
  if (cur !== json) {
    console.error('catalog/ui-nova.catalog.schema.json desatualizado: rode node scripts/gen-catalog.mjs')
    process.exit(1)
  }
  console.log('ok: catálogo atualizado e válido')
} else {
  fs.writeFileSync(OUT, json)
  fs.writeFileSync(path.join(ROOT, 'catalog/generation-report.json'), JSON.stringify({ icons: icons.names.length, components: mapping, ...report }, null, 2) + '\n')
  console.log(`✓ ${path.relative(ROOT, OUT)}: ${sortedNames.length} componentes (${v1.length} da lib + ${Object.keys(ADAPTER_PRIMITIVES).length} primitivos), ${Object.keys(functions).length} funções, ${icons.names.length} ícones, ${(json.length / 1024).toFixed(1)} KB`)
}

function omit(obj = {}, keys = []) {
  return Object.fromEntries(Object.entries(obj).filter(([k]) => !keys.includes(k)))
}
