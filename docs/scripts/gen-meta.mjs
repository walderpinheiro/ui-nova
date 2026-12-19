#!/usr/bin/env node
/**
 * Gera os metadados dos componentes do ui-nova lendo o código-fonte em ../ui-nova/src.
 *
 * - Props: interface `<Nome>Props` resolvida pelo TypeScript Compiler API (*.types.ts),
 *   incluindo uniões literais (viram selects no playground) e JSDoc.
 * - Defaults: `withDefaults(defineProps<...>(), {...})` do .vue.
 * - Eventos: `defineEmits<{...}>()` (inline) ou a interface `*Emits` referenciada.
 * - Slots: tags `<slot>` do template (nome + props expostas).
 * - Stories: cada *.stories.ts é empacotado com esbuild (com .vue/.scss substituídos por stubs),
 *   executado em Node e serializado (args, template e estado do setup) para virar exemplo ao vivo.
 * - Descrição/acessibilidade/motion: *.mdx e DESIGN-SPEC.md.
 *
 * Saída: app/generated/components-index.json (lista leve para sidebar/busca)
 *        app/generated/components/<Nome>.json (metadados completos por componente)
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import ts from 'typescript'
import * as esbuild from 'esbuild'
import * as vue from 'vue'
import { docsOverrides } from './docs-overrides.mjs'
import { applyTaxonomy } from './taxonomy.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const defaultBuild = path.resolve(ROOT, '..')
const defaultLive = path.resolve(ROOT, '..')
const LIB =
  process.env.UI_NOVA_PATH ||
  (fs.existsSync(path.join(defaultBuild, 'src/components')) ? defaultBuild : defaultLive)
const SRC = path.join(LIB, 'src')
const COMP_DIR = path.join(SRC, 'components')
const OUT_DIR = path.join(ROOT, 'app/generated')
const OUT_COMP = path.join(OUT_DIR, 'components')
const CACHE = path.join(ROOT, '.cache/stories')

// Agrupamento da barra lateral: scripts/taxonomy.mjs (por propósito, não pela pasta da lib).

const rel = (p) => path.relative(LIB, p).split(path.sep).join('/')
const read = (p) => (fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '')

if (!fs.existsSync(COMP_DIR)) {
  console.error(`[gen-meta] Não encontrei ${COMP_DIR}. Defina UI_NOVA_PATH.`)
  process.exit(1)
}

// ---------------------------------------------------------------------------
// Exports reais do pacote (dist) — só documentamos como "importável" o que existe.
// ---------------------------------------------------------------------------
let libExports = {}
try {
  libExports = await import('vueui-nova-kit')
} catch (e) {
  console.warn('[gen-meta] não consegui importar vueui-nova-kit em Node:', e.message)
}
const exportedNames = new Set(Object.keys(libExports))

// ---------------------------------------------------------------------------
// Descobre componentes (.vue em src/components/<cat>/<Dir>/)
// ---------------------------------------------------------------------------
const entries = []
for (const cat of fs.readdirSync(COMP_DIR)) {
  const catDir = path.join(COMP_DIR, cat)
  if (!fs.statSync(catDir).isDirectory() || cat.startsWith('_')) continue
  for (const dir of fs.readdirSync(catDir)) {
    const d = path.join(catDir, dir)
    if (!fs.statSync(d).isDirectory() || !/^V[A-Z]/.test(dir)) continue
    const vues = fs.readdirSync(d).filter((f) => /^V[A-Z].*\.vue$/.test(f))
    if (!vues.length) {
      entries.push({ name: dir, category: cat, dir: d, vue: null, parent: null })
      continue
    }
    for (const f of vues) {
      const name = f.replace(/\.vue$/, '')
      entries.push({ name, category: cat, dir: d, vue: path.join(d, f), parent: name === dir ? null : dir })
    }
  }
}

// ---------------------------------------------------------------------------
// Programa TypeScript com todos os *.types.ts para resolver tipos
// ---------------------------------------------------------------------------
const typeFiles = []
const walk = (d) => {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f)
    const st = fs.statSync(p)
    if (st.isDirectory()) {
      if (f === '_tests' || f === 'node_modules') continue
      walk(p)
    } else if (/\.types\.ts$/.test(f) || (/types\.ts$/.test(f) && d.includes('motion'))) typeFiles.push(p)
  }
}
walk(SRC)
const program = ts.createProgram(typeFiles, {
  target: ts.ScriptTarget.ES2022,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  strict: true,
  skipLibCheck: true,
  noEmit: true,
  allowJs: false,
})
const checker = program.getTypeChecker()

/** Encontra declaração de interface/type alias pelo nome em todos os arquivos de tipos. */
const declIndex = new Map()
for (const f of typeFiles) {
  const sf = program.getSourceFile(f)
  if (!sf) continue
  ts.forEachChild(sf, (n) => {
    if ((ts.isInterfaceDeclaration(n) || ts.isTypeAliasDeclaration(n)) && n.name) {
      if (!declIndex.has(n.name.text)) declIndex.set(n.name.text, n)
    }
  })
}

const jsDocOf = (sym) => ts.displayPartsToString(sym.getDocumentationComment(checker)).trim()

