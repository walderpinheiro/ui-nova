/**
 * Taxonomia da documentação (só no lado da docs).
 *
 * A lib organiza as pastas por categoria técnica (primitives, form, navigation...), o que deixava a
 * barra lateral desequilibrada: 3 "primitivos", 23 em "navigation", tabelas separadas de dados e
 * composables misturados com componentes em "motion". Aqui cada página ganha um grupo por
 * PROPÓSITO. O gerador (gen-meta.mjs) aplica este mapa; a categoria original fica em `libCategory`.
 *
 * Regras:
 * - cada página pertence a exatamente um grupo;
 * - subcomponentes ficam junto do pai (`NAV_PARENT` aninha também os que a lib guarda em pastas
 *   próprias, como VNavItem → VSidebar);
 * - composables/utilitários ficam num grupo separado, nunca misturados com componentes.
 */

export const GROUPS = [
  { id: 'fundamentos', label: 'Fundamentos', icon: 'grid', description: 'Peças atômicas reutilizadas por todo o resto: ícone, tecla de atalho, badge e tag.' },
  { id: 'acoes', label: 'Ações', icon: 'bolt', description: 'Botões, barras de ferramentas e listas de ações.' },
  { id: 'formularios', label: 'Formulários', icon: 'document', description: 'Campos de texto, números, senha, código, arquivos e controles booleanos.' },
  { id: 'selecao', label: 'Seleção e menus', icon: 'command', description: 'Escolher valores (select, datas, cores, segmentos) e menus suspensos.' },
  { id: 'navegacao', label: 'Navegação', icon: 'home', description: 'Abas, trilhas, paginação, etapas, barras do app e busca de comandos.' },
  { id: 'layout', label: 'Layout e grids', icon: 'grid', description: 'Shell do app, painéis divididos e grades de conteúdo e dashboard.' },
  { id: 'superficies', label: 'Superfícies', icon: 'folder', description: 'Containers no fluxo da página: card, painel, seção, inspector, janela e acordeão.' },
  { id: 'overlays', label: 'Overlays', icon: 'file', description: 'Camadas sobre a página: diálogo, drawer, sheet, popover, tooltip e menu de contexto.' },
  { id: 'feedback', label: 'Feedback e status', icon: 'clock', description: 'Alertas, toasts, notificações, progresso, carregamento e estados vazios.' },
  { id: 'dados', label: 'Dados e tabelas', icon: 'chart', description: 'Tabelas, filtros, listas de descrição, linha do tempo e quadro kanban.' },
  { id: 'graficos', label: 'Gráficos e métricas', icon: 'chart', description: 'Barras, funil, KPIs e fluxos com métricas.' },
  { id: 'midia', label: 'Mídia e pessoas', icon: 'users', description: 'Avatares, grupos de avatares e galerias de imagens.' },
  { id: 'ia', label: 'IA', icon: 'zap', description: 'Componentes feitos para interfaces de agentes: prompt, voz, raciocínio e execução de ferramentas.' },
  { id: 'composables', label: 'Composables e utilitários', icon: 'settings', description: 'Funções use*, tokens de motion em JS, springs e gestos. Não são componentes: são lógica reutilizável.' },
]

