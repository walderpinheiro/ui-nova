/**
 * Configuração do catálogo A2UI da ui-nova — ÚNICA fonte manual do gerador.
 *
 * Tudo o que é "fato" (props, tipos, enums, defaults, descrições, eventos) vem do código
 * via app/generated/components/*.json + *.types.ts. Aqui só ficam DECISÕES:
 *   - qual componente entra no catálogo (v1) ou fica fora, com o motivo (fora)
 *   - nome A2UI (sem o prefixo V)
 *   - qual prop é o valor ligado (two-way binding; `extraBinds` para o 2º valor) e quais eventos viram actions
 *   - `sensitive: true` → input sensível (D11), só renderiza com opt-in do host
 *   - como os slots viram filhos A2UI (child / children / slots nomeados)
 *   - props excluídas do fio (motion, testIds, ids de DOM, etc.)
 *   - equivalente no catálogo básico do A2UI (para a camada de compatibilidade)
 *   - `checkable: true` → aceita `@checks` mesmo sem ser input (ex.: Button, como no catálogo básico)
 */

/** Props que nunca vão para o fio: detalhes de DOM/teste, ou que o host controla. */
export const GLOBAL_EXCLUDED_PROPS = [
  'id', 'domId', 'name', 'dataTestId', 'removeTestId', 'testId',
  'motion', // reduced-motion é decidido pelo host (useReducedMotion), não pelo agente
  'teleport', 'persistKey', 'ariaControls', 'ariaLabelledby', 'ariaDescribedby',
  'modelValue', // substituída pelo campo `value` ligado ao data model (ver `bind`)
  'open', // overlays: visibilidade ligada ao data model via `bind`
  'ariaLabel', // v1.0 já tem `@accessibility.label` (ComponentCommon); o renderer mapeia → ariaLabel
  'leaving', // estado interno de animação de saída
]

/**
 * Entradas do catálogo. `wave`:
 *   v1   → entra no catálogo v1 (gerado em catalog/ui-nova.catalog.schema.json)
 *   fora → não entra numa surface A2UI, com o motivo em `note` (shell de app, gesto/drag do host,
 *          arquivo binário, módulo JS). É decisão final, não pendência.
 */