function literalOptions(type) {
  // devolve opções string/number literais de uma união (ignorando undefined/null)
  const parts = type.isUnion() ? type.types : [type]
  const out = []
  let hasOther = false
  let hasBool = false
  for (const t of parts) {
    if (t.flags & ts.TypeFlags.Undefined || t.flags & ts.TypeFlags.Null) continue
    if (t.isStringLiteral()) out.push(t.value)
    else if (t.isNumberLiteral()) out.push(t.value)
    else if (t.flags & ts.TypeFlags.BooleanLiteral) hasBool = true
    else hasOther = true
  }
  return { out, hasOther, hasBool }
}

function controlFor(type, typeText) {
  const { out, hasOther, hasBool } = literalOptions(type)
  if (!hasOther && hasBool && !out.length) return { kind: 'boolean' }
  if (!hasOther && !hasBool && out.length) return { kind: 'select', options: out }
  const parts = (type.isUnion() ? type.types : [type]).filter((t) => !(t.flags & (ts.TypeFlags.Undefined | ts.TypeFlags.Null)))
  const isStr = (t) => !!(t.flags & (ts.TypeFlags.String | ts.TypeFlags.StringLiteral | ts.TypeFlags.TemplateLiteral))
  const isNum = (t) => !!(t.flags & (ts.TypeFlags.Number | ts.TypeFlags.NumberLiteral))
  if (parts.length && parts.every(isNum)) return { kind: 'number' }
  if (parts.length && parts.every((t) => isStr(t) || isNum(t))) {
    // string com sugestões literais (ex.: 'sm' | 'md' | (string & {}))
    return out.length ? { kind: 'text', suggestions: out.map(String) } : { kind: 'text' }
  }
  if (/=>/.test(typeText)) return { kind: 'none' }
  return { kind: 'json' }
}

