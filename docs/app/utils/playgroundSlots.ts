import { h, resolveComponent, type VNode } from 'vue'
import PlaygroundInspectorFields from '~/components/PlaygroundInspectorFields.vue'
import PlaygroundToastStack from '~/components/docs/PlaygroundToastStack.vue'

/** Texto curto para slots default de containers que já têm padding próprio na lib. */
const PADDED_COPY: Record<string, string> = {
  VPanel: 'Use este painel para agrupar um título, uma descrição e o conteúdo relacionado.',
  VCard: 'Cartão de resumo: descreva o item e, se quiser, ofereça uma ação no rodapé.',
  VSheet: 'Conteúdo da sheet. Feche com Esc ou pelo botão quando o painel for dispensável.',
  VDialog: 'Confirme a ação ou ajuste os detalhes antes de continuar.',
  VSection: 'Seção de conteúdo com título e descrição alinhados ao layout da página.',
  VDrawer: 'Detalhes adicionais e ações secundárias ficam neste painel lateral.',
  VWindow: 'Área principal da janela. A barra de título e as ações ficam no chrome do componente.',
  VAccordionItem: 'Preferências da conta, idioma e opções de notificação.',
  VAutoLayoutGridItem: 'Sprint atual · 8 tarefas abertas',
  VDashboardWidget: 'R$ 84.620 neste mês, +14,8% versus agosto.',
  VMasonryItem: 'Ensaio visual com altura variável.',
  VToolbarGroup: '',
  // conteúdo vem das props (value, items, description); texto solto no slot só poluiria a célula
  VWidgetCell: '',
}

type SlotMap = Record<string, () => VNode | VNode[] | string>

function accordionSlots(): SlotMap {
  const Item = resolveComponent('VAccordionItem')
  const items = [
    { id: 'what', title: 'O que é a Nova UI?', body: 'Biblioteca de componentes Vue 3 com temas, motion e acessibilidade.' },
    { id: 'install', title: 'Como instalar?', body: 'Rode npm install vueui-nova-kit e importe o CSS de tokens uma vez na aplicação.' },
    { id: 'theme', title: 'Como trocar o tema?', body: 'Use data-theme num ancestral ou o composable useTheme().' },
  ]
  return {
    default: () => items.map((item) => h(Item, { id: item.id, title: item.title }, { default: () => item.body })),
  }
}

function inspectorSlots(): SlotMap {
  return {
    general: () => h(PlaygroundInspectorFields, { section: 'general' }),
    layout: () => h(PlaygroundInspectorFields, { section: 'layout' }),
  }
}

function toolbarGroupSlots(): SlotMap {
  const Btn = resolveComponent('VToolbarButton')
  return {
    default: () => [h(Btn, { label: 'N' }), h(Btn, { label: 'I' }), h(Btn, { label: 'S' })],
  }
}

function masonryItemSlots(): SlotMap {
  return {
    media: () =>
      h('div', {
        style: 'height:160px;border-radius:8px;background:linear-gradient(135deg,var(--v-color-primary-200),var(--v-color-info-soft))',
      }),
  }
}

function dashboardRowSlots(): SlotMap {
  const Stat = resolveComponent('VStatCard')
  const Btn = resolveComponent('VButton')
  const kpis = [
    { label: 'Usuários', value: '12.568', delta: '+12%' },
    { label: 'Receita', value: 'R$ 28.430', delta: '+16%' },
    { label: 'Conversão', value: '3,6%', delta: '+0,8%' },
  ]
  return {
    default: () => kpis.map((k) => h(Stat, { ...k, size: 'sm', style: 'flex: 1 1 160px' })),
    actions: () => [h(Btn, { size: 'sm', variant: 'secondary' }, { default: () => 'Filtros' }), h(Btn, { size: 'sm' }, { default: () => 'Exportar' })],
  }
}

function dashboardColumnSlots(): SlotMap {
  const Stat = resolveComponent('VStatCard')
  return {
    default: () => [
      h(Stat, { label: 'Usuários ativos', value: '12.486', delta: '+12%', size: 'sm' }),
      h(Stat, { label: 'Sessões', value: '8.421', delta: '+8%', size: 'sm' }),
    ],
  }
}

