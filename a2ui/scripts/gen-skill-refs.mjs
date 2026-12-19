#!/usr/bin/env node
/**
 * Gera os arquivos de referência das skills a partir do CÓDIGO (nunca à mão):
 *   - metadados: ui-nova-docs/app/generated/components/*.json (props/events/slots/docs)
 *   - tokens:    ui-nova-build/src/tokens/_tokens.scss
 *   - catálogo:  catalog/ui-nova.catalog.schema.json (gerado por gen-catalog.mjs)
 *
 * Uso: node scripts/gen-skill-refs.mjs
 * Env: UI_NOVA_META (dir dos JSON), UI_NOVA_SRC (raiz da lib, só leitura)
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ENTRIES } from './catalog.config.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const META = process.env.UI_NOVA_META || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../docs/app/generated')
const LIB = process.env.UI_NOVA_SRC || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const SKILLS = path.join(ROOT, 'skills')

const index = JSON.parse(fs.readFileSync(path.join(META, 'components-index.json'), 'utf8'))
const comps = fs
  .readdirSync(path.join(META, 'components'))
  .map((f) => JSON.parse(fs.readFileSync(path.join(META, 'components', f), 'utf8')))
const byCat = new Map(index.categories.map((c) => [c.id, { ...c, items: [] }]))
for (const c of comps) byCat.get(c.category)?.items.push(c)

const HEADER = (src) =>
  `<!-- GERADO por scripts/gen-skill-refs.mjs a partir de ${src} — ui-nova ${index.version}. NÃO edite à mão. -->\n\n`
const oneLine = (s = '') => s.replace(/\s+/g, ' ').trim()
const firstSentence = (s = '') => {
  const t = oneLine(s)
  const m = t.match(/^(.{20,240}?[.!?])(\s|$)/)
  return m ? m[1] : t.slice(0, 240)
}
const isComponent = (c) => c.kind !== 'module' && c.implemented
const fmtProp = (p) => {
  const opts = p.control?.kind === 'select' ? p.control.options.map((o) => JSON.stringify(o)).join(' \\| ') : p.expandedType
  const def = p.default != null ? ` = ${p.default}` : ''
  return `\`${p.name}${p.required ? '' : '?'}\`: ${opts.replace(/\|/g, '\\|').replace(/\\\\\|/g, '\\|')}${def}`
}
// --check (CI): não escreve nada; falha se algum arquivo gerado divergir do commitado
const CHECK = process.argv.includes('--check')
const stale = []
const write = (rel, content) => {
  const f = path.join(SKILLS, rel)
  if (CHECK) {
    if (!fs.existsSync(f) || fs.readFileSync(f, 'utf8') !== content) stale.push(path.relative(ROOT, f))
    return
  }
  fs.mkdirSync(path.dirname(f), { recursive: true })
  fs.writeFileSync(f, content)
  console.log('  ✓', path.relative(ROOT, f), `(${content.length} bytes)`)
}
process.on('beforeExit', () => {
  if (!CHECK) return
  if (stale.length) {
    console.error(`[gen-skill-refs] desatualizado: ${stale.join(', ')}. Rode node scripts/gen-skill-refs.mjs.`)
    process.exitCode = 1
  } else console.log('[gen-skill-refs] --check ok')
})

// ---------------------------------------------------------------------------
// 1) ui-nova-vue/references/components.md — API compacta de cada componente
// ---------------------------------------------------------------------------
{
  let md = HEADER('app/generated/components/*.json')
  md += `# Componentes da ui-nova (${comps.filter(isComponent).length} implementados)\n\n`
  md += `Importe sempre do pacote: \`import { VNome } from 'vueui-nova-kit'\`. \`v-model\` = prop \`modelValue\` + evento \`update:modelValue\`.\n\n`
  for (const cat of byCat.values()) {
    const items = cat.items.filter(isComponent).sort((a, b) => a.name.localeCompare(b.name))
    if (!items.length) continue
    md += `## ${cat.label}\n\n`
    for (const c of items) {
      md += `### ${c.name}${c.parent ? ` (filho de ${c.parent})` : ''}\n`
      const desc = firstSentence(c.tagline || c.description)
      if (desc) md += `${desc}\n`
      if (c.hasModel) md += `- **v-model**: sim\n`
      if (c.props?.length) md += `- **props**: ${c.props.filter((p) => !p.deprecated).map(fmtProp).join('; ')}\n`
      if (c.events?.length) md += `- **eventos**: ${c.events.map((e) => `\`${e.name}\`${e.payload ? ` (${oneLine(e.payload)})` : ''}`).join(', ')}\n`
      if (c.slots?.length) md += `- **slots**: ${c.slots.map((s) => `\`${s.name}\``).join(', ')}\n`
      md += '\n'
    }
  }
  const planned = comps.filter((c) => !c.implemented).map((c) => c.name)
  if (planned.length) md += `## Planejados (NÃO existem ainda — não use)\n\n${planned.map((n) => `- ${n}`).join('\n')}\n\n`
  const modules = comps.filter((c) => c.kind === 'module')
  md += `## Composables e módulos\n\n${modules
    .map((m) => `- \`${m.name}\`: ${(m.api || []).filter((a) => a.kind === 'function').map((a) => `\`${oneLine(a.signature)}\``).join('; ') || 'ver docs'}`)
    .join('\n')}\n`
  write('ui-nova-vue/references/components.md', md)
}

// ---------------------------------------------------------------------------
// 2) ui-nova-escolher-componente/references/inventario.md — "preciso de X → use Y"
// ---------------------------------------------------------------------------
{
  let md = HEADER('app/generated/components-index.json + components/*.json')
  md += `# Inventário por categoria (para decidir REUSO antes de criar qualquer coisa)\n\n`
  md += `Se a necessidade cabe em um item abaixo, use-o (ou componha com ele). Criar um componente paralelo é proibido.\n\n`
  for (const cat of byCat.values()) {
    const items = cat.items.filter(isComponent).sort((a, b) => a.name.localeCompare(b.name))
    if (!items.length) continue
    md += `## ${cat.label}\n\n| Componente | Para que serve | Variantes |\n|---|---|---|\n`
    for (const c of items) {
      const variant = c.props?.find((p) => p.name === 'variant' && p.control?.kind === 'select')
      md += `| \`${c.name}\` | ${firstSentence(c.tagline || c.description).replace(/\|/g, '\\|') || '—'} | ${variant ? variant.control.options.join(', ') : '—'} |\n`
    }
    md += '\n'
  }
  write('ui-nova-escolher-componente/references/inventario.md', md)
}

// ---------------------------------------------------------------------------
// 3) ui-nova-tema-tokens/references/tokens.md — tokens agrupados por família
// ---------------------------------------------------------------------------
{
  const scss = fs.readFileSync(path.join(LIB, 'src/tokens/_tokens.scss'), 'utf8')
  const names = [...new Set([...scss.matchAll(/^\s+(--v-[a-z0-9-]+)\s*:/gm)].map((m) => m[1]))]
  const groups = new Map()
  for (const n of names) {
    const fam = n.split('-').slice(3, 4)[0] || 'misc'
    const key = n.startsWith('--v-color-') ? `color-${n.replace('--v-color-', '').split('-')[0]}` : fam
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(n)
  }
  const semantic = names.filter((n) => /^--v-color-(bg|surface|surface-muted|elevated|overlay|text|text-muted|border|border-strong|divider|on-primary|primary-text|(success|info|warning|error)-(soft|base|strong|contrast))$/.test(n))
  let md = HEADER('ui-nova-build/src/tokens/_tokens.scss')
  md += `# Tokens --v-* (${names.length} nomes únicos)\n\n`
  md += `## Semânticos (use estes primeiro — invertem certo no dark)\n\n${semantic.map((n) => `\`${n}\``).join(' · ')}\n\n`
  md += `## Escalas\n\n`
  for (const fam of ['space', 'radius', 'font', 'motion', 'shadow', 'border', 'z', 'breakpoint']) {
    const list = names.filter((n) => n.startsWith(`--v-${fam}-`))
    if (list.length) md += `- **${fam}** (${list.length}): ${list.map((n) => `\`${n}\``).join(' ')}\n`
  }
  md += `\n## Por família (tokens de componente: só sobrescreva para ajustar UM componente)\n\n`
  for (const [k, list] of [...groups.entries()].sort()) {
    if (['space', 'radius', 'font', 'motion', 'shadow', 'border', 'z', 'breakpoint'].includes(k)) continue
    md += `- **${k}** (${list.length}): ${list.slice(0, 40).map((n) => `\`${n}\``).join(' ')}${list.length > 40 ? ' …' : ''}\n`
  }
  write('ui-nova-tema-tokens/references/tokens.md', md)
}

// ---------------------------------------------------------------------------
// 4) ui-nova-a11y/references/a11y-por-componente.md — docs.accessibility do código
// ---------------------------------------------------------------------------
{
  let md = HEADER('components/*.json → docs.accessibility (DESIGN-SPEC.md / .mdx)')
  md += `# Acessibilidade por componente\n\nO que cada componente JÁ garante (não reimplemente) e as props de a11y que você precisa preencher.\n\n`
  for (const c of comps.filter(isComponent).sort((a, b) => a.name.localeCompare(b.name))) {
    const a11yProps = (c.props || []).filter((p) => /^aria|Label$|^alt$|^decorative$|headingLevel/.test(p.name)).map((p) => `\`${p.name}\``)
    const doc = oneLine(c.docs?.accessibility || '')
    if (!doc && !a11yProps.length) continue
    md += `## ${c.name}\n`
    if (doc) md += `${doc}\n`
    if (a11yProps.length) md += `- props de a11y: ${a11yProps.join(', ')}\n`
    md += '\n'
  }
  write('ui-nova-a11y/references/a11y-por-componente.md', md)
}

// ---------------------------------------------------------------------------
// 5) ui-nova-a2ui/references/catalogo.md — resumo legível do catálogo gerado
// ---------------------------------------------------------------------------
{
  const catFile = path.join(ROOT, 'catalog/ui-nova.catalog.schema.json')
  if (fs.existsSync(catFile)) {
    const cat = JSON.parse(fs.readFileSync(catFile, 'utf8'))
    let md = HEADER('catalog/ui-nova.catalog.schema.json')
    md += `# Catálogo A2UI ui-nova — \`${cat.catalogId}\`\n\n`
    md += `Somente estes componentes são aceitos pelo renderer. Qualquer outro nome é rejeitado (erro devolvido ao agente).\n\n`
    for (const [name, def] of Object.entries(cat.components)) {
      const own = def.allOf?.find((x) => x.properties) || def
      const props = own.properties || {}
      const req = new Set(own.required || [])
      md += `## ${name}${def.metadata?.extensions?.ui_nova?.component ? ` → \`${def.metadata.extensions.ui_nova.component}\`` : ' (primitivo do renderer)'}\n`
      if (def.description) md += `${firstSentence(def.description)}\n`
      md += Object.entries(props)
        .filter(([k]) => k !== 'component')
        .map(([k, v]) => {
          const t = v.enum ? v.enum.map((e) => JSON.stringify(e)).join('\\|') : v.$ref ? v.$ref.split('/').pop() : v.type || 'json'
          return `- \`${k}${req.has(k) ? '' : '?'}\`: ${t}${v.default !== undefined ? ` = ${JSON.stringify(v.default)}` : ''}`
        })
        .join('\n')
      md += '\n\n'
    }
    write('ui-nova-a2ui/references/catalogo.md', md)
  } else {
    console.warn('  ! catálogo ainda não gerado; rode scripts/gen-catalog.mjs antes')
  }
}

// ---------------------------------------------------------------------------
// 6) mapeamento-111.md — tabela completa (usada no PLANO e na skill a2ui)
// ---------------------------------------------------------------------------
{
  let md = HEADER('scripts/catalog.config.mjs + components/*.json')
  md += `| # | ui-nova | Categoria | Onda | Nome A2UI | Equivalente no catálogo básico | Observação |\n|---:|---|---|---|---|---|---|\n`
  const order = { v1: 0, 'v1.1': 1, v2: 2, fora: 3 }
  const rows = comps
    .map((c) => ({ c, e: ENTRIES[c.name] }))
    // páginas da docs sem entrada no plano A2UI (ex.: motionTokens, módulo JS criado depois) ficam fora do mapeamento
    .filter(({ e }) => e)
    .sort((a, b) => order[a.e.wave] - order[b.e.wave] || a.c.category.localeCompare(b.c.category) || a.c.name.localeCompare(b.c.name))
  rows.forEach(({ c, e }, i) => {
    md += `| ${i + 1} | \`${c.name}\` | ${c.category} | **${e.wave}** | ${e.a2ui ? `\`${e.a2ui}\`` : '—'} | ${e.basic || '—'} | ${(e.note || '').replace(/\|/g, '\\|')} |\n`
  })
  write('ui-nova-a2ui/references/mapeamento-111.md', md)
}

// ---------------------------------------------------------------------------
// 7) ui-nova-a2ui: cópias autocontidas (a skill precisa funcionar fora deste repo)
//    instruções do catálogo, o próprio schema (para validar) e os payloads de exemplo.
// ---------------------------------------------------------------------------
{
  const copy = (from, to, banner) => {
    const src = path.join(ROOT, from)
    if (!fs.existsSync(src)) return console.warn(`  ! ${from} não existe`)
    let content = fs.readFileSync(src, 'utf8')
    if (banner) content = `<!-- COPIADO de ${from} por scripts/gen-skill-refs.mjs. NÃO edite aqui. -->\n\n` + content
    write(to, content)
  }
  copy('catalog/instructions.md', 'ui-nova-a2ui/references/instrucoes-catalogo.md', true)
  copy('catalog/ui-nova.catalog.schema.json', 'ui-nova-a2ui/assets/ui-nova.catalog.schema.json')
  for (const f of fs.readdirSync(path.join(ROOT, 'examples')).filter((f) => f.endsWith('.json')).sort()) {
    copy(`examples/${f}`, `ui-nova-a2ui/examples/${f}`)
  }
}
