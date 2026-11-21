<!-- GERADO por scripts/gen-skill-refs.mjs a partir de scripts/catalog.config.mjs + components/*.json — ui-nova 1.0.0. NÃO edite à mão. -->

| # | ui-nova | Categoria | Onda | Nome A2UI | Equivalente no catálogo básico | Observação |
|---:|---|---|---|---|---|---|
| 1 | `VActionList` | acoes | **v1** | `ActionList` | — | Itens viram actions; `href` dos itens é descartado pelo renderer. |
| 2 | `VButton` | acoes | **v1** | `Button` | Button |  |
| 3 | `VDateTile` | dados | **v1** | `DateTile` | — |  |
| 4 | `VDescriptionList` | dados | **v1** | `DescriptionList` | — |  |
| 5 | `VDiffStat` | dados | **v1** | `DiffStat` | — |  |
| 6 | `VTable` | dados | **v1** | `Table` | List (template) — sem equivalente direto | Somente leitura + row-click; paginação pelo componente Pagination ligado ao mesmo data model. |
| 7 | `VTimeline` | dados | **v1** | `Timeline` | — |  |
| 8 | `VAlert` | feedback | **v1** | `Alert` | — |  |
| 9 | `VBanner` | feedback | **v1** | `Banner` | — |  |
| 10 | `VEmptyState` | feedback | **v1** | `EmptyState` | — |  |
| 11 | `VNotificationItem` | feedback | **v1** | `NotificationItem` | — |  |
| 12 | `VProgress` | feedback | **v1** | `Progress` | — |  |
| 13 | `VSkeleton` | feedback | **v1** | `Skeleton` | — |  |
| 14 | `VSpinner` | feedback | **v1** | `Spinner` | — |  |
| 15 | `VStatusMark` | feedback | **v1** | `StatusMark` | — |  |
| 16 | `VToast` | feedback | **v1** | `Toast` | — | Aviso efêmero dentro da surface; fecha sozinho após `duration`. |
| 17 | `VCheckbox` | formularios | **v1** | `Checkbox` | CheckBox |  |
| 18 | `VNumberInput` | formularios | **v1** | `NumberInput` | TextField (variant number) |  |
| 19 | `VOtpInput` | formularios | **v1** | `OtpInput` | — | Input sensível (D11): só renderiza com `allowSensitive: true` no host. |
| 20 | `VPasswordInput` | formularios | **v1** | `PasswordInput` | — | Input sensível (D11): só renderiza com `allowSensitive: true` no host; sem isso vira fallback + error. |
| 21 | `VRadioGroup` | formularios | **v1** | `RadioGroup` | ChoicePicker / MultipleChoice (1 seleção) |  |
| 22 | `VSearchField` | formularios | **v1** | `SearchField` | — | Sugestões vêm do data model; o agente atualiza `suggestions` em resposta a `searchAction`. |
| 23 | `VSlider` | formularios | **v1** | `Slider` | Slider |  |
| 24 | `VSwitch` | formularios | **v1** | `Switch` | CheckBox |  |
| 25 | `VTagInput` | formularios | **v1** | `TagInput` | — | `validateTag` (função) fica fora do fio; use `maxTags`, `allowDuplicates` e `@checks`. |
| 26 | `VTextarea` | formularios | **v1** | `Textarea` | TextField (variant longText) |  |
| 27 | `VTextInput` | formularios | **v1** | `TextInput` | TextField |  |
| 28 | `VBadge` | fundamentos | **v1** | `Badge` | — |  |
| 29 | `VIcon` | fundamentos | **v1** | `Icon` | Icon | Prop `icon` (mesmo nome usado nos demais componentes da ui-nova; no catálogo básico é `name`) — string do registry central de ícones keyline. |
| 30 | `VKbd` | fundamentos | **v1** | `Kbd` | — |  |
| 31 | `VTag` | fundamentos | **v1** | `Tag` | — |  |
| 32 | `VBarChart` | graficos | **v1** | `BarChart` | — |  |
| 33 | `VBarList` | graficos | **v1** | `BarList` | — |  |
| 34 | `VFlowPath` | graficos | **v1** | `FlowPath` | — |  |
| 35 | `VFunnelChart` | graficos | **v1** | `FunnelChart` | — |  |
| 36 | `VStatCard` | graficos | **v1** | `StatCard` | — |  |
| 37 | `VAgentChip` | ia | **v1** | `AgentChip` | — |  |
| 38 | `VThoughtLine` | ia | **v1** | `ThoughtLine` | — |  |
| 39 | `VAutoLayoutGrid` | layout | **v1** | `AutoLayoutGrid` | — |  |
| 40 | `VAutoLayoutGridItem` | layout | **v1** | `AutoLayoutGridItem` | — |  |
| 41 | `VCardGrid` | layout | **v1** | `CardGrid` | Row/Column (wrap) |  |
| 42 | `VDashboardColumn` | layout | **v1** | `DashboardColumn` | Column | Coluna que empilha widgets (`children`). Redimensionar e arrastar são gestos do host e ficam fora do fio; `collapsed` liga ao data model com `variant: "collapsible"`. |
| 43 | `VDashboardRow` | layout | **v1** | `DashboardRow` | Row | Fileira de seção: `title`/`subtitle` à esquerda, `children` no meio e `actions` (ids) à direita; `wrap` quebra em telas pequenas. |
| 44 | `VMasonryGrid` | layout | **v1** | `MasonryGrid` | — |  |
| 45 | `VMasonryItem` | layout | **v1** | `MasonryItem` | — |  |
| 46 | `VThumbnailGrid` | layout | **v1** | `ThumbnailGrid` | — | `items[].src` passa pela política de URL do host (só https por padrão); `selected` é a lista de ids ligada ao data model. |
| 47 | `VWidgetCell` | layout | **v1** | `WidgetCell` | — | Célula de dashboard: KPI (`value`/`delta`), lista (`items`), CTA (`actionLabel` → `action`) ou placeholder (`addAction`). Navegação só por action (`footerAction`), nunca por href. |
| 48 | `VAvatar` | midia | **v1** | `Avatar` | — |  |
| 49 | `VGroupAvatar` | midia | **v1** | `GroupAvatar` | — |  |
| 50 | `VImageGallery` | midia | **v1** | `ImageGallery` | — | URLs passam pela política de URL do host (só https por padrão). |
| 51 | `VBreadcrumb` | navegacao | **v1** | `Breadcrumb` | — | Navegação só por action: o renderer descarta `href`/`to` dos itens. |
| 52 | `VPagination` | navegacao | **v1** | `Pagination` | — |  |
| 53 | `VStepper` | navegacao | **v1** | `Stepper` | — |  |
| 54 | `VTabs` | navegacao | **v1** | `Tabs` | Tabs | `items` é derivado de `tabs[].{value,label,icon}`; o slot default renderiza o `child` da aba ativa. |
| 55 | `VTreeNavigation` | navegacao | **v1** | `TreeNavigation` | — | Árvore completa no fio; `loadChildren` (função) fica fora. |
| 56 | `VDialog` | overlays | **v1** | `Modal` | Modal |  |
| 57 | `VDrawer` | overlays | **v1** | `Drawer` | — | Overlay lateral com o mesmo modelo do Modal. |
| 58 | `VSheet` | overlays | **v1** | `Sheet` | — | Overlay lateral com o mesmo modelo do Modal. |
| 59 | `VTooltip` | overlays | **v1** | `Tooltip` | — | Envolve um filho (`child`) com `content` textual. |
| 60 | `VColorPicker` | selecao | **v1** | `ColorPicker` | — | O valor é o dado escolhido pelo usuário (hex); cores de apresentação continuam só por token (D8). |
| 61 | `VDatePicker` | selecao | **v1** | `DatePicker` | DateTimeInput (enableDate) |  |
| 62 | `VDateRangePicker` | selecao | **v1** | `DateRangePicker` | — | Valor `{start, end}` em ISO 8601 no fio; o renderer converte para Date e de volta. |
| 63 | `VDropdownMenu` | selecao | **v1** | `DropdownMenu` | — | O gatilho é o botão da própria lib (`label`/`icon`); cada item escolhido dispara `selectAction`. |
| 64 | `VSegmentedControl` | selecao | **v1** | `SegmentedControl` | ChoicePicker (chips) |  |
| 65 | `VSelect` | selecao | **v1** | `Select` | ChoicePicker / MultipleChoice (1 seleção) |  |
| 66 | `VTimeRange` | selecao | **v1** | `TimeRange` | — | Dois valores ligados: `start` e `end` (HH:mm). |
| 67 | `VAccordion` | superficies | **v1** | `Accordion` | — |  |
| 68 | `VAccordionItem` | superficies | **v1** | `AccordionItem` | — | Só é válido como filho de Accordion. |
| 69 | `VCard` | superficies | **v1** | `Card` | Card |  |
| 70 | `VPanel` | superficies | **v1** | `Panel` | — |  |
| 71 | `VSection` | superficies | **v1** | `Section` | Column |  |
| 72 | `VSwipeRow` | acoes | **fora** | — | — | Gesto de swipe da UI do host; numa surface as ações viram Buttons. |
| 73 | `VToolbar` | acoes | **fora** | — | — | Ferramentas de editor do host. |
| 74 | `VToolbarButton` | acoes | **fora** | — | — | Subparte do VToolbar. |
| 75 | `VToolbarDivider` | acoes | **fora** | — | — | Subparte do VToolbar. |
| 76 | `VToolbarGroup` | acoes | **fora** | — | — | Subparte do VToolbar. |
| 77 | `VToolbarSpacer` | acoes | **fora** | — | — | Subparte do VToolbar. |
| 78 | `gestures` | composables | **fora** | — | — | Módulo JS (motion). |
| 79 | `springs` | composables | **fora** | — | — | Módulo JS (motion). |
| 80 | `useAudioRecorder` | composables | **fora** | — | — | Composable. |
| 81 | `usePointerDrag` | composables | **fora** | — | — | Composable. |
| 82 | `useReducedMotion` | composables | **fora** | — | — | Composable — usado PELO renderer para respeitar prefers-reduced-motion. |
| 83 | `useSpringValue` | composables | **fora** | — | — | Composable. |
| 84 | `useTheme` | composables | **fora** | — | — | Composable — usado PELO renderer para aplicar o tema da surface. |
| 85 | `useWarmTooltipGroup` | composables | **fora** | — | — | Composable. |
| 86 | `VFilterBar` | dados | **fora** | — | — | Barra de filtros da aplicação; numa surface, SearchField + Select + DateRangePicker compõem o mesmo resultado. |
| 87 | `VGroupedTable` | dados | **fora** | — | — | Cada coluna tem slot próprio (template por célula); numa surface o Table com rows cobre o caso. |
| 88 | `VKanbanBoard` | dados | **fora** | — | — | Arrastar e soltar com estado otimista é UI de aplicação, não conteúdo declarativo de surface. |
| 89 | `VNotificationCenter` | feedback | **fora** | — | — | Feature global do host. |
| 90 | `VToastStack` | feedback | **fora** | — | — | Container global do host. |
| 91 | `VFileUpload` | formularios | **fora** | — | — | Arquivo (File) não é JSON: o upload é do host, que entrega ao agente só a referência (URL/id) por action. |
| 92 | `VAudioRecorder` | ia | **fora** | — | — | Exige microfone e fluxo de mídia; não é UI declarativa. |
| 93 | `VPromptBar` | ia | **fora** | — | — | É o input do chat do host, não conteúdo de surface. |
| 94 | `VAppShell` | layout | **fora** | — | — | Shell de app. |
| 95 | `VCanvasGrid` | layout | **fora** | — | — | Editor visual com pan, zoom e arrastar objetos: é gesto do host, não conteúdo de surface (mesmo critério do VDashboardWidgetGrid). |
| 96 | `VDashboardWidget` | layout | **fora** | — | — | Subparte do VDashboardWidgetGrid. |
| 97 | `VDashboardWidgetGrid` | layout | **fora** | — | — | Editor de dashboard com arrastar e redimensionar; numa surface CardGrid + StatCard cobrem o caso. |
| 98 | `VResizablePanel` | layout | **fora** | — | — | Layout do host. |
| 99 | `VSnapGrid` | layout | **fora** | — | — | Canvas de construção com arrastar e redimensionar por ponteiro: gesto do host, não conteúdo de surface. |
| 100 | `VSplitView` | layout | **fora** | — | — | Layout do host. |
| 101 | `VBottomUtilityBar` | navegacao | **fora** | — | — | Shell de app (fixed/safe-area). |
| 102 | `VCommandItem` | navegacao | **fora** | — | — | Subparte do VCommandPalette. |
| 103 | `VCommandPalette` | navegacao | **fora** | — | — | Feature global do host (Cmd+K). |
| 104 | `VNavItem` | navegacao | **fora** | — | — | Subparte de navegação do shell. |
| 105 | `VSidebar` | navegacao | **fora** | — | — | Shell de app. |
| 106 | `VTopBar` | navegacao | **fora** | — | — | Shell de app. |
| 107 | `VContextMenu` | overlays | **fora** | — | — | Abre nas coordenadas do clique direito sobre a UI do host; numa surface o DropdownMenu cobre o caso. |
| 108 | `VPopover` | overlays | **fora** | — | — | Ancorado a um gatilho arbitrário; Tooltip e DropdownMenu cobrem os casos de surface. |
| 109 | `VMenuBar` | selecao | **fora** | — | — | Shell de app. |
| 110 | `VInspectorPanel` | superficies | **fora** | — | — | Painel de editor do host. |
| 111 | `VWindow` | superficies | **fora** | — | — | Janela estilo desktop do host. |