function toastStackSlots(): SlotMap {
  // Preview is a custom composition (button + stack); wrapPlaygroundPreview handles it.
  return {}
}

const STRUCTURED: Record<string, () => SlotMap> = {
  VInspectorPanel: inspectorSlots,
  VAccordion: accordionSlots,
  VToolbarGroup: toolbarGroupSlots,
  VMasonryItem: masonryItemSlots,
  VDashboardRow: dashboardRowSlots,
  VDashboardColumn: dashboardColumnSlots,
}

export function hasStructuredPlaygroundSlots(name: string) {
  return Object.prototype.hasOwnProperty.call(STRUCTURED, name)
}

export function playgroundSlots(name: string): SlotMap | undefined {
  return STRUCTURED[name]?.()
}

export function playgroundSlotText(name: string, fallback: string) {
  if (hasStructuredPlaygroundSlots(name)) return PADDED_COPY[name] ?? ''
  return PADDED_COPY[name] ?? fallback
}

/** Subcomponentes que precisam do pai (inject ou contexto visual). */
const WRAP: Record<string, (node: VNode) => VNode> = {
  VAccordionItem: (node) => {
    const Accordion = resolveComponent('VAccordion')
    return h(Accordion, { 'aria-label': 'Exemplo' }, { default: () => node })
  },
  VAutoLayoutGridItem: (node) => {
    const Grid = resolveComponent('VAutoLayoutGrid')
    const Item = resolveComponent('VAutoLayoutGridItem')
    const Card = resolveComponent('VCard')
    const sibling = h(Item, { id: 'sib', interactive: false }, { default: () => h(Card, { title: 'Outro projeto' }, { default: () => 'Em revisão' }) })
    return h(Grid, { minItemWidth: 200, behavior: 'auto-fit' }, { default: () => [node, sibling] })
  },
  VDashboardWidget: (node) => {
    const Grid = resolveComponent('VDashboardWidgetGrid')
    return h(Grid, { cols: 12, rowHeight: 112, gap: 4, style: 'min-height: 240px' }, { default: () => node })
  },
  VMasonryItem: (node) => {
    const Grid = resolveComponent('VMasonryGrid')
    return h(Grid, { cols: 2, gap: 6 }, { default: () => node })
  },
  VToolbarButton: (node) => wrapToolbar('VToolbarButton', node),
  VToolbarDivider: (node) => wrapToolbar('VToolbarDivider', node),
  VToolbarGroup: (node) => wrapToolbar('VToolbarGroup', node),
  VToolbarSpacer: (node) => wrapToolbar('VToolbarSpacer', node),
  VToastStack: () => h(PlaygroundToastStack),
}

function wrapToolbar(name: string, node: VNode) {
  const Toolbar = resolveComponent('VToolbar')
  const Btn = resolveComponent('VToolbarButton')
  const Div = resolveComponent('VToolbarDivider')
  const Spacer = resolveComponent('VToolbarSpacer')
  const kids: VNode[] = []
  if (name === 'VToolbarButton') {
    kids.push(node, h(Div), h(Btn, { label: 'Editar' }), h(Spacer), h(Btn, { label: 'Ajuda' }))
  } else if (name === 'VToolbarDivider') {
    kids.push(h(Btn, { label: 'Arquivo' }), node, h(Btn, { label: 'Editar' }), h(Spacer), h(Btn, { label: 'Ajuda' }))
  } else if (name === 'VToolbarGroup') {
    kids.push(node, h(Spacer), h(Btn, { label: 'Ajuda' }))
  } else {
    kids.push(h(Btn, { label: 'Arquivo' }), h(Div), h(Btn, { label: 'Editar' }), node, h(Btn, { label: 'Ajuda' }))
  }
  return h(Toolbar, { 'aria-label': 'Barra de exemplo' }, { default: () => kids })
}

export function hasPlaygroundPreview(name: string) {
  return hasStructuredPlaygroundSlots(name) || Object.prototype.hasOwnProperty.call(WRAP, name)
}

/** Envolve o preview isolado no pai quando o componente depende desse contexto. */
export function wrapPlaygroundPreview(name: string, node: VNode) {
  const wrap = WRAP[name]
  return wrap ? wrap(node) : node
}