export const ENTRIES = {
  // ---------------------------------------------------------------- primitives
  VIcon: { wave: 'v1', a2ui: 'Icon', basic: 'Icon', note: 'Prop `icon` (mesmo nome usado nos demais componentes da ui-nova; no catálogo básico é `name`) — string do registry central de ícones keyline.' },
  VKbd: { wave: 'v1', a2ui: 'Kbd' },
  VTag: { wave: 'v1', a2ui: 'Tag', slots: { default: 'label:text' }, actions: { click: 'action', remove: 'removeAction' } },

  // ---------------------------------------------------------------- form
  VButton: {
    wave: 'v1', a2ui: 'Button', basic: 'Button',
    slots: { default: 'child' }, actions: { click: 'action' }, required: ['child', 'action'], checkable: true,
    excludeProps: ['microInteraction', 'undoWindow', 'holdDuration', 'favoriteCount', 'type'],
  },
  VTextInput: { wave: 'v1', a2ui: 'TextInput', basic: 'TextField', bind: { prop: 'modelValue', as: 'value', event: 'update:modelValue' }, excludeProps: ['autocomplete'] },
  VTextarea: { wave: 'v1', a2ui: 'Textarea', basic: 'TextField (variant longText)', bind: { prop: 'modelValue', as: 'value', event: 'update:modelValue' } },
  VNumberInput: { wave: 'v1', a2ui: 'NumberInput', basic: 'TextField (variant number)', bind: { prop: 'modelValue', as: 'value', event: 'update:modelValue' } },
  VSelect: { wave: 'v1', a2ui: 'Select', basic: 'ChoicePicker / MultipleChoice (1 seleção)', bind: { prop: 'modelValue', as: 'value', event: 'update:modelValue' }, excludeProps: ['clearValue', 'leadingIcon'] },
  VRadioGroup: { wave: 'v1', a2ui: 'RadioGroup', basic: 'ChoicePicker / MultipleChoice (1 seleção)', bind: { prop: 'modelValue', as: 'value', event: 'update:modelValue' } },
  VCheckbox: { wave: 'v1', a2ui: 'Checkbox', basic: 'CheckBox', bind: { prop: 'modelValue', as: 'value', event: 'update:modelValue' }, excludeProps: ['strikeThrough', 'doneOpacity', 'value', 'linkHref', 'linkLabel'] },
  VSwitch: { wave: 'v1', a2ui: 'Switch', basic: 'CheckBox', bind: { prop: 'modelValue', as: 'value', event: 'update:modelValue' }, excludeProps: ['showIcon'] },
  VSlider: { wave: 'v1', a2ui: 'Slider', basic: 'Slider', bind: { prop: 'modelValue', as: 'value', event: 'update:modelValue' }, excludeProps: ['trackBackground'] },
  VDatePicker: { wave: 'v1', a2ui: 'DatePicker', basic: 'DateTimeInput (enableDate)', bind: { prop: 'modelValue', as: 'value', event: 'update:modelValue' }, excludeProps: ['rangeValue', 'range', 'eventDates', 'preset', 'presets', 'disabledDates'] },
  VSegmentedControl: { wave: 'v1', a2ui: 'SegmentedControl', basic: 'ChoicePicker (chips)', bind: { prop: 'modelValue', as: 'value', event: 'update:modelValue' } },
  VTagInput: { wave: 'v1', a2ui: 'TagInput', bind: { prop: 'modelValue', as: 'value', event: 'update:modelValue' }, actions: { add: 'addAction', remove: 'removeAction' }, note: '`validateTag` (função) fica fora do fio; use `maxTags`, `allowDuplicates` e `@checks`.' },
  VSearchField: { wave: 'v1', a2ui: 'SearchField', bind: { prop: 'modelValue', as: 'value', event: 'update:modelValue' }, actions: { search: 'searchAction', select: 'selectAction', clear: 'clearAction' }, excludeProps: ['inputTestId', 'clearTestId', 'shortcutTestId', 'extraInputAttrs', 'autocomplete', 'shortcut', 'shortcutKeys'], note: 'Sugestões vêm do data model; o agente atualiza `suggestions` em resposta a `searchAction`.' },
  VDateRangePicker: { wave: 'v1', a2ui: 'DateRangePicker', bind: { prop: 'modelValue', as: 'value', event: 'update:modelValue' }, actions: { apply: 'applyAction' }, excludeProps: ['presets', 'disabledDates'], note: 'Valor `{start, end}` em ISO 8601 no fio; o renderer converte para Date e de volta.' },
  VTimeRange: { wave: 'v1', a2ui: 'TimeRange', bind: { prop: 'start', as: 'start', event: 'update:start' }, extraBinds: [{ prop: 'end', as: 'end', event: 'update:end' }], actions: { close: 'closeAction' }, note: 'Dois valores ligados: `start` e `end` (HH:mm).' },
  VColorPicker: { wave: 'v1', a2ui: 'ColorPicker', bind: { prop: 'modelValue', as: 'value', event: 'update:modelValue' }, excludeProps: ['recentColors', 'selected'], note: 'O valor é o dado escolhido pelo usuário (hex); cores de apresentação continuam só por token (D8).' },
  VPasswordInput: { wave: 'v1', a2ui: 'PasswordInput', bind: { prop: 'modelValue', as: 'value', event: 'update:modelValue' }, sensitive: true, excludeProps: ['autocomplete'], note: 'Input sensível (D11): só renderiza com `allowSensitive: true` no host; sem isso vira fallback + error.' },
  VOtpInput: { wave: 'v1', a2ui: 'OtpInput', bind: { prop: 'modelValue', as: 'value', event: 'update:modelValue' }, sensitive: true, actions: { complete: 'completeAction', resend: 'resendAction' }, note: 'Input sensível (D11): só renderiza com `allowSensitive: true` no host.' },
  VFileUpload: { wave: 'fora', note: 'Arquivo (File) não é JSON: o upload é do host, que entrega ao agente só a referência (URL/id) por action.' },
  VAudioRecorder: { wave: 'fora', note: 'Exige microfone e fluxo de mídia; não é UI declarativa.' },
  VPromptBar: { wave: 'fora', note: 'É o input do chat do host, não conteúdo de surface.' },

  // ---------------------------------------------------------------- navigation
  VTabs: { wave: 'v1', a2ui: 'Tabs', basic: 'Tabs', bind: { prop: 'modelValue', as: 'value', event: 'update:modelValue' }, slots: { default: 'tabs' }, note: '`items` é derivado de `tabs[].{value,label,icon}`; o slot default renderiza o `child` da aba ativa.', excludeProps: ['items', 'panels'] },
  VStepper: { wave: 'v1', a2ui: 'Stepper', bind: { prop: 'modelValue', as: 'value', event: 'update:modelValue' }, actions: { 'step-click': 'stepAction' } },
  VSegmentedControl_: null,
  VBreadcrumb: { wave: 'v1', a2ui: 'Breadcrumb', actions: { navigate: 'navigateAction' }, note: 'Navegação só por action: o renderer descarta `href`/`to` dos itens.' },
  VPagination: { wave: 'v1', a2ui: 'Pagination', bind: { prop: 'modelValue', as: 'value', event: 'update:modelValue' }, extraBinds: [{ prop: 'pageSize', as: 'pageSize', event: 'update:pageSize' }], actions: { 'update:page': 'pageAction' } },
  VActionList: { wave: 'v1', a2ui: 'ActionList', actions: { select: 'selectAction', 'section-action': 'sectionAction' }, note: 'Itens viram actions; `href` dos itens é descartado pelo renderer.' },
  VDropdownMenu: { wave: 'v1', a2ui: 'DropdownMenu', bind: { prop: 'value', as: 'value', event: 'update:value' }, actions: { select: 'selectAction' }, excludeProps: ['modelValue'], note: 'O gatilho é o botão da própria lib (`label`/`icon`); cada item escolhido dispara `selectAction`.' },
  VContextMenu: { wave: 'fora', note: 'Abre nas coordenadas do clique direito sobre a UI do host; numa surface o DropdownMenu cobre o caso.' },
  VPopover: { wave: 'fora', note: 'Ancorado a um gatilho arbitrário; Tooltip e DropdownMenu cobrem os casos de surface.' },
  VCommandPalette: { wave: 'fora', note: 'Feature global do host (Cmd+K).' },
  VCommandItem: { wave: 'fora', note: 'Subparte do VCommandPalette.' },
  VTreeNavigation: { wave: 'v1', a2ui: 'TreeNavigation', bind: { prop: 'active', as: 'value', event: 'update:active' }, extraBinds: [{ prop: 'expandedKeys', as: 'expanded', event: 'update:expandedKeys' }], actions: { select: 'selectAction' }, excludeProps: ['lazy', 'iconField'], note: 'Árvore completa no fio; `loadChildren` (função) fica fora.' },
  VSidebar: { wave: 'fora', note: 'Shell de app.' },
  VTopBar: { wave: 'fora', note: 'Shell de app.' },
  VMenuBar: { wave: 'fora', note: 'Shell de app.' },
  VBottomUtilityBar: { wave: 'fora', note: 'Shell de app (fixed/safe-area).' },
  VNavItem: { wave: 'fora', note: 'Subparte de navegação do shell.' },
  VSwipeRow: { wave: 'fora', note: 'Gesto de swipe da UI do host; numa surface as ações viram Buttons.' },
  VToolbar: { wave: 'fora', note: 'Ferramentas de editor do host.' },
  VToolbarButton: { wave: 'fora', note: 'Subparte do VToolbar.' },
  VToolbarDivider: { wave: 'fora', note: 'Subparte do VToolbar.' },
  VToolbarGroup: { wave: 'fora', note: 'Subparte do VToolbar.' },
  VToolbarSpacer: { wave: 'fora', note: 'Subparte do VToolbar.' },

  // ---------------------------------------------------------------- containment
  VCard: {
    wave: 'v1', a2ui: 'Card', basic: 'Card',
    slots: { default: 'child', actions: 'actions', footer: 'footer' },
    actions: { click: 'action' },
    excludeProps: ['refineFrame', 'mediaPlacement', 'badge'],
  },
  VSection: { wave: 'v1', a2ui: 'Section', basic: 'Column', slots: { default: 'child', actions: 'actions', footer: 'footer' } },
  VPanel: { wave: 'v1', a2ui: 'Panel', bind: { prop: 'modelValue', as: 'expanded', event: 'update:modelValue' }, slots: { default: 'child', actions: 'actions', footer: 'footer' }, excludeProps: ['open'] },
  VSheet: { wave: 'v1', a2ui: 'Sheet', bind: { prop: 'modelValue', as: 'open', event: 'update:modelValue' }, slots: { default: 'child', footer: 'footer', actions: 'actions' }, actions: { close: 'closeAction' }, excludeProps: ['open', 'rootClass', 'surfaceClass', 'testIds', 'rootDataAttrs', 'disabled'], note: 'Overlay lateral com o mesmo modelo do Modal.' },
  VWindow: { wave: 'fora', note: 'Janela estilo desktop do host.' },
  VSplitView: { wave: 'fora', note: 'Layout do host.' },
  VResizablePanel: { wave: 'fora', note: 'Layout do host.' },
  VInspectorPanel: { wave: 'fora', note: 'Painel de editor do host.' },

  // ---------------------------------------------------------------- feedback
  VDialog: {
    wave: 'v1', a2ui: 'Modal', basic: 'Modal',
    bind: { prop: 'modelValue', as: 'open', event: 'update:modelValue' },
    slots: { default: 'child', footer: 'footer' },
    actions: { confirm: 'confirmAction', cancel: 'cancelAction' },
    excludeProps: ['open', 'disabled'],
  },
  VDrawer: { wave: 'v1', a2ui: 'Drawer', bind: { prop: 'modelValue', as: 'open', event: 'update:modelValue' }, slots: { default: 'child', footer: 'footer', actions: 'actions' }, actions: { close: 'closeAction' }, excludeProps: ['open', 'disabled'], note: 'Overlay lateral com o mesmo modelo do Modal.' },
  VAlert: { wave: 'v1', a2ui: 'Alert', actions: { dismiss: 'dismissAction' }, excludeProps: ['layout', 'modelValue'] },
  VBanner: { wave: 'v1', a2ui: 'Banner', bind: { prop: 'modelValue', as: 'open', event: 'update:modelValue' }, slots: { default: 'child', action: 'actions' }, actions: { close: 'closeAction' } },
  VBadge: { wave: 'v1', a2ui: 'Badge', slots: { default: 'label:text' }, excludeProps: ['leaving', 'interactive', 'removable', 'selected', 'animate', 'removeLabel'] },
  VProgress: { wave: 'v1', a2ui: 'Progress' },
  VSpinner: { wave: 'v1', a2ui: 'Spinner', excludeProps: ['latticeSize', 'verb', 'resolved', 'paused', 'inheritColor', 'color'] },
  VSkeleton: { wave: 'v1', a2ui: 'Skeleton', excludeProps: ['paused'] },
  VEmptyState: { wave: 'v1', a2ui: 'EmptyState', actions: { action: 'action' } },
  VStatusMark: { wave: 'v1', a2ui: 'StatusMark' },
  VAgentChip: { wave: 'v1', a2ui: 'AgentChip', actions: { retry: 'retryAction' } },
  VThoughtLine: { wave: 'v1', a2ui: 'ThoughtLine' },
  VAccordion: { wave: 'v1', a2ui: 'Accordion', bind: { prop: 'modelValue', as: 'value', event: 'update:modelValue' }, slots: { default: 'children' }, allowedChildren: ['AccordionItem'] },
  VAccordionItem: { wave: 'v1', a2ui: 'AccordionItem', slots: { default: 'child' }, allowedParents: ['Accordion'], note: 'Só é válido como filho de Accordion.' },
  VToast: { wave: 'v1', a2ui: 'Toast', bind: { prop: 'modelValue', as: 'open', event: 'update:modelValue' }, actions: { close: 'closeAction' }, note: 'Aviso efêmero dentro da surface; fecha sozinho após `duration`.' },
  VToastStack: { wave: 'fora', note: 'Container global do host.' },
  VTooltip: { wave: 'v1', a2ui: 'Tooltip', slots: { default: 'child' }, excludeProps: ['warmGroup'], note: 'Envolve um filho (`child`) com `content` textual.' },
  VNotificationItem: { wave: 'v1', a2ui: 'NotificationItem', bind: { prop: 'unread', as: 'unread', event: 'update:unread' }, actions: { click: 'action', dismiss: 'dismissAction', action: 'itemAction' }, excludeProps: ['showMenu', 'menuLabel'] },
  VNotificationCenter: { wave: 'fora', note: 'Feature global do host.' },

  // ---------------------------------------------------------------- data
  VStatCard: { wave: 'v1', a2ui: 'StatCard' },
  VDescriptionList: { wave: 'v1', a2ui: 'DescriptionList' },
  VTimeline: { wave: 'v1', a2ui: 'Timeline' },
  VBarList: { wave: 'v1', a2ui: 'BarList' },
  VBarChart: { wave: 'v1', a2ui: 'BarChart', actions: { 'update:active': 'selectAction' } },
  VFunnelChart: { wave: 'v1', a2ui: 'FunnelChart' },
  VDiffStat: { wave: 'v1', a2ui: 'DiffStat' },
  VDateTile: { wave: 'v1', a2ui: 'DateTile' },
  VFlowPath: { wave: 'v1', a2ui: 'FlowPath' },
  VGroupedTable: { wave: 'fora', note: 'Cada coluna tem slot próprio (template por célula); numa surface o Table com rows cobre o caso.' },
  VKanbanBoard: { wave: 'fora', note: 'Arrastar e soltar com estado otimista é UI de aplicação, não conteúdo declarativo de surface.' },

  // ---------------------------------------------------------------- table
  VTable: {
    wave: 'v1', a2ui: 'Table', basic: 'List (template) — sem equivalente direto',
    actions: { 'row-click': 'rowAction', 'row-action': 'rowMenuAction' },
    excludeProps: ['rowActions', 'sort', 'search', 'showToolbar', 'showActions', 'expandedRow', 'selected', 'selectable', 'multiple'],
    note: 'Somente leitura + row-click; paginação pelo componente Pagination ligado ao mesmo data model.',
  },
  VFilterBar: { wave: 'fora', note: 'Barra de filtros da aplicação; numa surface, SearchField + Select + DateRangePicker compõem o mesmo resultado.' },

  // ---------------------------------------------------------------- images
  VAvatar: { wave: 'v1', a2ui: 'Avatar', excludeProps: ['selectable', 'selected'] },
  VGroupAvatar: { wave: 'v1', a2ui: 'GroupAvatar' },
  VImageGallery: { wave: 'v1', a2ui: 'ImageGallery', bind: { prop: 'modelValue', as: 'selected', event: 'update:modelValue' }, actions: { select: 'selectAction' }, note: 'URLs passam pela política de URL do host (só https por padrão).' },

  // ---------------------------------------------------------------- grid
  VCardGrid: { wave: 'v1', a2ui: 'CardGrid', basic: 'Row/Column (wrap)', slots: { default: 'children' } },
  VAutoLayoutGrid: { wave: 'v1', a2ui: 'AutoLayoutGrid', slots: { default: 'children' }, excludeProps: ['behavior'] },
  VAutoLayoutGridItem: { wave: 'v1', a2ui: 'AutoLayoutGridItem', slots: { default: 'child' }, actions: { click: 'action' }, excludeProps: ['dragging'] },
  VMasonryGrid: { wave: 'v1', a2ui: 'MasonryGrid', slots: { default: 'children' } },
  VMasonryItem: { wave: 'v1', a2ui: 'MasonryItem', slots: { default: 'child' }, actions: { click: 'action' } },
  VDashboardWidgetGrid: { wave: 'fora', note: 'Editor de dashboard com arrastar e redimensionar; numa surface CardGrid + StatCard cobrem o caso.' },
  VDashboardWidget: { wave: 'fora', note: 'Subparte do VDashboardWidgetGrid.' },
  VAppShell: { wave: 'fora', note: 'Shell de app.' },
  VDashboardRow: { wave: 'v1', a2ui: 'DashboardRow', basic: 'Row', slots: { default: 'children', actions: 'actions' }, excludeProps: ['selectable', 'selected', 'dropTarget'], note: 'Fileira de seção: `title`/`subtitle` à esquerda, `children` no meio e `actions` (ids) à direita; `wrap` quebra em telas pequenas.' },
  VDashboardColumn: {
    wave: 'v1',
    a2ui: 'DashboardColumn',
    basic: 'Column',
    bind: { prop: 'collapsed', as: 'collapsed', event: 'update:collapsed' },
    slots: { default: 'children' },
    actions: { menu: 'menuAction' },
    excludeProps: ['width', 'minWidth', 'maxWidth', 'resizable', 'draggable', 'droppable', 'dropTarget', 'dropLabel', 'addLabel', 'selected'],
    note: 'Coluna que empilha widgets (`children`). Redimensionar e arrastar são gestos do host e ficam fora do fio; `collapsed` liga ao data model com `variant: "collapsible"`.',
  },
  VWidgetCell: {
    wave: 'v1',
    a2ui: 'WidgetCell',
    bind: { prop: 'selected', as: 'selected', event: 'update:selected' },
    slots: { default: 'child', actions: 'actions', footer: 'footer' },
    actions: { action: 'action', add: 'addAction', close: 'dismissAction', menu: 'menuAction', footer: 'footerAction' },
    excludeProps: ['draggable', 'footerHref'],
    note: 'Célula de dashboard: KPI (`value`/`delta`), lista (`items`), CTA (`actionLabel` → `action`) ou placeholder (`addAction`). Navegação só por action (`footerAction`), nunca por href.',
  },
  VThumbnailGrid: {
    wave: 'v1',
    a2ui: 'ThumbnailGrid',
    bind: { prop: 'modelValue', as: 'selected', event: 'update:modelValue' },
    actions: { open: 'action', action: 'itemAction' },
    note: '`items[].src` passa pela política de URL do host (só https por padrão); `selected` é a lista de ids ligada ao data model.',
  },
  VCanvasGrid: { wave: 'fora', note: 'Editor visual com pan, zoom e arrastar objetos: é gesto do host, não conteúdo de surface (mesmo critério do VDashboardWidgetGrid).' },
  VSnapGrid: { wave: 'fora', note: 'Canvas de construção com arrastar e redimensionar por ponteiro: gesto do host, não conteúdo de surface.' },

  // ---------------------------------------------------------------- módulos (não são componentes)
  gestures: { wave: 'fora', note: 'Módulo JS (motion).' },
  springs: { wave: 'fora', note: 'Módulo JS (motion).' },
  useAudioRecorder: { wave: 'fora', note: 'Composable.' },
  usePointerDrag: { wave: 'fora', note: 'Composable.' },
  useReducedMotion: { wave: 'fora', note: 'Composable — usado PELO renderer para respeitar prefers-reduced-motion.' },
  useSpringValue: { wave: 'fora', note: 'Composable.' },
  useTheme: { wave: 'fora', note: 'Composable — usado PELO renderer para aplicar o tema da surface.' },
  useWarmTooltipGroup: { wave: 'fora', note: 'Composable.' },
}
delete ENTRIES.VSegmentedControl_

