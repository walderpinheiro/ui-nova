// Gera src/icons/registry.ts: o registry público de nomes de ícone da lib (iconNames, IconName, iconRegistry).
// Reúne os mapas KEYLINE_ICONS dos componentes. Quando dois componentes mapeiam o mesmo nome para ícones
// diferentes, vale o primeiro na ordem de SOURCES (é a ordem que o catálogo A2UI usa). Cada componente
// continua com o próprio mapa para os seus ajustes visuais.
// Uso: node scripts/gen-icon-registry.mjs [--check]
import fs from 'node:fs'

const SOURCES = [
  'src/components/containment/VPanel/mountVPanel.ts',
  'src/components/containment/VSection/mountVSection.ts',
  'src/components/feedback/VBadge/mountVBadge.ts',
  'src/components/navigation/VBreadcrumb/mountVBreadcrumb.ts',
  'src/components/navigation/VCommandPalette/mountVCommandPalette.ts',
  'src/components/navigation/VDropdownMenu/mountVDropdownMenu.ts',
  'src/components/navigation/VSegmentedControl/mountVSegmentedControl.ts',
  'src/components/navigation/VSidebar/mountVSidebar.ts',
  'src/components/navigation/VTabs/mountVTabs.ts',
  'src/components/navigation/VToolbar/mountVToolbarButton.ts',
]
const OUT = 'src/icons/registry.ts'

const map = new Map()
for (const file of SOURCES) {
  const src = fs.readFileSync(file, 'utf8')
  const imports = new Map([...src.matchAll(/import\s+(\w+)\s+from\s+'@iconify-icons\/keyline-icons\/([\w-]+)'/g)].map((m) => [m[1], m[2]]))
  const block = src.match(/KEYLINE_ICONS[^=]*=\s*\{([\s\S]*?)\n\}/)?.[1]
  if (!block) throw new Error(`${file}: KEYLINE_ICONS não encontrado`)
  for (const m of block.matchAll(/['"]?([\w-]+)['"]?\s*:\s*(\w+)/g)) {
    const icon = imports.get(m[2])
    if (!icon) throw new Error(`${file}: ${m[1]} aponta para ${m[2]}, que não é um import keyline`)
    if (!map.has(m[1])) map.set(m[1], icon)
  }
}
// outros arquivos com KEYLINE_ICONS precisam estar em SOURCES
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${d}/${e.name}`) : [`${d}/${e.name}`]))
const extra = walk('src/components').filter((f) => /\.ts$/.test(f) && !/stories|_tests/.test(f) && fs.readFileSync(f, 'utf8').includes('const KEYLINE_ICONS') && !SOURCES.includes(f))
if (extra.length) throw new Error(`KEYLINE_ICONS fora de SOURCES: ${extra.join(', ')}`)

const names = [...map.keys()].sort()
const files = [...new Set(map.values())].sort()
const v = (f) => 'k_' + f.replace(/[^a-z0-9]/gi, '_')
const out = [
  '// GERADO por scripts/gen-icon-registry.mjs a partir dos KEYLINE_ICONS dos componentes. Não edite à mão.',
  "import type { IconifyIcon } from '@iconify/types'",
  ...files.map((f) => `import ${v(f)} from '@iconify-icons/keyline-icons/${f}'`),
  '',
  '/** Todos os nomes de ícone aceitos pelas props `icon: string` da lib (e pelo `IconName` do catálogo A2UI). */',
  `export const iconNames = [\n${names.map((n) => `  '${n}',`).join('\n')}\n] as const`,
  '',
  'export type IconName = (typeof iconNames)[number]',
  '',
  '/** Nome → ícone keyline. */',
  'export const iconRegistry: Readonly<Record<IconName, IconifyIcon>> = {',
  ...names.map((n) => `  '${n}': ${v(map.get(n))},`),
  '}',
  '',
  '/** Resolve um nome de ícone (sem diferenciar maiúsculas); `undefined` se não existir. */',
  'export function resolveIconName(name: string | null | undefined): IconifyIcon | undefined {',
  '  if (!name) return undefined',
  '  return (iconRegistry as Record<string, IconifyIcon>)[name.toLowerCase()]',
  '}',
  '',
].join('\n')

if (process.argv.includes('--check')) {
  const cur = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : ''
  if (cur !== out) {
    console.error(`[icons] ${OUT} está desatualizado: rode node scripts/gen-icon-registry.mjs`)
    process.exit(1)
  }
  console.log(`[icons] registry em dia (${names.length} nomes)`)
} else {
  fs.writeFileSync(OUT, out)
  console.log(`[icons] ${OUT}: ${names.length} nomes, ${files.length} ícones`)
}