/** Controle do playground para um tipo escrito no próprio .vue (sem programa TS por trás). */
function controlForText(typeText) {
  const t = typeText.replace(/\s*\|\s*undefined$/, '').trim()
  if (t === 'boolean') return { kind: 'boolean' }
  if (t === 'number') return { kind: 'number' }
  if (t === 'string') return { kind: 'text' }
  const lits = t.split('|').map((x) => x.trim())
  if (lits.length > 1 && lits.every((x) => /^'[^']*'$/.test(x))) return { kind: 'select', options: lits.map((x) => x.slice(1, -1)) }
  const decl = declIndex.get(t)
  if (decl) return controlFor(checker.getTypeAtLocation(decl.name), t)
  if (/=>/.test(t)) return { kind: 'none' }
  return { kind: 'json' }
}

/** Props declaradas em linha: `defineProps<{ a?: X }>()` (ex.: VToastStack, VToolbarGroup). */
function propsFromLiteral(node, sf, file) {
  const props = []
  for (const m of node.members) {
    if (!ts.isPropertySignature(m) || !m.name || !m.type) continue
    const typeText = m.type.getText(sf).replace(/\s+/g, ' ')
    const decl = declIndex.get(typeText)
    const expanded = decl
      ? checker.typeToString(checker.getTypeAtLocation(decl.name), undefined, ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.InTypeAlias)
      : typeText
    props.push({
      name: m.name.getText(sf),
      type: typeText,
      expandedType: expanded.replace(/\s+/g, ' '),
      required: !m.questionToken,
      description: ts.getJSDocCommentsAndTags(m).map((j) => (typeof j.comment === 'string' ? j.comment : '')).join(' ').trim(),
      deprecated: ts.getJSDocTags(m).some((tag) => tag.tagName.text === 'deprecated'),
      control: controlForText(typeText),
      declaredIn: rel(file),
    })
  }
  return props
}

function propsFromInterface(name) {
  const decl = declIndex.get(name)
  if (!decl) return null
  const type = checker.getTypeAtLocation(decl.name)
  const props = []
  for (const sym of checker.getPropertiesOfType(type)) {
    const d = sym.valueDeclaration || sym.declarations?.[0]
    if (!d) continue
    const t = checker.getTypeOfSymbolAtLocation(sym, d)
    let typeText = d.type ? d.type.getText() : checker.typeToString(t)
    const expanded = checker.typeToString(t, undefined, ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.InTypeAlias)
    const optional = !!(sym.flags & ts.SymbolFlags.Optional)
    const control = controlFor(t, expanded)
    const declaredIn = rel(d.getSourceFile().fileName)
    props.push({
      name: sym.name,
      type: typeText.replace(/\s+/g, ' '),
      expandedType: expanded.replace(/\s*\|\s*undefined$/, '').replace(/\s+/g, ' '),
      required: !optional,
      description: jsDocOf(sym),
      deprecated: ts.getJSDocTags(d).some((tag) => tag.tagName.text === 'deprecated'),
      control,
      declaredIn,
    })
  }
  return props
}

// ---------------------------------------------------------------------------
// Parsing do <script setup> do .vue
// ---------------------------------------------------------------------------
function scriptOf(vueSrc) {
  const m = vueSrc.match(/<script\b[^>]*setup[^>]*>([\s\S]*?)<\/script>/)
  return m ? m[1] : ''
}
function templateOf(vueSrc) {
  const start = vueSrc.indexOf('<template')
  const end = vueSrc.lastIndexOf('</template>')
  return start >= 0 && end > start ? vueSrc.slice(start, end) : ''
}

function evalLiteral(node, sf) {
  // avalia expressões literais simples; caso contrário, devolve o texto
  const text = node.getText(sf)
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return { value: node.text, text: JSON.stringify(node.text) }
  if (ts.isNumericLiteral(node)) return { value: Number(node.text), text }
  if (node.kind === ts.SyntaxKind.TrueKeyword) return { value: true, text }
  if (node.kind === ts.SyntaxKind.FalseKeyword) return { value: false, text }
  if (node.kind === ts.SyntaxKind.UndefinedKeyword || text === 'undefined') return { value: undefined, text }
  if (ts.isPrefixUnaryExpression(node) && ts.isNumericLiteral(node.operand)) return { value: Number(text), text }
  if (ts.isIdentifier(node) && exportedNames.has(node.text)) {
    const v = libExports[node.text]
    if (['string', 'number', 'boolean'].includes(typeof v)) return { value: v, text: `${text} (${JSON.stringify(v)})` }
  }
  if (ts.isArrowFunction(node) && node.body && !ts.isBlock(node.body)) {
    let b = node.body
    while (ts.isParenthesizedExpression(b)) b = b.expression
    try {
      // () => [] | () => ({}) | () => ['a']
      // eslint-disable-next-line no-new-func
      const v = new Function(`return (${b.getText(sf)})`)()
      return { value: JSON.parse(JSON.stringify(v)), text: b.getText(sf).replace(/\s+/g, ' ') }
    } catch {
      return { value: undefined, text: b.getText(sf).replace(/\s+/g, ' ') }
    }
  }
  return { value: undefined, text: text.replace(/\s+/g, ' ') }
}

function parseVue(file) {
  const src = read(file)
  const script = scriptOf(src)
  const sf = ts.createSourceFile(file + '.ts', script, ts.ScriptTarget.Latest, true)
  let propsType = null
  let propsInline = null
  const defaults = {}
  let emitsInline = null
  let emitsRef = null
  let modelNames = []

  const visit = (n) => {
    if (ts.isCallExpression(n) && ts.isIdentifier(n.expression)) {
      const fn = n.expression.text
      if (fn === 'defineProps' && n.typeArguments?.[0]) {
        const ta = n.typeArguments[0]
        if (ts.isTypeReferenceNode(ta)) propsType = ta.typeName.getText(sf)
        else if (ts.isTypeLiteralNode(ta)) propsInline = ta
      }
      if (fn === 'withDefaults' && n.arguments[1] && ts.isObjectLiteralExpression(n.arguments[1])) {
        for (const p of n.arguments[1].properties) {
          if (ts.isPropertyAssignment(p)) defaults[p.name.getText(sf)] = evalLiteral(p.initializer, sf)
        }
      }
      if (fn === 'defineEmits' && n.typeArguments?.[0]) {
        const ta = n.typeArguments[0]
        if (ts.isTypeLiteralNode(ta)) emitsInline = ta
        else if (ts.isTypeReferenceNode(ta)) emitsRef = ta.typeName.getText(sf)
      }
      if (fn === 'defineModel') {
        const a = n.arguments[0]
        modelNames.push(a && ts.isStringLiteral(a) ? a.text : 'modelValue')
      }
    }
    ts.forEachChild(n, visit)
  }
  visit(sf)

  const events = []
  const pushMembers = (members, srcFile) => {
    for (const m of members) {
      if ((ts.isPropertySignature(m) || ts.isMethodSignature(m)) && m.name) {
        const name = m.name.getText(srcFile).replace(/^['"]|['"]$/g, '')
        let payload = ''
        if (m.type && ts.isTupleTypeNode(m.type)) payload = m.type.elements.map((e) => e.getText(srcFile)).join(', ')
        else if (ts.isMethodSignature(m)) payload = m.parameters.map((p) => p.getText(srcFile)).join(', ')
        else if (m.type) payload = m.type.getText(srcFile)
        const doc = ts.getJSDocCommentsAndTags(m).map((j) => (typeof j.comment === 'string' ? j.comment : '')).join(' ').trim()
        events.push({ name, payload: payload.replace(/\s+/g, ' '), description: doc })
      } else if (ts.isCallSignatureDeclaration(m)) {
        const [first, ...rest] = m.parameters
        const lit = first?.type && ts.isLiteralTypeNode(first.type) ? first.type.literal : null
        const names = first?.type && ts.isUnionTypeNode(first.type)
          ? first.type.types.filter((t) => ts.isLiteralTypeNode(t)).map((t) => t.literal.text)
          : lit ? [lit.text] : []
        for (const name of names) events.push({ name, payload: rest.map((p) => p.getText(srcFile)).join(', '), description: '' })
      }
    }
  }
  if (emitsInline) pushMembers(emitsInline.members, sf)
  if (emitsRef) {
    const decl = declIndex.get(emitsRef)
    if (decl) {
      const dsf = decl.getSourceFile()
      if (ts.isInterfaceDeclaration(decl)) pushMembers(decl.members, dsf)
      else if (ts.isTypeAliasDeclaration(decl) && ts.isTypeLiteralNode(decl.type)) pushMembers(decl.type.members, dsf)
    }
  }
  for (const m of modelNames) if (!events.some((e) => e.name === `update:${m}`)) events.push({ name: `update:${m}`, payload: '', description: 'v-model' })

  // slots
  const tpl = templateOf(src)
  const slots = new Map()
  const re = /<slot\b([^>]*?)\/?>/g
  let mm
  while ((mm = re.exec(tpl))) {
    const attrs = mm[1]
    let name = 'default'
    const nm = attrs.match(/(?:^|\s)name="([^"]+)"/)
    const dyn = attrs.match(/(?:^|\s):name="([^"]+)"/)
    if (nm) name = nm[1]
    else if (dyn) name = `[${dyn[1]}]`
    const bound = [...attrs.matchAll(/(?:^|\s)(?::|v-bind:)([a-zA-Z][\w-]*)=/g)].map((x) => x[1]).filter((x) => x !== 'name')
    const prev = slots.get(name) || new Set()
    bound.forEach((b) => prev.add(b))
    slots.set(name, prev)
  }
  return {
    propsType,
    inlineProps: propsInline ? propsFromLiteral(propsInline, sf, file) : null,
    defaults,
    events,
    slots: [...slots.entries()].map(([name, set]) => ({ name, props: [...set] })),
  }
}

// ---------------------------------------------------------------------------
// MDX / DESIGN-SPEC
// ---------------------------------------------------------------------------
function firstSentences(text, max = 420) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim()
  if (!clean) return ''
  if (clean.length <= max) return clean
  const parts = clean.match(/[^.!?]+[.!?]+/g) || [clean]
  let out = ''
  for (const s of parts) {
    const next = out ? `${out} ${s.trim()}` : s.trim()
    if (out && next.length > max) break
    out = next
  }
  return out || clean.slice(0, max).trim()
}

