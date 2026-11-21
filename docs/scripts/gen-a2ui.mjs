#!/usr/bin/env node
/**
 * Gera os dados da seção IA → A2UI a partir da cópia vendorizada em a2ui/ (scripts/sync-a2ui.mjs).
 *
 * Saídas:
 *  - app/generated/a2ui.json        catálogo resumido, mapeamento dos 111, lotes, decisões, skills, exemplos
 *  - public/a2ui/catalog/v1.json    catálogo completo em URL estável
 *  - public/a2ui/examples/*.json    payloads de exemplo
 *  - public/a2ui/skills/**          SKILL.md + references (+ .zip por skill e um com todas)
 */
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { DECISIONS_ADOPTED } from './a2ui-decisions.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const A = path.join(ROOT, 'a2ui')
const LIB = path.resolve(ROOT, process.env.UI_NOVA_PATH || '..')
const OUT = path.join(ROOT, 'app/generated')
const PUB = path.join(ROOT, 'public/a2ui')
const read = (p) => fs.readFileSync(p, 'utf8')

const rawCatalog = read(path.join(A, 'catalog/ui-nova.catalog.schema.json'))

// ---------------------------------------------------------------- decisões aplicadas (PLANO §16)
// O catálogo de ui-nova-a2ui já sai com D3 (id https://), D8 (ColorToken) e D12 (sem U+FFFD).
// D3: o domínio é um placeholder configurável. A2UI_BASE_URL=https://docs.suaempresa.com npm run build
// reescreve o id em catálogo, exemplos e skills publicados pela doc.
const DEFAULT_BASE_URL = 'https://ui-nova.example.com'
const BASE_URL = (process.env.A2UI_BASE_URL || DEFAULT_BASE_URL).replace(/\/+$/, '')
const DEFAULT_CATALOG_ID = `${DEFAULT_BASE_URL}/a2ui/catalog/v1.json`
const CATALOG_ID = `${BASE_URL}/a2ui/catalog/v1.json`
const withId = (text) => text.split(DEFAULT_CATALOG_ID).join(CATALOG_ID)
const catalog = JSON.parse(withId(rawCatalog))
const LEGACY_CATALOG_ID = catalog.metadata?.extensions?.ui_nova?.legacyCatalogIds?.[0] || 'urn:vueui-nova-kit:a2ui:catalog:v1'
if (catalog.catalogId !== CATALOG_ID) throw new Error(`[gen-a2ui] catalogId inesperado: ${catalog.catalogId}`)
// D8: o renderer recebe a lista de props de cor (todas com $ref ColorToken)
if (!catalog.$defs?.ColorToken) throw new Error('[gen-a2ui] catálogo sem $defs.ColorToken (D8): regenere ui-nova-a2ui')
const colorProps = catalog.metadata?.extensions?.ui_nova?.colorProps ?? []
// D12: o build falha se o catálogo tiver U+FFFD
if (JSON.stringify(catalog).includes('\ufffd')) {
  console.error('[gen-a2ui] o catálogo ainda tem U+FFFD (decisão D12). Corrija a lib e rode npm run gen:meta.')
  process.exit(1)
}
const plano = read(path.join(A, 'PLANO.md'))
const index = JSON.parse(read(path.join(OUT, 'components-index.json')))
const slugOf = new Map(index.components.map((c) => [c.name, c.slug]))

// ---------------------------------------------------------------- tabelas markdown
function tableAfter(src, heading) {
  const i = src.indexOf(heading)
  if (i < 0) throw new Error(`[gen-a2ui] seção não encontrada: ${heading}`)
  const lines = src.slice(i).split('\n')
  const start = lines.findIndex((l) => l.startsWith('|'))
  const rows = []
  for (let k = start; k < lines.length && lines[k].startsWith('|'); k++) rows.push(lines[k])
  const split = (l) => l.replace(/^\|/, '').replace(/\|\s*$/, '').split(/(?<!\\)\|/).map((c) => c.trim())
  const head = split(rows[0])
  return rows.slice(2).map((r) => Object.fromEntries(split(r).map((c, j) => [head[j], c])))
}
const strip = (s = '') => s.replace(/\*\*/g, '').trim()

