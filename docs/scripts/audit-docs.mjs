#!/usr/bin/env node
/**
 * Audita as páginas geradas em app/generated/components.
 * Exige descrição + exemplo em todas as páginas.
 * Componentes/subcomponentes implementados precisam de preview (stories, playground
 * com controles, ou preview estruturado/envolvido no pai).
 * Módulos (composables) precisam de seção de uso (exemplo ou retornos) e demo quando marcado.
 * Toda página precisa ter implementação na lib: componente sem .vue reprova a auditoria.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = path.join(ROOT, 'app/generated/components')
const INDEX = path.join(ROOT, 'app/generated/components-index.json')

// Precisa ficar alinhado a app/utils/playgroundSlots.ts
const WRAPPED = new Set([
  'VAccordionItem',
  'VAutoLayoutGridItem',
  'VDashboardWidget',
  'VMasonryItem',
  'VToolbarButton',
  'VToolbarDivider',
  'VToolbarGroup',
  'VToolbarSpacer',
  'VToastStack',
  'VInspectorPanel',
  'VAccordion',
])

function hasControls(meta) {
  return (meta.props || []).some((p) => p.control?.kind && p.control.kind !== 'none')
}

function hasPreview(meta) {
  if (!meta.implemented || meta.kind === 'module') return true
  if ((meta.stories || []).length) return true
  if (hasControls(meta) || WRAPPED.has(meta.name)) return true
  return false
}

if (!fs.existsSync(OUT) || !fs.existsSync(INDEX)) {
  console.error('[audit-docs] rode npm run gen:meta primeiro')
  process.exit(1)
}

const index = JSON.parse(fs.readFileSync(INDEX, 'utf8'))
const files = fs.readdirSync(OUT).filter((f) => f.endsWith('.json'))
const pages = files.map((f) => JSON.parse(fs.readFileSync(path.join(OUT, f), 'utf8')))

const noDescription = []
const noExample = []
const noPreview = []
const noModuleUsage = []
const noModuleDemo = []

for (const meta of pages) {
  const desc = (meta.description || meta.tagline || '').trim()
  if (!desc) noDescription.push(meta.name)
  if (!(meta.example || '').trim()) noExample.push(meta.name)
  if (meta.implemented && meta.kind !== 'module' && !hasPreview(meta)) noPreview.push(meta.name)
  if (meta.kind === 'module') {
    if (!(meta.example || '').trim() || !(meta.returns || []).length) noModuleUsage.push(meta.name)
    if (meta.demo && !['motionTokens', 'gestures', 'springs', 'useAudioRecorder', 'usePointerDrag', 'useReducedMotion', 'useSpringValue', 'useTheme', 'useWarmTooltipGroup'].includes(meta.name)) {
      // demo flag without a known live demo
      noModuleDemo.push(meta.name)
    }
    if (!meta.demo) noModuleDemo.push(meta.name)
  }
}

const report = {
  generatedAt: index.generatedAt,
  version: index.version,
  pages: pages.length,
  implemented: pages.filter((p) => p.implemented && p.kind !== 'module').length,
  notImplemented: pages.filter((p) => !p.implemented).map((p) => p.name),
  modules: pages.filter((p) => p.kind === 'module').length,
  noDescription,
  noExample,
  noPreview,
  noModuleUsage,
  noModuleDemo,
}

const ok =
  !report.notImplemented.length &&
  !noDescription.length &&
  !noExample.length &&
  !noPreview.length &&
  !noModuleUsage.length &&
  !noModuleDemo.length

console.log(`[audit-docs] ${report.pages} páginas · lib ${report.version}`)
console.log(`  com descrição: ${report.pages - noDescription.length}/${report.pages}`)
console.log(`  com exemplo:   ${report.pages - noExample.length}/${report.pages}`)
console.log(`  preview (componentes implementados): ${report.implemented - noPreview.length}/${report.implemented}`)
console.log(`  módulos com uso+retorno+demo: ${report.modules - new Set([...noModuleUsage, ...noModuleDemo]).size}/${report.modules}`)
console.log(`  sem implementação na lib: ${report.notImplemented.length}`)

if (!ok) {
  const dump = (label, arr) => arr.length && console.log(`  ${label} (${arr.length}): ${arr.join(', ')}`)
  dump('sem implementação', report.notImplemented)
  dump('sem descrição', noDescription)
  dump('sem exemplo', noExample)
  dump('sem preview', noPreview)
  dump('módulo sem uso/retorno', noModuleUsage)
  dump('módulo sem demo', noModuleDemo)
  process.exit(1)
}

console.log('[audit-docs] zero lacunas')
process.exit(0)