/** nome da página → grupo */
export const TAXONOMY = {
  // Fundamentos
  VIcon: 'fundamentos', VKbd: 'fundamentos', VBadge: 'fundamentos', VTag: 'fundamentos',
  // Ações
  VButton: 'acoes', VToolbar: 'acoes', VToolbarButton: 'acoes', VToolbarDivider: 'acoes', VToolbarGroup: 'acoes', VToolbarSpacer: 'acoes',
  VActionList: 'acoes', VSwipeRow: 'acoes',
  // Formulários
  VTextInput: 'formularios', VTextarea: 'formularios', VNumberInput: 'formularios', VPasswordInput: 'formularios', VOtpInput: 'formularios',
  VSearchField: 'formularios', VTagInput: 'formularios', VFileUpload: 'formularios', VCheckbox: 'formularios', VRadioGroup: 'formularios',
  VSwitch: 'formularios', VSlider: 'formularios',
  // Seleção e menus
  VSelect: 'selecao', VDatePicker: 'selecao', VDateRangePicker: 'selecao', VTimeRange: 'selecao', VColorPicker: 'selecao',
  VSegmentedControl: 'selecao', VDropdownMenu: 'selecao', VMenuBar: 'selecao',
  // Navegação
  VTabs: 'navegacao', VBreadcrumb: 'navegacao', VPagination: 'navegacao', VStepper: 'navegacao', VTreeNavigation: 'navegacao',
  VSidebar: 'navegacao', VNavItem: 'navegacao', VTopBar: 'navegacao', VBottomUtilityBar: 'navegacao',
  VCommandPalette: 'navegacao', VCommandItem: 'navegacao',
  // Layout e grids
  VAppShell: 'layout', VSplitView: 'layout', VResizablePanel: 'layout', VAutoLayoutGrid: 'layout', VAutoLayoutGridItem: 'layout',
  VCardGrid: 'layout', VMasonryGrid: 'layout', VMasonryItem: 'layout', VDashboardWidgetGrid: 'layout', VDashboardWidget: 'layout',
  VCanvasGrid: 'layout', VDashboardColumn: 'layout', VDashboardRow: 'layout', VSnapGrid: 'layout', VThumbnailGrid: 'layout', VWidgetCell: 'layout',
  // Superfícies
  VCard: 'superficies', VPanel: 'superficies', VSection: 'superficies', VInspectorPanel: 'superficies', VWindow: 'superficies',
  VAccordion: 'superficies', VAccordionItem: 'superficies',
  // Overlays
  VDialog: 'overlays', VDrawer: 'overlays', VSheet: 'overlays', VPopover: 'overlays', VTooltip: 'overlays', VContextMenu: 'overlays',
  // Feedback e status
  VAlert: 'feedback', VBanner: 'feedback', VToast: 'feedback', VToastStack: 'feedback', VNotificationCenter: 'feedback',
  VNotificationItem: 'feedback', VProgress: 'feedback', VSpinner: 'feedback', VSkeleton: 'feedback', VEmptyState: 'feedback', VStatusMark: 'feedback',
  // Dados e tabelas
  VTable: 'dados', VGroupedTable: 'dados', VFilterBar: 'dados', VDescriptionList: 'dados', VTimeline: 'dados', VKanbanBoard: 'dados',
  VDiffStat: 'dados', VDateTile: 'dados',
  // Gráficos e métricas
  VBarChart: 'graficos', VBarList: 'graficos', VFunnelChart: 'graficos', VStatCard: 'graficos', VFlowPath: 'graficos',
  // Mídia e pessoas
  VAvatar: 'midia', VGroupAvatar: 'midia', VImageGallery: 'midia',
  // IA
  VPromptBar: 'ia', VThoughtLine: 'ia', VAgentChip: 'ia', VAudioRecorder: 'ia',
  // Composables e utilitários
  useTheme: 'composables', useReducedMotion: 'composables', useSpringValue: 'composables', usePointerDrag: 'composables',
  useWarmTooltipGroup: 'composables', useAudioRecorder: 'composables', motionTokens: 'composables', springs: 'composables', gestures: 'composables',
}

/**
 * Pais de navegação para subcomponentes que a lib guarda em pastas próprias.
 * (Os que já vivem na pasta do pai vêm com `parent` do gerador.)
 */
export const NAV_PARENT = {
  VNavItem: 'VSidebar',
  VCommandItem: 'VCommandPalette',
  VNotificationItem: 'VNotificationCenter',
}