// ---------------------------------------------------------------- catálogo
function describe(s) {
  if (!s) return { type: 'any' }
  if (s.$ref) {
    const r = s.$ref.split('/').pop()
    const map = {
      DynamicString: 'string · dinâmico', DynamicBoolean: 'boolean · dinâmico', DynamicNumber: 'number · dinâmico',
      DynamicStringList: 'string[] · dinâmico', DynamicValue: 'valor · dinâmico', ChildList: 'filhos (lista ou template)',
      ComponentId: 'id de componente', Action: 'action', IconName: 'IconName', Weight: 'number (flex)',
    }
    return { type: map[r] || r }
  }
  if (s.const !== undefined) return { type: `"${s.const}"` }
  if (s.enum) return { type: 'enum', enum: s.enum }
  if (s.oneOf || s.anyOf) return { type: (s.oneOf || s.anyOf).map((x) => describe(x).type).join(' | ') }
  if (s.type === 'array') return { type: `${describe(s.items).type}[]` }
  if (s.type === 'object') return { type: 'object' }
  return { type: Array.isArray(s.type) ? s.type.join(' | ') : s.type || 'any' }
}

// waves do plano (seção 3), lidas da tabela gerada mapeamento-111.md
const mapping = tableAfter(read(path.join(A, 'skills/ui-nova-a2ui/references/mapeamento-111.md')), '| # |').map((r) => {
  const v = r['ui-nova'].replace(/`/g, '')
  return {
    n: Number(r['#']),
    name: v,
    slug: slugOf.get(v) || null,
    libCategory: r.Categoria,
    wave: strip(r.Onda),
    a2ui: r['Nome A2UI'].replace(/`/g, '') || null,
    basic: r['Equivalente no catálogo básico'] === '—' ? '' : r['Equivalente no catálogo básico'],
    note: r['Observação'] || '',
  }
})
const waveOf = new Map(mapping.map((m) => [m.name, m.wave]))

const components = Object.entries(catalog.components).map(([name, def]) => {
  const meta = def.metadata?.extensions?.ui_nova || {}
  const props = {}
  const required = new Set(def.required || [])
  const checkable = (def.allOf || []).some((a) => /Checkable$/.test(a.$ref || ''))
  for (const part of [def, ...(def.allOf || [])]) {
    for (const r of part.required || []) required.add(r)
    for (const [k, v] of Object.entries(part.properties || {})) props[k] = v
  }
  return {
    name,
    description: def.description || '',
    component: meta.component || null,
    slug: meta.component ? slugOf.get(meta.component) || null : null,
    primitive: !!meta.primitive,
    wave: meta.component ? waveOf.get(meta.component) || meta.wave || 'v1' : 'v1',
    basicEquivalent: meta.basicEquivalent || '',
    bind: meta.bind || null,
    extraBinds: meta.extraBinds || null,
    sensitive: !!meta.sensitive,
    dates: meta.dates || [],
    icons: meta.icons || [],
    events: meta.events || null,
    slots: meta.slots || null,
    allowedParents: def.allowedParents || null,
    checkable,
    props: Object.entries(props)
      .filter(([k]) => k !== 'component')
      .map(([k, v]) => ({ name: k, ...describe(v), default: v.default, description: v.description || '', required: required.has(k) })),
  }
}).sort((a, b) => a.name.localeCompare(b.name))

// props do V* que recebem IconifyIcon (o catálogo usa IconName string)
const iconifyProps = {}
for (const c of components) {
  if (!c.component) continue
  const f = path.join(OUT, 'components', `${c.component}.json`)
  if (!fs.existsSync(f)) continue
  const m = JSON.parse(read(f))
  const list = (m.props || []).filter((p) => /IconifyIcon/.test(p.type || '')).map((p) => p.name)
  if (list.length) iconifyProps[c.name] = list
}