function firstCodeFence(text, langs = 'vue|ts|tsx|html|javascript|js') {
  if (!text) return ''
  const m = text.match(new RegExp('```(?:' + langs + ')?\\n([\\s\\S]*?)```'))
  return m ? m[1].trim() : ''
}

function parseStoryComponentDocs(meta) {
  const raw = meta?.parameters?.docs?.description?.component
  if (raw == null || raw === '') return { description: '', example: '' }
  const text = Array.isArray(raw) ? raw.filter(Boolean).join('\n') : String(raw)
  return {
    description: firstSentences(text.replace(/```[\s\S]*?```/g, '').replace(/\n{2,}/g, '\n')),
    example: firstCodeFence(text),
  }
}

function parseMdx(file) {
  const src = read(file)
  if (!src) return null
  // Tira os imports e os blocos JSX do MDX (<Meta />, <Canvas />), mas só FORA dos blocos de código.
  // Antes a limpeza passava também por dentro deles e apagava o `import { VX }` e o `<VX ... />`
  // do exemplo de uso: a página mostrava um <script> e um <template> vazios.
  const body = src
    .split(/(```[\s\S]*?```)/g)
    .map((seg, i) => (i % 2 ? seg : seg.replace(/^import .*$/gm, '').replace(/<[A-Z][^>]*\/>/g, '')))
    .join('')
  const title = body.match(/^#\s+(.+)$/m)?.[1]?.trim()
  let description = ''
  const lines = body.split('\n')
  const ti = lines.findIndex((l) => /^#\s+/.test(l))
  for (let i = ti + 1; i < lines.length; i++) {
    const l = lines[i].trim()
    if (!l || /^\*\*Categoria/.test(l)) continue
    if (/^#/.test(l) || /^```/.test(l)) break
    description += (description ? ' ' : '') + l
    if (/[.!]$/.test(l)) break
  }
  const section = (h) => {
    // fim do arquivo: (?![\\s\\S]). `\\Z` não existe em JavaScript (casa a letra Z), e a última seção de cada mdx ficava de fora.
    const m = body.match(new RegExp(`^##\\s+${h}\\s*\\n([\\s\\S]*?)(?=^##\\s|(?![\\s\\S]))`, 'm'))
    return m ? m[1].trim() : ''
  }
  const usage = section('(?:Uso|Usage|Component)')
  return {
    title,
    description: firstSentences(description),
    example: firstCodeFence(usage) || firstCodeFence(body),
    accessibility: section('(?:Accessibility|Acessibilidade)'),
    states: section('(?:States|Estados)'),
    motion: section('Motion'),
    anatomy: section('(?:Anatomy|Anatomia)'),
  }
}
function parseSpec(file) {
  const src = read(file)
  if (!src) return null
  const tagline =
    src.match(/Tagline[^"“]*["“]([^"”]+)["”]/)?.[1] ||
    src.match(/^\s*Tagline:\s*(.+)$/m)?.[1]?.trim() ||
    ''
  const goalSection = src.match(/##\s*(?:1\)\s*)?(?:Objetivo(?: do componente)?)\s*\n+([\s\S]*?)(?=\n##\s|$)/i)
  let goal = goalSection ? goalSection[1].trim().split(/\n\n/)[0] : ''
  if (!goal) {
    const afterH1 = src.replace(/^#.*\n/, '')
    const paras = afterH1
      .split(/\n\n+/)
      .map((p) => p.trim())
      .filter((p) => p && !/^#/.test(p) && !/^Status:/.test(p) && !/^Data:/.test(p) && !/^Fonte/.test(p) && !/^>/.test(p))
    goal = paras[0] || ''
  }
  const usageSection = src.match(/##\s+Uso[^\n]*\n([\s\S]*?)(?=\n##\s|$)/i)?.[1] || ''
  let example = firstCodeFence(usageSection) || firstCodeFence(src)
  if (!example) {
    const inline = src.match(/Uso Vue:\s*`([^`]+)`/i)
    if (inline) example = inline[1].trim()
  }
  const accessibility = src.match(/##\s+(?:7\)\s*)?(?:Acessibilidade)[^\n]*\n([\s\S]*?)(?=\n##\s|$)/i)?.[1]?.trim() || ''
  return { tagline, goal: firstSentences(goal), example, accessibility }
}

function applyOverride(meta) {
  const o = docsOverrides[meta.name]
  if (!o) return
  for (const key of ['title', 'description', 'tagline', 'usageNotes', 'example']) {
    if (o[key]) meta[key] = o[key]
  }
  if (o.returns) meta.returns = o.returns
  // Padrão efetivo que o componente aplica no código, depois de olhar um alias (não está no withDefaults).
  if (o.propDefaults && Array.isArray(meta.props)) {
    for (const prop of meta.props) {
      if (!(prop.name in o.propDefaults) || prop.default != null) continue
      const value = o.propDefaults[prop.name]
      prop.default = JSON.stringify(value)
      prop.defaultValue = value
      meta.defaults = { ...(meta.defaults || {}), [prop.name]: value }
    }
  }
  if (o.demo != null) meta.demo = o.demo
  if (o.playgroundArgs && typeof o.playgroundArgs === 'object') {
    meta.playgroundArgs = { ...o.playgroundArgs, ...(meta.playgroundArgs || {}) }
  }
  if (o.docs) meta.docs = { ...(meta.docs || {}), ...o.docs }
  if (o.api && Array.isArray(meta.api)) {
    for (const entry of meta.api) {
      if (o.api[entry.name] && !entry.description) entry.description = o.api[entry.name]
      else if (o.api[entry.name]) entry.description = o.api[entry.name]
    }
  }
}

function autoExample(meta) {
  if (meta.example) return
  if (meta.kind === 'module') return
  if (!meta.implemented) return
  const binds = Object.entries(meta.playgroundArgs || {})
    .filter(([, v]) => v != null && typeof v !== 'object')
    .slice(0, 4)
    .map(([k, v]) => (typeof v === 'boolean' ? (v ? ` ${k}` : '') : ` ${k}=${JSON.stringify(v)}`))
    .join('')
  meta.example = `<script setup lang="ts">\nimport { ${meta.name} } from 'vueui-nova-kit'\n</script>\n\n<template>\n  <${meta.name}${binds} />\n</template>`
}

// ---------------------------------------------------------------------------
// Stories: bundle + execução em Node
// ---------------------------------------------------------------------------
fs.rmSync(CACHE, { recursive: true, force: true })
fs.mkdirSync(CACHE, { recursive: true })

const stubPlugin = {
  name: 'nova-stubs',
  setup(build) {
    build.onResolve({ filter: /\.vue$/ }, (args) => ({ path: path.resolve(args.resolveDir, args.path), namespace: 'vue-stub' }))
    build.onLoad({ filter: /.*/, namespace: 'vue-stub' }, (args) => ({
      contents: `export default { __nova: ${JSON.stringify(path.basename(args.path, '.vue'))} }`,
      loader: 'js',
    }))
    build.onResolve({ filter: /\.(s?css|png|jpe?g|svg|webp|gif|md|mdx)(\?.*)?$/ }, (args) => ({ path: args.path, namespace: 'asset-stub' }))
    build.onLoad({ filter: /.*/, namespace: 'asset-stub' }, (args) => ({ contents: `export default ${JSON.stringify(args.path)}`, loader: 'js' }))
    build.onResolve({ filter: /^(storybook|@storybook)/ }, (args) => ({ path: args.path, namespace: 'sb-stub' }))
    build.onLoad({ filter: /.*/, namespace: 'sb-stub' }, () => ({
      contents: `const noop = () => {}; const h = new Proxy(function(){ return h }, { get: (t,k) => k === 'then' ? undefined : h, apply: () => h });
        export const fn = () => noop; export const expect = h; export const within = h; export const userEvent = h; export const waitFor = async () => {};
        export const action = () => noop; export const useArgs = () => [{}, noop]; export const useState = (v) => [v, noop]; export const useEffect = noop; export default h;`,
      loader: 'js',
    }))
    build.onResolve({ filter: /^vueui-nova-kit$/ }, () => ({ path: path.join(SRC, 'index.ts') }))
  },
}

const iconCache = new Map()
async function iconByName(n) {
  if (iconCache.has(n)) return iconCache.get(n)
  try {
    const m = await import(`@iconify-icons/keyline-icons/${n}`)
    iconCache.set(n, m.default)
  } catch {
    iconCache.set(n, null)
  }
  return iconCache.get(n)
}

const isPlainSerializable = (v, depth = 0) => {
  if (depth > 12) return false
  if (v === null || ['string', 'number', 'boolean', 'undefined'].includes(typeof v)) return true
  if (typeof v === 'function') return false
  if (Array.isArray(v)) return v.every((x) => isPlainSerializable(x, depth + 1))
  if (v instanceof Date) return true
  if (typeof v === 'object') {
    if (v.__nova) return false
    const proto = Object.getPrototypeOf(v)
    if (proto && proto !== Object.prototype && !vue.isReactive(v) && !vue.isRef(v)) return false
    return Object.values(v).every((x) => isPlainSerializable(vue.toRaw(x), depth + 1))
  }
  return false
}
// Datas viram { $date: 'AAAA-MM-DDTHH:mm:ss' } em hora local (app/utils/dates.ts devolve o Date no site).
// Antes saíam como texto ISO em UTC: o componente recebia uma string e o exemplo não renderizava.
const pad2 = (n) => String(n).padStart(2, '0')
const localIso = (d) =>
  `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}T${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`
const toJSONSafe = (v) =>
  JSON.parse(
    JSON.stringify(v, function (k, x) {
      const raw = this[k]
      if (raw instanceof Date) return { $date: localIso(raw) }
      return typeof x === 'function' ? undefined : x
    }) ?? 'null',
  )
const stripFns = (o) => {
  if (!o || typeof o !== 'object') return o
  const out = {}
  for (const [k, v] of Object.entries(o)) if (typeof v !== 'function') out[k] = v
  return out
}

const humanize = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/^./, (c) => c.toUpperCase())

async function loadStories(storyFile, componentName) {
  const src = read(storyFile)
  const iconImports = {}
  for (const m of src.matchAll(/import\s+(\w+)\s+from\s+'@iconify-icons\/keyline-icons\/([\w-]+)'/g)) iconImports[m[1]] = m[2]
  const out = path.join(CACHE, path.basename(storyFile).replace(/\.ts$/, '.mjs'))
  await esbuild.build({
    entryPoints: [storyFile],
    bundle: true,
    platform: 'node',
    format: 'esm',
    outfile: out,
    logLevel: 'silent',
    plugins: [stubPlugin],
    external: ['vue', '@iconify-icons/*', '@iconify/*'],
    nodePaths: [path.join(ROOT, 'node_modules'), path.join(LIB, 'node_modules')],
    keepNames: false,
    minifyIdentifiers: false,
    define: { 'import.meta.env.DEV': 'false', 'import.meta.env.PROD': 'true', 'import.meta.env': '{}' },
  })
  const mod = await import(pathToFileURL(out).href + `?t=${Date.now()}`)
  const meta = mod.default || {}
  const metaArgs = stripFns(meta.args || {})
  const iconBodies = new Map()
  for (const [, icon] of Object.entries(iconImports)) {
    const data = await iconByName(icon)
    if (data?.body) iconBodies.set(data.body, icon)
  }
  const stories = []
  const exportOrder = Object.keys(mod).filter((k) => k !== 'default' && k !== '__namedExportsOrder')
  // ordem de declaração no arquivo
  exportOrder.sort((a, b) => src.search(new RegExp(`export const ${a}\\b`)) - src.search(new RegExp(`export const ${b}\\b`)))
  for (const key of exportOrder) {
    const story = mod[key]
    if (!story || typeof story !== 'object') continue
    const args = { ...metaArgs, ...stripFns(story.args || {}) }
    const description = story.parameters?.docs?.description?.story || ''
    const name = story.name || humanize(key)
    const entry = { key, name, description, args: null, render: null }
    const render = story.render || meta.render
    try {
      if (!isPlainSerializable(args)) throw new Error('args não serializáveis')
      entry.args = toJSONSafe(args)
    } catch {
      entry.args = null
    }
    if (render) {
      try {
        const comp = render(args, { args, argTypes: {}, globals: {}, parameters: story.parameters || {}, id: key, name })
        if (!comp || typeof comp !== 'object' || typeof comp.template !== 'string') throw new Error('render sem template')
        const comps = Object.entries(comp.components || {})
        const missing = comps.filter(([k, v]) => !exportedNames.has(k) || (v?.__nova && !exportedNames.has(v.__nova)))
        if (missing.length) throw new Error('componentes não exportados: ' + missing.map((x) => x[0]).join(','))
        // aliases (ex.: components: { Btn: VButton })
        const aliases = Object.fromEntries(comps.filter(([k, v]) => v?.__nova && v.__nova !== k).map(([k, v]) => [k, v.__nova]))
        let state = {}
        const fns = {}
        const kinds = {}
        if (typeof comp.setup === 'function') {
          const warn = console.warn
          console.warn = () => {}
          let raw
          try {
            raw = comp.setup({}, { attrs: {}, slots: {}, emit: () => {}, expose: () => {} })
          } finally {
            console.warn = warn
          }
          if (raw && typeof raw === 'object') {
            for (const [k, v] of Object.entries(raw)) {
              const val = vue.isRef(v) ? v.value : vue.isReactive(v) ? vue.toRaw(v) : v
              kinds[k] = vue.isRef(v) ? 'ref' : vue.isReactive(v) ? 'reactive' : 'plain'
              if (typeof val === 'function') {
                const s = val.toString()
                if (s.length > 2500 || /\[native code\]/.test(s)) throw new Error('função complexa')
                fns[k] = s
              } else if (val && typeof val === 'object' && val.__nova) {
                throw new Error('componente no estado')
              } else {
                if (!isPlainSerializable(val)) throw new Error('estado não serializável: ' + k)
                state[k] = toJSONSafe(val === undefined ? null : val)
              }
            }
          }
        }
        if (/\bargs\b/.test(comp.template) && !('args' in state)) { state.args = entry.args || {}; kinds.args = 'plain' }
        const icons = {}
        const scan = (v, p) => {
          if (v && typeof v === 'object') {
            if (typeof v.body === 'string' && iconBodies.has(v.body)) icons[p] = iconBodies.get(v.body)
            else for (const [k, x] of Object.entries(v)) scan(x, p ? `${p}.${k}` : k)
          }
        }
        scan(state, '')
        entry.render = { template: dedent(comp.template), state, kinds, fns, aliases, icons }
      } catch (e) {
        entry.renderError = String(e.message || e)
      }
    }
    if (!entry.render && !entry.args) continue
    stories.push(entry)
  }
  const componentDocs = parseStoryComponentDocs(meta)
  return { metaArgs: isPlainSerializable(metaArgs) ? toJSONSafe(metaArgs) : {}, stories, title: meta.title, componentDocs }
}

function dedent(s) {
  const lines = s.replace(/^\n+|\s+$/g, '').split('\n')
  const ind = Math.min(...lines.filter((l) => l.trim()).map((l) => l.match(/^\s*/)[0].length))
  return lines.map((l) => l.slice(Number.isFinite(ind) ? ind : 0)).join('\n')
}

// ---------------------------------------------------------------------------
// Monta tudo
// ---------------------------------------------------------------------------
fs.rmSync(OUT_COMP, { recursive: true, force: true })
fs.mkdirSync(OUT_COMP, { recursive: true })

const index = []
let nStories = 0
let nRender = 0
const problems = []
for (const e of entries) {
  const base = path.join(e.dir, e.name)
  const typesFile = fs.existsSync(base + '.types.ts') ? base + '.types.ts' : path.join(e.dir, path.basename(e.dir) + '.types.ts')
  const storyFile = base + '.stories.ts'
  const mdxFile = base + '.mdx'
  const isPrimary = e.name === path.basename(e.dir)
  const specFile = isPrimary ? path.join(e.dir, 'DESIGN-SPEC.md') : ''
  const meta = {
    name: e.name,
    slug: e.name.toLowerCase(),
    category: e.category,
    parent: e.parent,
    implemented: !!e.vue,
    exported: exportedNames.has(e.name),
    source: e.vue ? rel(e.vue) : rel(e.dir),
    typesFile: fs.existsSync(typesFile) ? rel(typesFile) : null,
    storyFile: fs.existsSync(storyFile) ? rel(storyFile) : null,
    title: e.name.replace(/^V/, ''),
    description: '',
    tagline: '',
    usageNotes: '',
    example: '',
    returns: [],
    demo: false,
    props: [],
    events: [],
    slots: [],
    defaults: {},
    hasModel: false,
    stories: [],
    playgroundArgs: {},
    docs: null,
  }
  const mdx = parseMdx(mdxFile)
  const spec = parseSpec(specFile)
  if (mdx) {
    meta.title = mdx.title || meta.title
    meta.description = mdx.description
    if (mdx.example) meta.example = mdx.example
    meta.docs = { accessibility: mdx.accessibility, states: mdx.states, motion: mdx.motion, anatomy: mdx.anatomy }
  }
  if (spec) {
    meta.tagline = spec.tagline || ''
    if (!meta.description) meta.description = spec.goal || spec.tagline || ''
    if (!meta.example && spec.example) meta.example = spec.example
    if (spec.accessibility && !meta.docs?.accessibility) {
      meta.docs = { ...(meta.docs || {}), accessibility: spec.accessibility }
    }
  }
  if (e.vue) {
    const v = parseVue(e.vue)
    meta.events = v.events
    meta.slots = v.slots
    const propsType = v.propsType
    const props = propsType ? propsFromInterface(propsType) : v.inlineProps || []
    if (propsType && !props) problems.push(`${e.name}: interface ${propsType} não encontrada`)
    meta.props = (props || []).map((p) => {
      // `prop: undefined` no withDefaults não é um padrão: só impede o Vue de trocar a ausência por `false`.
      const raw = v.defaults[p.name]
      const d = raw && raw.text !== 'undefined' ? raw : null
      return { ...p, default: d ? d.text : null, defaultValue: d ? d.value : undefined }
    })
    meta.hasModel = meta.props.some((p) => p.name === 'modelValue') && meta.events.some((ev) => ev.name === 'update:modelValue')
    for (const p of meta.props) if (p.defaultValue !== undefined) meta.defaults[p.name] = p.defaultValue
  }
  if (meta.storyFile) {
    try {
      const s = await loadStories(storyFile, e.name)
      meta.stories = s.stories
      meta.playgroundArgs = s.metaArgs
      nStories += s.stories.length
      nRender += s.stories.filter((x) => x.render).length
      // story padrão (primeira só com args) complementa o playground
      const first = s.stories.find((x) => x.args && !x.render) || s.stories.find((x) => x.args)
      if (first) meta.playgroundArgs = { ...meta.playgroundArgs, ...first.args }
      if (s.componentDocs?.description) meta.description = s.componentDocs.description
      if (s.componentDocs?.example) meta.example = s.componentDocs.example
    } catch (err) {
      problems.push(`${e.name}: stories → ${String(err.message || err).slice(0, 400)}`)
    }
  }
  // remove args que não são props (ex.: helpers da story)
  const propNames = new Set(meta.props.map((p) => p.name))
  if (propNames.size) {
    meta.playgroundArgs = Object.fromEntries(Object.entries(meta.playgroundArgs).filter(([k]) => propNames.has(k)))
  }
  applyOverride(meta)
  autoExample(meta)
  // componentes internos (implementados mas não exportados pelo pacote) ficam de fora
  if (meta.implemented && !meta.exported) {
    problems.push(`${e.name}: interno (não exportado) — sem página`)
    continue
  }
  fs.writeFileSync(path.join(OUT_COMP, `${e.name}.json`), JSON.stringify(meta, null, 1))
  index.push({
    name: meta.name,
    slug: meta.slug,
    title: meta.title,
    category: meta.category,
    parent: meta.parent,
    implemented: meta.implemented,
    exported: meta.exported,
    description: meta.description || meta.tagline || '',
    props: meta.props.length,
    stories: meta.stories.length,
  })
}

// Motion: utilitários exportados de src/motion e src/composables
const motionSrcs = ['motion/tokens.ts', 'motion/springs.ts', 'motion/gestures.ts', 'composables/useReducedMotion.ts', 'composables/useSpringValue.ts', 'composables/usePointerDrag.ts', 'composables/useTheme.ts', 'composables/useWarmTooltipGroup.ts', 'composables/useAudioRecorder.ts']
for (const f of motionSrcs) {
  const p = path.join(SRC, f)
  if (!fs.existsSync(p)) continue
  const sf = ts.createSourceFile(p, read(p), ts.ScriptTarget.Latest, true)
  const fnsOut = []
  ts.forEachChild(sf, (n) => {
    const exported = n.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)
    if (!exported) return
    if (ts.isFunctionDeclaration(n) && n.name) {
      const sig = `${n.name.text}(${n.parameters.map((x) => x.getText(sf)).join(', ')})${n.type ? ': ' + n.type.getText(sf) : ''}`
      const doc = ts.getJSDocCommentsAndTags(n).map((j) => (typeof j.comment === 'string' ? j.comment : '')).join(' ').trim()
      fnsOut.push({ kind: 'function', name: n.name.text, signature: sig.replace(/\s+/g, ' '), description: doc, exported: exportedNames.has(n.name.text) })
    } else if (ts.isInterfaceDeclaration(n) || ts.isTypeAliasDeclaration(n)) {
      fnsOut.push({ kind: 'type', name: n.name.text, signature: n.getText(sf).replace(/\/\*\*[\s\S]*?\*\//g, '').trim(), description: '', exported: true })
    } else if (ts.isVariableStatement(n)) {
      for (const d of n.declarationList.declarations) {
        fnsOut.push({ kind: 'const', name: d.name.getText(sf), signature: d.getText(sf).replace(/\s+/g, ' ').slice(0, 300), description: '', exported: exportedNames.has(d.name.getText(sf)) })
      }
    }
  })
  // motion/tokens.ts vira a página `motionTokens` ("tokens" sozinho seria ambíguo com os tokens CSS)
  const name = f === 'motion/tokens.ts' ? 'motionTokens' : path.basename(f, '.ts')
  const isComposable = name.startsWith('use')
  const meta = {
    name,
    slug: name.toLowerCase(),
    category: 'motion',
    parent: null,
    implemented: true,
    exported: fnsOut.some((x) => x.exported && x.kind !== 'type'),
    kind: 'module',
    source: rel(p),
    title: isComposable ? name : name.charAt(0).toUpperCase() + name.slice(1),
    description: firstSentences((read(p).match(/^\/\*\*([\s\S]*?)\*\//)?.[1] || '').replace(/^\s*\*\s?/gm, '').trim().split('\n\n')[0]),
    usageNotes: '',
    example: '',
    returns: [],
    demo: false,
    api: fnsOut,
    props: [],
    events: [],
    slots: [],
    stories: [],
    playgroundArgs: {},
  }
  applyOverride(meta)
  fs.writeFileSync(path.join(OUT_COMP, `${name}.json`), JSON.stringify(meta, null, 1))
  index.push({ name, slug: meta.slug, title: meta.title, category: 'motion', parent: null, implemented: true, exported: meta.exported, description: (meta.description || '').split('\n')[0], props: 0, stories: 0, kind: 'module' })
}

// Taxonomia por propósito (scripts/taxonomy.mjs). A categoria da lib fica em `libCategory`.
const categories = applyTaxonomy(index)
for (const e of index) {
  const f = path.join(OUT_COMP, `${e.name}.json`)
  const m = JSON.parse(fs.readFileSync(f, 'utf8'))
  m.libCategory = e.libCategory
  m.category = e.category
  m.navParent = e.navParent
  fs.writeFileSync(f, JSON.stringify(m, null, 1))
}

let libVersion = ''
try {
  libVersion = JSON.parse(read(path.join(LIB, 'package.json'))).version
} catch {}

// quantidade de tokens --v-* distintos declarados no CSS distribuído
let tokenCount = 0
try {
  const css = read(path.join(LIB, 'dist', 'vueui-nova-kit.css'))
  tokenCount = new Set(css.match(/--v-[a-z0-9-]+(?=\s*:)/g) || []).size
} catch {}

fs.writeFileSync(
  path.join(OUT_DIR, 'components-index.json'),
  JSON.stringify({ generatedAt: new Date().toISOString(), version: libVersion, tokenCount, categories, components: index }, null, 1),
)
fs.rmSync(path.join(ROOT, '.cache'), { recursive: true, force: true })
console.log(`[gen-meta] ${index.length} páginas · ${nStories} stories (${nRender} renderizáveis) · lib ${libVersion}`)
if (problems.length) console.log('[gen-meta] avisos:\n  ' + problems.join('\n  '))
process.exit(0)