/** Ordem fixa dentro do grupo (o resto entra em ordem alfabética depois destes). */
export const ORDER = {
  fundamentos: ['VIcon', 'VKbd', 'VBadge', 'VTag'],
  acoes: ['VButton', 'VToolbar', 'VActionList', 'VSwipeRow'],
  formularios: ['VTextInput', 'VTextarea', 'VNumberInput', 'VSearchField', 'VPasswordInput', 'VOtpInput', 'VTagInput', 'VFileUpload', 'VCheckbox', 'VRadioGroup', 'VSwitch', 'VSlider'],
  selecao: ['VSelect', 'VSegmentedControl', 'VDatePicker', 'VDateRangePicker', 'VTimeRange', 'VColorPicker', 'VDropdownMenu', 'VMenuBar'],
  navegacao: ['VTabs', 'VBreadcrumb', 'VPagination', 'VStepper', 'VTreeNavigation', 'VSidebar', 'VTopBar', 'VBottomUtilityBar', 'VCommandPalette'],
  layout: [
    'VAppShell', 'VSplitView', 'VResizablePanel', 'VCardGrid', 'VAutoLayoutGrid', 'VMasonryGrid', 'VThumbnailGrid',
    'VDashboardRow', 'VDashboardColumn', 'VWidgetCell', 'VDashboardWidgetGrid', 'VSnapGrid', 'VCanvasGrid',
  ],
  superficies: ['VCard', 'VPanel', 'VSection', 'VAccordion', 'VInspectorPanel', 'VWindow'],
  overlays: ['VDialog', 'VDrawer', 'VSheet', 'VPopover', 'VTooltip', 'VContextMenu'],
  feedback: ['VAlert', 'VBanner', 'VToast', 'VNotificationCenter', 'VProgress', 'VSpinner', 'VSkeleton', 'VStatusMark', 'VEmptyState'],
  dados: ['VTable', 'VGroupedTable', 'VFilterBar', 'VDescriptionList', 'VTimeline', 'VKanbanBoard', 'VDiffStat', 'VDateTile'],
  graficos: ['VStatCard', 'VBarChart', 'VBarList', 'VFunnelChart', 'VFlowPath'],
  midia: ['VAvatar', 'VImageGallery'],
  ia: ['VPromptBar', 'VThoughtLine', 'VAgentChip', 'VAudioRecorder'],
  composables: ['useTheme', 'useReducedMotion', 'useSpringValue', 'usePointerDrag', 'useWarmTooltipGroup', 'useAudioRecorder', 'motionTokens', 'springs', 'gestures'],
}

// ícones: só nomes aceitos pelo registry do VCommandPalette (busca da docs)

/**
 * Aplica a taxonomia ao índice. Falha alto se surgir página nova sem grupo, para a regeneração
 * nunca esconder um componente num grupo errado.
 */
export function applyTaxonomy(index) {
  const missing = index.filter((e) => !TAXONOMY[e.name]).map((e) => e.name)
  if (missing.length) throw new Error(`[taxonomy] páginas sem grupo em scripts/taxonomy.mjs: ${missing.join(', ')}`)
  for (const e of index) {
    e.libCategory = e.category
    e.category = TAXONOMY[e.name]
    e.navParent = e.parent || NAV_PARENT[e.name] || null
  }
  const gi = (id) => GROUPS.findIndex((g) => g.id === id)
  const rootOf = (e) => e.navParent || e.name
  const rootEntry = new Map(index.map((e) => [e.name, e]))
  const pos = (e) => {
    const r = rootEntry.get(rootOf(e)) || e
    const o = ORDER[e.category] || []
    const i = o.indexOf(r.name)
    return [0, i < 0 ? 999 : i, r.name]
  }
  index.sort((a, b) => {
    if (a.category !== b.category) return gi(a.category) - gi(b.category)
    const pa = pos(a), pb = pos(b)
    for (let k = 0; k < 3; k++) if (pa[k] !== pb[k]) return pa[k] < pb[k] ? -1 : 1
    // pai antes dos filhos, filhos em ordem alfabética
    if (!a.navParent !== !b.navParent) return a.navParent ? 1 : -1
    return a.name.localeCompare(b.name)
  })
  return GROUPS.map((g) => ({ id: g.id, label: g.label, description: g.description, icon: g.icon, count: index.filter((i) => i.category === g.id).length })).filter((g) => g.count)
}