// ---------------------------------------------------------------- ícones (D7: registry exportado pela lib)
// O renderer usa resolveIconName() do vueui-nova-kit; aqui só conferimos que IconName = iconNames da lib.
const iconNames = catalog.$defs?.IconName?.enum || []
const registrySrc = read(path.join(LIB, 'src/icons/registry.ts'))
const libIconNames = new Set([...(registrySrc.match(/export const iconNames = \[([\s\S]*?)\] as const/)?.[1] || '').matchAll(/'([\w-]+)'/g)].map((m) => m[1]))
const missingIcons = iconNames.filter((n) => !libIconNames.has(n))
if (missingIcons.length) throw new Error(`[gen-a2ui] IconName do catálogo fora do registry da lib: ${missingIcons.join(', ')}`)
fs.rmSync(path.join(OUT, 'a2ui-icons.ts'), { force: true })

// ---------------------------------------------------------------- plano: lotes, decisões, skills
const lotes = tableAfter(plano, '## 14. Lotes').map((r) => {
  const [id, ...rest] = strip(r.Lote).split(' ')
  return { id, title: rest.join(' '), scope: r.Escopo, result: r.Resultado.replace(/^✅\s*/, '') }
})
const decisoes = tableAfter(plano, '## 16. Decisões').map((r) => {
  const id = strip(r['#'])
  const a = DECISIONS_ADOPTED[id]
  if (!a) throw new Error(`[gen-a2ui] decisão ${id} sem registro em scripts/a2ui-decisions.mjs`)
  return { id, decision: r['Decisão'], options: r['Opções consideradas'], recommendation: r['Aplicado na 1.0.0'], status: a.status, adopted: a.adopted, where: a.where.replace('{baseUrl}', BASE_URL) }
})
const skillRows = tableAfter(plano, '## 12. Skills para agentes')
const messages = tableAfter(plano, '### 1.2 Mensagens').reduce((acc, r) => {
  const dir = r['Direção'] || acc.at(-1)?.direction || ''
  acc.push({ direction: dir, message: r.Mensagem.replace(/`/g, ''), fields: r['Campos principais'] })
  return acc
}, [])
const modules = tableAfter(plano, '**Responsabilidades por módulo:**').map((r) => ({ module: r['Módulo'], role: r.Responsabilidade, owner: r.Dono }))
const riscos = tableAfter(plano, '## 15. Riscos').map((r) => ({ id: r['#'], risk: r.Risco, prob: r['Prob.'], impact: r.Impacto, mitigation: r['Mitigação'] }))
const codeAfter = (heading, n) => {
  const part = plano.slice(plano.indexOf(heading))
  return [...part.matchAll(/```(\w*)\n([\s\S]*?)```/g)].slice(0, n).map((m) => ({ lang: m[1] || 'text', code: m[2] }))
}
const apiSnippets = codeAfter('### 2.3 API pública', 2)
const waves = tableAfter(plano, '## 3. Mapeamento dos 111').map((r) => ({ wave: strip(r.Onda).replace(/ \(.*/, ''), label: strip(r.Onda), count: strip(r.Qtde) }))

// ---------------------------------------------------------------- assets públicos
fs.rmSync(PUB, { recursive: true, force: true })
fs.mkdirSync(path.join(PUB, 'catalog'), { recursive: true })
fs.writeFileSync(path.join(PUB, 'catalog/v1.json'), JSON.stringify(catalog, null, 2))
fs.copyFileSync(path.join(A, 'catalog/instructions.md'), path.join(PUB, 'catalog/instructions.md'))
// galeria: uma surface por componente do catálogo (gerada em ui-nova-a2ui por scripts/gen-gallery.mjs)
const gallery = JSON.parse(read(path.join(A, 'catalog/gallery.a2ui.json')))
if (gallery.length !== Object.keys(catalog.components).length) throw new Error(`[gen-a2ui] galeria com ${gallery.length} surfaces, catálogo com ${Object.keys(catalog.components).length}`)
fs.writeFileSync(path.join(PUB, 'catalog/gallery.json'), JSON.stringify(gallery))
fs.writeFileSync(path.join(OUT, 'a2ui-gallery.json'), JSON.stringify(gallery))
fs.cpSync(path.join(A, 'examples'), path.join(PUB, 'examples'), { recursive: true })
const rewriteIds = (dir) => {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f)
    if (fs.statSync(p).isDirectory()) rewriteIds(p)
    else if (/\.(json|md)$/.test(f)) fs.writeFileSync(p, withId(read(p)))
  }
}
rewriteIds(path.join(PUB, 'examples'))
rewriteIds(path.join(PUB, 'catalog'))

const skillsDir = path.join(A, 'skills')
const listFiles = (d, base = d) =>
  fs.readdirSync(d).flatMap((f) => {
    const p = path.join(d, f)
    return fs.statSync(p).isDirectory() ? listFiles(p, base) : [path.relative(base, p).split(path.sep).join('/')]
  })
const zip = (out, cwd, entries) => execFileSync('python3', ['-m', 'zipfile', '-c', out, ...entries], { cwd })
const skills = fs.readdirSync(skillsDir).sort().map((name) => {
  const dir = path.join(skillsDir, name)
  const md = read(path.join(dir, 'SKILL.md'))
  const fm = md.match(/^---\n([\s\S]*?)\n---/)?.[1] || ''
  const get = (k) => fm.match(new RegExp(`^${k}:\\s*(.*)$`, 'm'))?.[1]?.trim() || ''
  const row = skillRows.find((r) => r.Skill.replace(/`/g, '') === name) || {}
  fs.cpSync(dir, path.join(PUB, 'skills', name), { recursive: true })
  // a skill ui-nova-a2ui leva uma cópia do catálogo: usa a versão com as decisões aplicadas
  rewriteIds(path.join(PUB, 'skills', name))
  const asset = path.join(PUB, 'skills', name, 'assets/ui-nova.catalog.schema.json')
  if (fs.existsSync(asset)) fs.writeFileSync(asset, JSON.stringify(catalog, null, 2))
  zip(path.join(PUB, 'skills', `${name}.zip`), path.join(PUB, 'skills'), [name])
  const body = md.replace(/^---[\s\S]*?---\n/, '')
  return {
    name,
    description: get('description'),
    goal: row.Objetivo || '',
    triggers: row['Dispara quando'] || '',
    generated: row['Arquivos gerados'] || '',
    files: listFiles(dir),
    title: body.match(/^#\s+(.+)$/m)?.[1] || name,
    lines: md.split('\n').length,
  }
})
zip(path.join(PUB, 'skills', 'ui-nova-skills.zip'), path.join(PUB, 'skills'), skills.map((s) => s.name))

// ---------------------------------------------------------------- exemplos
const exRows = tableAfter(withId(read(path.join(A, 'examples/README.md'))), '| Arquivo |')
const examples = fs.readdirSync(path.join(A, 'examples')).filter((f) => f.endsWith('.a2ui.json')).sort().map((file) => {
  const id = file.replace('.a2ui.json', '')
  const ev = path.join(A, 'examples', `${id}.eventos.json`)
  const row = exRows.find((r) => r.Arquivo.replace(/`/g, '') === file) || {}
  const evRow = exRows.find((r) => r.Arquivo.replace(/`/g, '') === `${id}.eventos.json`)
  return {
    id,
    file,
    title: row['Cenário'] || id,
    demonstrates: row['O que demonstra'] || '',
    eventsNote: evRow?.['O que demonstra'] || '',
    messages: JSON.parse(withId(read(path.join(A, 'examples', file)))),
    events: fs.existsSync(ev) ? JSON.parse(withId(read(ev))) : [],
  }
})

const source = fs.existsSync(path.join(A, 'SOURCE.json')) ? JSON.parse(read(path.join(A, 'SOURCE.json'))) : {}
// versão do renderer: o pacote instalado na doc (@vueui-nova/a2ui)
const pkgJson = JSON.parse(read(path.join(ROOT, 'node_modules/@vueui-nova/a2ui/package.json')))
// conformance oficial da v1.0, medida pelo pacote (npm test → reports/conformance.json)
const confReport = JSON.parse(read(path.join(ROOT, 'node_modules/@vueui-nova/a2ui/reports/conformance.json')))
const confFailed = confReport.filter((c) => c.status === 'failed')
if (confFailed.length) throw new Error(`[gen-a2ui] conformance com falhas: ${confFailed.map((c) => c.name).join(', ')}`)
const conformance = {
  passed: confReport.filter((c) => c.status === 'passed').length,
  skipped: confReport.filter((c) => c.status === 'skipped').length,
  notApplicable: confReport.filter((c) => c.status === 'skipped').map((c) => ({ suite: c.suite, name: c.name, reason: c.reason })),
}
const data = {
  source,
  conformance,
  package: { name: pkgJson.name, version: pkgJson.version, webCore: (pkgJson.dependencies?.['@a2ui/web_core'] || '').replace(/^[~^]/, '') },
  baseUrl: BASE_URL,
  legacyCatalogId: LEGACY_CATALOG_ID,
  colorProps,
  catalog: {
    url: '/a2ui/catalog/v1.json',
    catalogId: catalog.catalogId,
    protocolVersion: catalog.protocolVersion,
    title: catalog.title,
    instructions: catalog.instructions,
    functions: Object.keys(catalog.functions || {}).length ? Object.keys(catalog.functions) : (catalog.functions || []).map?.((f) => f.name) || [],
    iconCount: iconNames.length,
    components,
    iconifyProps,
  },
  waves,
  mapping,
  lotes,
  decisoes,
  messages,
  modules,
  riscos,
  apiSnippets,
  skills,
}
fs.writeFileSync(path.join(OUT, 'a2ui-examples.json'), JSON.stringify(examples, null, 1))
fs.writeFileSync(
  path.join(OUT, 'a2ui-runtime.json'),
  JSON.stringify({
    catalogId: catalog.catalogId,
    legacyCatalogIds: [LEGACY_CATALOG_ID],
    colorTokens: catalog.$defs.ColorToken.enum,
    colorProps,
    components: Object.fromEntries(components.map((c) => [c.name, {
      component: c.component, primitive: c.primitive, bind: c.bind, extraBinds: c.extraBinds, events: c.events, slots: c.slots, checkable: c.checkable,
      sensitive: c.sensitive, dates: c.dates, icons: c.icons,
      iconify: iconifyProps[c.name] || [], props: c.props.map((p) => p.name),
    }])),
  }),
)
fs.writeFileSync(
  path.join(OUT, 'a2ui-waves.json'),
  JSON.stringify(Object.fromEntries(mapping.map((m) => [m.name, { wave: m.wave, a2ui: m.a2ui, note: m.note }])), null, 1),
)
fs.writeFileSync(path.join(OUT, 'a2ui.json'), JSON.stringify(data, null, 1))
// pacote @vueui-nova/a2ui: recebe o catálogo e os metadados do renderer gerados aqui
const PKG = path.resolve(ROOT, process.env.A2UI_PKG_DIR || '../a2ui/packages/a2ui')
if (fs.existsSync(path.join(PKG, 'package.json'))) {
  fs.mkdirSync(path.join(PKG, 'src/generated'), { recursive: true })
  fs.mkdirSync(path.join(PKG, 'catalog'), { recursive: true })
  fs.copyFileSync(path.join(OUT, 'a2ui-runtime.json'), path.join(PKG, 'src/generated/runtime-catalog.json'))
  fs.copyFileSync(path.join(PUB, 'catalog/v1.json'), path.join(PKG, 'catalog/v1.json'))
  fs.copyFileSync(path.join(PUB, 'catalog/v1.json'), path.join(PKG, 'src/generated/catalog.json'))
  fs.copyFileSync(path.join(PUB, 'catalog/instructions.md'), path.join(PKG, 'catalog/instructions.md'))
  fs.copyFileSync(path.join(PUB, 'catalog/gallery.json'), path.join(PKG, 'catalog/gallery.json'))
  console.log(`[gen-a2ui] catálogo e metadados copiados para ${path.relative(ROOT, PKG)}`)
}
console.log(`[gen-a2ui] ${components.length} componentes no catálogo · ${mapping.length} no mapeamento · ${lotes.length} lotes · ${decisoes.length} decisões · ${skills.length} skills · ${examples.length} exemplos · ${iconNames.length} ícones (registry da lib)`)