/**
 * Primitivos de layout/texto que o A2UI exige e a ui-nova NÃO tem como componente.
 * Serão componentes finos do pacote a2ui, estilizados só com tokens --v-* (sem CSS literal).
 */
export const ADAPTER_PRIMITIVES = {
  Text: {
    basic: 'Text',
    description: 'Texto tipográfico com tokens --v-font-size-*. Nunca interpreta HTML; Markdown só no subconjunto seguro (negrito, itálico, código, links com allowlist).',
    properties: {
      text: { $ref: '#/$defs/DynamicString' },
      variant: { enum: ['display-1', 'display-2', 'h1', 'h2', 'h3', 'h4', 'h5', 'body-large', 'body', 'body-small', 'caption'], default: 'body' },
      tone: { enum: ['default', 'muted', 'primary', 'success', 'warning', 'danger'], default: 'default' },
      fontWeight: { enum: ['regular', 'medium', 'semibold', 'bold'] },
    },
    required: ['text'],
    tokens: '--v-font-size-*, --v-color-text-*',
  },
  Row: {
    basic: 'Row',
    description: 'Flex horizontal. gap/align usam a escala --v-space-*.',
    properties: {
      children: { $ref: '#/$defs/ChildList' },
      gap: { enum: ['0', '1', '2', '3', '4', '6', '8', '12', '16', '24'], default: '3' },
      justify: { enum: ['start', 'center', 'end', 'spaceBetween', 'spaceAround', 'spaceEvenly', 'stretch'], default: 'start' },
      align: { enum: ['start', 'center', 'end', 'stretch', 'baseline'], default: 'center' },
      wrap: { type: 'boolean', default: false },
    },
    required: ['children'],
    tokens: '--v-space-*',
  },
  Column: {
    basic: 'Column',
    description: 'Flex vertical. gap/align usam a escala --v-space-*.',
    properties: {
      children: { $ref: '#/$defs/ChildList' },
      gap: { enum: ['0', '1', '2', '3', '4', '6', '8', '12', '16', '24'], default: '4' },
      justify: { enum: ['start', 'center', 'end', 'spaceBetween', 'spaceAround', 'spaceEvenly'], default: 'start' },
      align: { enum: ['start', 'center', 'end', 'stretch'], default: 'stretch' },
    },
    required: ['children'],
    tokens: '--v-space-*',
  },
  List: {
    basic: 'List',
    description: 'Lista (vertical/horizontal) — principal alvo de children por template ligado a um array do data model.',
    properties: {
      children: { $ref: '#/$defs/ChildList' },
      direction: { enum: ['vertical', 'horizontal'], default: 'vertical' },
      gap: { enum: ['0', '1', '2', '3', '4', '6', '8'], default: '2' },
      dividers: { type: 'boolean', default: false },
    },
    required: ['children'],
    tokens: '--v-space-*, --v-color-border-*',
  },
  Divider: {
    basic: 'Divider',
    description: 'Separador hairline (role=separator) com --v-color-border-*.',
    properties: { axis: { enum: ['horizontal', 'vertical'], default: 'horizontal' } },
    tokens: '--v-color-border-*',
  },
  Image: {
    basic: 'Image',
    description: 'Imagem com `alt` obrigatório (ou decorative=true). URL validada pela allowlist de origens do host.',
    properties: {
      url: { $ref: '#/$defs/DynamicString' },
      alt: { $ref: '#/$defs/DynamicString' },
      decorative: { type: 'boolean', default: false },
      fit: { enum: ['contain', 'cover', 'fill', 'none', 'scale-down'], default: 'cover' },
      radius: { enum: ['0', '4', '8', '12', '16', '24', 'full'], default: '8' },
      aspectRatio: { enum: ['auto', '1:1', '4:3', '16:9', '3:2'], default: 'auto' },
    },
    required: ['url'],
    tokens: '--v-radius-*',
  },
}
