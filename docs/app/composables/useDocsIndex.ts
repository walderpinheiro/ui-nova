import index from '~/generated/components-index.json'
import a2uiData from '~/generated/a2ui.json'

export interface IndexEntry {
  name: string
  slug: string
  title: string
  /** grupo da taxonomia da docs (scripts/taxonomy.mjs) */
  category: string
  /** pasta/categoria original na lib */
  libCategory?: string
  parent: string | null
  /** pai na navegação (inclui subcomponentes que a lib guarda em pastas próprias) */
  navParent?: string | null
  implemented: boolean
  exported: boolean
  description: string
  props: number
  stories: number
  kind?: string
}

export interface DocsCategory {
  id: string
  label: string
  description?: string
  icon?: string
  count: number
}

export interface GuidePage {
  title: string
  to: string
  description: string
  icon: string
}

export const GUIDE_PAGES: GuidePage[] = [
  { title: 'Introdução', to: '/docs', description: 'O que é o Nova UI e como esta documentação funciona.', icon: 'home' },
  { title: 'Instalação', to: '/docs/instalacao', description: 'npm install, estilos, tokens, registro global e por componente, Nuxt e Vite.', icon: 'bolt' },
  { title: 'Configuração de tema', to: '/docs/tema', description: 'Light/dark via data-theme, troca em runtime e useTheme().', icon: 'moon' },
  { title: 'Customização de estilo', to: '/docs/customizacao', description: 'Sobrescreva tokens --v-*: cores, raios, espaçamento, tipografia e motion.', icon: 'settings' },
]

/** Páginas da seção IA (componentes de IA + A2UI). */
export const IA_PAGES: GuidePage[] = [
  { title: 'IA na Nova UI', to: '/docs/ia', description: 'Componentes para interfaces de agentes e um chat de exemplo montado só com a lib.', icon: 'zap' },
]
export const A2UI_PAGES: GuidePage[] = [
  { title: 'Visão geral do A2UI', to: '/docs/ia/a2ui', description: 'Protocolo A2UI v1.0, fluxo agente ↔ renderer, como a ui-nova se encaixa, entrega e conformance.', icon: 'file' },
  { title: 'Catálogo', to: '/docs/ia/a2ui/catalogo', description: `Os ${a2uiData.catalog.components.length} componentes do catálogo v1, com props do fio e mapeamento dos 111 da lib.`, icon: 'grid' },
  { title: 'Exemplos', to: '/docs/ia/a2ui/exemplos', description: 'Três conversas A2UI com JSON, renderizadas ao vivo pelo @vueui-nova/a2ui.', icon: 'document' },
  { title: 'Galeria', to: '/docs/ia/a2ui/galeria', description: `Cada um dos ${a2uiData.catalog.components.length} componentes do catálogo renderizado pelo renderer, em light e dark.`, icon: 'image' },
  { title: 'Skills para agentes', to: '/docs/ia/a2ui/skills', description: 'Cinco skills para agentes usarem a lib e gerarem telas A2UI.', icon: 'bolt' },
  { title: 'Decisões', to: '/docs/ia/a2ui/decisoes', description: 'D1–D12: as decisões de projeto do renderer e onde cada uma está aplicada.', icon: 'settings' },
]

export function useDocsIndex() {
  const components = index.components as IndexEntry[]
  const categories = index.categories as DocsCategory[]
  const byCategory = categories.map((c) => ({ ...c, items: components.filter((x) => x.category === c.id) }))
  const pathFor = (e: IndexEntry) => `/docs/components/${e.slug}`
  const tokenCount = (index as { tokenCount?: number }).tokenCount ?? 0
  const componentCount = components.filter((c) => c.kind !== 'module').length
  const moduleCount = components.length - componentCount
  return { version: index.version as string, tokenCount, components, categories, byCategory, pathFor, componentCount, moduleCount }
}

/** Descrição curta de cada grupo (vem de scripts/taxonomy.mjs via índice gerado). */
export const CATEGORY_DESCRIPTIONS: Record<string, string> = Object.fromEntries(
  (index.categories as DocsCategory[]).map((c) => [c.id, c.description ?? '']),
)
