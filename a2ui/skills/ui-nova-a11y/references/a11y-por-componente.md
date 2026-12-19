<!-- GERADO por scripts/gen-skill-refs.mjs a partir de components/*.json → docs.accessibility (DESIGN-SPEC.md / .mdx) — ui-nova 1.1.1. NÃO edite à mão. -->

# Acessibilidade por componente

O que cada componente JÁ garante (não reimplemente) e as props de a11y que você precisa preencher.

## VAccordion
- Cada trigger é um `<button>` nativo com `aria-expanded`, `aria-controls` e anel de foco em `:focus-visible`; o grupo tem `role="group"` e aceita `ariaLabel`. - Cada painel tem `role="region"` e `aria-labelledby`; fechado, recebe `aria-hidden` e `inert`. - `Enter` e `Space` usam a ativação nativa do botão; setas, `Home` e `End` movem o foco entre os triggers do grupo. - Item desabilitado usa `aria-disabled="true"`: continua focável, mas o clique não abre nem fecha.
- props de a11y: `ariaLabel`

## VAccordionItem
- props de a11y: `ariaLabel`

## VActionList
- props de a11y: `ariaLabel`

## VAgentChip
`role="status"` com `aria-live="polite"` fixo, e `aria-busy` durante pending. Retry com `aria-label` configurável (`retryLabel`).
- props de a11y: `ariaLabel`, `retryLabel`

## VAlert
The root uses semantic `role="alert"` and `aria-atomic="true"`. The close control is a native button with an accessible label and supports Tab, Enter, and Space through native button behavior. Disabled and loading states expose `aria-disabled`/`aria-busy`, and the component uses icon plus text rather than color alone.
- props de a11y: `ariaLabel`, `dismissLabel`

## VAppShell
Checklist literal ("Accessibility — Built with accessibility in mind"): - ARIA landmarks (banner, navigation, main). - Keyboard navigation (Tab, Enter, Space). - Screen reader friendly. - Focus management. - High contrast support. - Responsive and touch friendly.

## VAudioRecorder
- props de a11y: `ariaLabel`

## VAutoLayoutGrid
1. **Keyboard navigation (Tab, Arrow keys)** — navegação sequencial e por setas (roving tabindex) entre itens. 2. **Semantic list/grid structure** — usar `<ul>`/`<li>` ou `role="grid"` + `role="gridcell"` conforme interactividade. 3. **Proper focus indicators** — anel de foco visível via `:focus-visible`, nunca removido sem substituto. 4. **ARIA roles and labels** — `aria-label` da grelha e `aria-selected` nos itens seleccionáveis. 5. **Supports reduced motion preference** — `prefers-reduced-motion: reduce` desliga reflow e elevações. 6. **Sufficient color contrast** — texto/meta dos cartões dentro do mínimo WCAG AA. 7. **Works with screen readers** — ordem de leitura = ordem visual/DOM; anunciar mudanças de layout quando relevantes.
- props de a11y: `ariaLabel`

## VAvatar
Tabela Accessibility ("Inclusive by design", 8 linhas): - Alternative text — "Use descriptive alt text" (`alt="Jane Doe"`). - Initials fallback — "Show initials when no image" (nunca caixa vazia). - Status indicator — "Not the only means of conveying status" (dot + texto). - Keyboard support — "Focusable and selectable". - Screen reader — "Meaningful labels (e.g. 'Jane Doe, online')" (`aria-label`, `role="img"`/botão conforme o caso). - Color contrast — "Meets WCAG 2.1 AA (≥ 4.5:1)" (iniciais/ícone sobre fundo). - Non-color cues — "Use icons / text in addition to color". - Reduced motion — "Respects user preference". - Foco sempre visível via `:focus-visible`; avatar puramente decorativo = `aria-hidden="true"` + `alt=""`.
- props de a11y: `alt`, `decorative`, `ariaLabel`

## VBadge
O estado não depende apenas de cor: o label permanece textual, count/dot usam conteúdo semântico, e os estados interativos usam `button`, `aria-pressed`, `aria-disabled`, `aria-busy` e foco visível. Use `ariaLabel` para labels que não estejam completos no slot.
- props de a11y: `ariaLabel`, `removeLabel`

## VBanner
- Mensagem anunciada por role semântico e `aria-live` apropriado. - Ícone padrão é decorativo; o texto permanece sempre disponível para leitores de ecrã. - Ações e dismiss usam elementos nativos, com Enter/Space e foco visível. - `Escape` fecha banners dispensáveis, sem capturar o foco. - O dismiss tem área mínima `--v-button-min-target` e move o foco para o próximo elemento focável quando possível.
- props de a11y: `ariaLabel`, `dismissLabel`

## VBarChart
- props de a11y: `thresholdLabel`, `ariaLabel`

## VBarList
- props de a11y: `ariaLabel`

## VBottomUtilityBar
- A raiz é um `<footer>` com `role="contentinfo"` e `aria-label` (padrão "Utility bar", trocável pela prop `ariaLabel`). - `disabled` põe `aria-disabled="true"` e desliga os eventos de ponteiro; `loading` põe `aria-busy="true"`. - O spinner de carregamento é decorativo (`aria-hidden`); a barra não trata teclado, o foco fica com os controles colocados nos slots.
- props de a11y: `ariaLabel`

## VBreadcrumb
- `<nav aria-label="Breadcrumb">` com lista ordenada interna - Foco visível em links e overflow - Teclado: Tab entre links, Enter ativa, Escape fecha overflow - Página atual com `aria-current="page"`
- props de a11y: `ariaLabel`

## VButton
Semântica nativa `<button>`, foco visível com contorno de 2px em `--v-color-focus`, afastado 2px do botão, `aria-label` obrigatório em icon buttons, target mínimo 44×44px, teclado Enter/Space conforme padrão nativo.
- props de a11y: `ariaLabel`

## VCanvasGrid
Checklist literal ("Accessibility — Built with accessibility in mind"): - Keyboard panning (arrow keys). - Keyboard zoom (Ctrl + / Ctrl −). - Screen reader friendly labels. - Sufficient color contrast. - Supports reduced motion. - Clear focus indicators. - ARIA labels for controls. - Works in both light and dark mode.
- props de a11y: `ariaLabel`

## VCard
`<article>` para conteúdo autónomo; cartão interativo com `role="button"`, `tabindex="0"` e teclado Enter/Space (só quando o foco está no próprio cartão; teclas vindas de um botão ou link interno ficam com ele), foco visível 2px, `aria-selected`/`aria-busy`, `aria-label` a partir de `ariaLabel` ou `title`, imagem com `alt`, seleção nunca só por cor (check ✓).
- props de a11y: `ariaLabel`

## VCardGrid
Checklist literal ("Accessibility — Built with accessibility in mind"): - ARIA roles and labels support. - Keyboard navigation (Tab, Enter, Space). - Visible focus states. - Sufficient color contrast. - Works with screen readers. - Meaningful alternative text for media. - Support for dynamic content updates.
- props de a11y: `ariaLabel`

## VCheckbox
Label associado via `<label>`, `aria-checked="mixed"` no indeterminate, Space para alternar, foco visível, área mínima 44×44px, `aria-invalid` no erro.
- props de a11y: `linkLabel`

## VColorPicker
1. **Full keyboard navigation (Tab, Arrow keys)** — todo o fluxo operável por teclado; setas movem handles, Enter confirma, Esc fecha. 2. **Proper labels for color channels (HEX, RGB)** — cada canal/campo com `<label>` associado e nome acessível. 3. **Announces selected color to screen readers** — valor HEX/RGB anunciado via `aria-live` a cada mudança. 4. **Maintains sufficient contrast in UI contexts** — `✓`/texto sobre swatches garante contraste mínimo (anel/overlay quando a cor é clara). 5. **Supports high contrast mode** — bordas/indicadores visíveis em forced-colors. 6. **Clear focus indicators** — anel de foco accent em trigger, sliders e swatches via `:focus-visible`. 7. **ARIA compliant and semantic structure** — papéis `dialog`/`slider`/`listbox`/`option` com `aria-valuenow/min/max/text` conforme APG.

## VCommandItem
- A raiz é um `<button type="button">` com `role="option"`, `aria-selected` e, conforme o estado, `aria-disabled` e `aria-busy`; o `aria-label` vem de `ariaLabel` ou do `label`. - Só o item selecionado entra na ordem de tabulação (`tabindex="0"`); os outros ficam com `tabindex="-1"`. - Enter e Espaço emitem `click` e `select`; item desabilitado ou carregando não emite. - Ícone e spinner são decorativos (`aria-hidden`).
- props de a11y: `ariaLabel`

## VCommandPalette
`role="dialog"` com `aria-modal`, `aria-expanded`, input `role="combobox"` com `aria-activedescendant`, grupos com `role="group"`, live region para contagem/empty, Arrow keys + Enter + Escape.
- props de a11y: `shortcutLabel`, `searchLabel`, `ariaLabel`

## VContextMenu
- O menu abre no evento `contextmenu` da área do slot; o painel tem `role="menu"` e `aria-label` (prop `ariaLabel`), os itens `role="menuitem"` e o divisor `role="separator"`. Item com submenu recebe `aria-haspopup="menu"` e `aria-expanded`. - Ao abrir, o foco vai para o primeiro item habilitado; ao escolher um item ou fechar com Esc, o foco volta para o elemento de origem. - Teclado nos itens: setas para cima e para baixo, Home, End, seta para a direita abre o submenu, seta para a esquerda volta ao item pai, Enter e Espaço ativam, e digitar letras foca o item que começa com o texto digitado. - A área recebe `aria-disabled` com `disabled` e `aria-busy` com `loading`; item desabilitado recebe `aria-disabled` e `tabindex="-1"`.
- props de a11y: `ariaLabel`

## VDashboardColumn
1. **Keyboard navigation (Tab, Arrow keys)** — foco sequencial e por setas entre coluna e widgets. 2. **Resizable via keyboard (Arrow keys)** — handle de resize operável por setas com foco visível. 3. **Proper ARIA labels and roles** — `role="region"`/`aria-label` da coluna, `aria-grabbed`/`aria-dropeffect` ou padrão DnD equivalente. 4. **Drop zone announced to screen readers** — zona de largada anunciada via `aria-live`. 5. **Focus visible on interactive elements** — anel de foco em header, handles, botão de collapse e `+`. 6. **Works with screen readers (NVDA, VoiceOver)** — compatível com leitores citados. 7. **Maintains logical tab order** — ordem de tab = ordem visual (header → widgets → handles). 8. **Sufficient color contrast for indicators** — indicadores de drop/resize/selecção com contraste suficiente.
- props de a11y: `dropLabel`, `addLabel`, `ariaLabel`

## VDashboardRow
1. **Supports keyboard navigation** — filhos focáveis alcançáveis por Tab. 2. **Maintains logical tab order** — ordem de tab = ordem visual da fileira. 3. **Visible focus indicator** — anel de foco visível via `:focus-visible`. 4. **Works with screen readers** — ordem de leitura = ordem DOM/visual. 5. **Uses semantic container (div/section)** — `<div>` ou `<section>` com heading quando a fileira for secção. 6. **Sufficient color contrast for interactive states** — estados Hover/Selected/Drag target com contraste suficiente. 7. **Responsive and readable at 200% zoom** — legível e utilizável com zoom de 200% (wrap evita corte horizontal).
- props de a11y: `ariaLabel`

## VDashboardWidgetGrid
1. **Keyboard navigation (Tab, Arrow keys)** — (ambas as páginas) navegação sequencial e por setas entre widgets. 2. **ARIA roles for grid and widgets / ARIA roles and labels** — `role="grid"`, `role="gridcell"`/`article`, `aria-label` do widget. 3. **Focusable drag and resize handles** — pegas focáveis e operáveis por teclado. 4. **Resizable via keyboard (Shift + Arrow)** — (página 2) redimensionar com Shift + setas. 5. **Screen reader announcements / Screen reader friendly** — mudanças de layout anunciadas via `aria-live`. 6. **Visible focus states** — anel de foco sempre visível. 7. **Sufficient color contrast** — texto e indicadores com contraste suficiente. 8. **Works with assistive technologies** — compatível com tecnologias de apoio. 9. **Respects / Supports reduced motion preference** — `prefers-reduced-motion: reduce` desliga animações.
- props de a11y: `addLabel`, `ariaLabel`

## VDatePicker
Lista "Accessibility — Built with accessibility in mind" (8 itens): - ARIA label and role support. - Keyboard navigation (Tab, Arrow keys, Enter, Esc). - Visible focus indicator. - Screen reader friendly (announces selected date). - Proper color contrast. - Disabled dates are announced. - Supports both single and range selection. - Follows WAI-ARIA date picker best practices. - Implica `role="dialog"`/`grid` no calendário, dias desabilitados com `aria-disabled`, foco visível no input e nos dias.

## VDateRangePicker
1. **Keyboard range selection (Tab, Arrow keys, Enter)** — fluxo completo por teclado: abrir, navegar dias, confirmar. 2. **Announces selected date range to screen readers** — start/end anunciados via `aria-live` a cada mudança e no Apply. 3. **Logical focus order (input → calendar → actions)** — foco segue campo → calendário → presets → Cancel → Apply. 4. **Clear and descriptive labels** — `label` + placeholder `Select date range`; ícone decorativo com `aria-hidden`. 5. **Disabled dates are properly announced** — dias indisponíveis com `aria-disabled="true"` e anúncio "indisponível". 6. **Meets WCAG 2.1 AA contrast requirements** — texto, dias selecionados (`--v-color-on-primary` sobre `--v-color-primary`, `#27272a`) e labels dentro do mínimo AA.

## VDescriptionList
- props de a11y: `ariaLabel`

## VDialog
- Usa `role="dialog"` (`alertdialog` na confirmação destrutiva) e `aria-modal="true"`. - Liga título e descrição ao container com `aria-labelledby` e `aria-describedby`. - Move o foco para o primeiro controle ao abrir, prende Tab/Shift+Tab e devolve o foco ao trigger ao fechar. - Escape e backdrop respeitam `dismissible` e `persistent`; o botão de fechar tem label configurável. - O conteúdo de ação deve manter contraste AA e usar controles nativos ou `VButton`.
- props de a11y: `ariaLabel`, `ariaDescribedby`, `closeLabel`

## VDrawer
- O painel é uma `<section>` com `role="dialog"` e `aria-modal="true"`, nomeada pelo título (`aria-labelledby`) ou por `ariaLabel`. - Ao abrir, o foco vai para o primeiro elemento focável do painel; `Tab` e `Shift+Tab` ficam presos nele; ao fechar, o foco volta para o elemento que estava focado antes. - `Escape` e clique no backdrop fecham quando `dismissible` está ligado; o botão de fechar recebe `aria-label` de `closeLabel`. - `disabled` e `loading` expõem `aria-disabled` e `aria-busy` no painel.
- props de a11y: `ariaLabel`, `ariaDescribedby`, `closeLabel`

## VDropdownMenu
- Gatilho é um `<button>` com `aria-haspopup="menu"`, `aria-expanded`, `aria-label` e, conforme o estado, `aria-disabled` e `aria-busy`; o painel tem `role="menu"`, os itens `role="menuitem"` e o divisor `role="separator"`. - No gatilho, Enter, Espaço e seta para baixo abrem o menu e focam o primeiro item; Esc fecha e devolve o foco ao gatilho. - Nos itens, setas para cima e para baixo circulam, Home e End vão às pontas, seta para a direita abre o submenu, seta para a esquerda volta ao item pai, Enter e Espaço ativam e Tab fecha. - Item desabilitado recebe `aria-disabled` e `tabindex="-1"`; clique fora fecha o menu.
- props de a11y: `ariaLabel`

## VEmptyState
- A raiz tem `role="region"` e aceita `ariaLabel`; `loading` expõe `aria-busy` e `disabled` expõe `aria-disabled`. - O título é um heading (`h2` por padrão; `headingLevel` aceita 2, 3 ou 4) e a descrição é um `<p>`. - A ilustração tem `aria-hidden="true"`: a informação está no título e na descrição. - A ação padrão é um `VButton` nativo, desabilitado em `disabled` e `loading`.
- props de a11y: `ariaLabel`, `headingLevel`

## VFileUpload
Lista "Accessibility — Built with accessibility in mind" (6 itens): - ARIA compliant (`aria-labels`, `aria-describedby`). - Keyboard navigation (Tab, Enter, Space). - Screen reader friendly. - Clear error messages. - Focus visible. - Supports multiple files and status announcements. - Erros com ícone + texto explícito ("File type not supported"), nunca só cor; foco visível na dropzone/botão.
- props de a11y: `buttonLabel`

## VFilterBar
- Labels claros e descritivos; ordem lógica de Tab; indicadores de foco visíveis; anúncios de filtros ativos/mudanças ao screen reader; cor não é o único indicador (chips + texto; dot + label); atalhos de teclado (Esc p/ limpar; ⌘K p/ buscar); roles/atributos ARIA adequados; alto contraste e estados acessíveis; (Visual) funciona em light e dark mode.

## VFlowPath
- props de a11y: `ariaLabel`

## VFunnelChart
- props de a11y: `shareLabel`, `ariaLabel`

## VGroupedTable
- props de a11y: `ariaLabel`

## VImageGallery
1. **ARIA compliant (role="list" and role="listitem")** — contentor com `role="list"`, cada miniatura com `role="listitem"` (ou `option` quando selecionável com `aria-selected`). 2. **Keyboard navigation (Tab, Arrow keys)** — Tab alcança miniaturas e controlos da lightbox; setas navegam na grelha e entre imagens. 3. **Screen reader friendly (alt text support)** — cada imagem exige `alt` descritivo; lightbox anuncia "Image n of total" via `aria-live`/label. 4. **Focus visible** — anel de foco azul sempre visível via `:focus-visible`, nunca removido sem substituto. 5. **Supports selection with ARIA states** — seleção exposta com `aria-selected`/`aria-pressed`/`aria-checked`; indicar `aria-multiselectable` quando múltipla. 6. **High contrast and reduced motion support** — overlay/indicador com contraste suficiente em alto contraste; `prefers-reduced-motion` desativa zoom/fade. Alvos de toque mínimos 44×44px para fechar/setas/filmstrip; Escape fecha sempre a lightbox.

## VInspectorPanel
- `role="complementary"` com `aria-label` ou `aria-labelledby`. - Navegação por teclado: Tab/Shift+Tab, setas nas tabs, Enter/Space nas secções. - `Esc` fecha o painel e devolve o foco ao elemento que o abriu. - Estados expostos via `aria-selected`, `aria-expanded`, `aria-busy`, `aria-disabled`. - Foco visível em todos os controlos interativos.
- props de a11y: `ariaLabel`

## VKanbanBoard
- props de a11y: `addLabel`, `ariaLabel`

## VMasonryGrid
Checklist do pôster (7 itens): - Suporta navegação por teclado (Tab, Arrow keys). - Alt text significativo para imagens (`:alt="item.title"`). - Funciona com leitores de tela. - Mantém ordem lógica do documento (DOM = ordem de leitura, não ordem visual). - Indicadores de foco nos itens interativos. - ARIA roles e labels. - Responsivo e independente de conteúdo. - Implicação: tiles focáveis com `tabindex`/role adequada, `aria-label` descritivo, foco nunca removido via CSS, respeitar `prefers-reduced-motion`.
- props de a11y: `ariaLabel`

## VMenuBar
- A raiz tem `role="menubar"` e `aria-label` (padrão "Menu bar"), mais `aria-disabled` e `aria-busy` conforme o estado. Cada rótulo é um `<button>` com `aria-haspopup="menu"` e `aria-expanded`; o painel tem `role="menu"`, os itens `role="menuitem"` e o divisor `role="separator"`. - Na barra, setas para a esquerda e para a direita, Home e End movem o foco entre os rótulos; Enter, Espaço e seta para baixo abrem o menu e focam o primeiro item; Esc fecha e devolve o foco ao rótulo. - No painel, setas para cima e para baixo circulam, Home e End vão às pontas, seta para a direita abre o submenu, seta para a esquerda volta ao item pai, Enter e Espaço ativam e Tab fecha.
- props de a11y: `ariaLabel`

## VNavItem
- Renderiza `<a>` quando há `href` e `<button type="button">` nos outros casos; o item ativo recebe `aria-current="page"`. - Com `expandable`, expõe `aria-expanded` e `aria-controls` (prop `ariaControls`). `disabled` e `loading` viram `aria-disabled` e `aria-busy` e tiram o item da tabulação (`tabindex="-1"`). - Recolhido (`collapsed`), o `label` vira `aria-label`; com o rótulo visível, o nome acessível vem do conteúdo (rótulo, contador e tag). - Enter e Espaço ativam o item quando ele é botão (emitem `click` e `select`); como link, vale o comportamento nativo.
- props de a11y: `ariaControls`, `ariaLabel`

## VNotificationCenter
- O sino é um `VButton` com `aria-haspopup="dialog"`, `aria-expanded`, `aria-controls` e `aria-label` (`triggerLabel`). - O painel tem `role="region"` (`dialog` na variante `drawer`) com `aria-label`; a lista usa `role="list"`. - Uma região `role="status"` com `aria-live="polite"` anuncia a contagem de não lidas. - `Escape` e clique fora fecham o painel, e o foco volta para o elemento que estava focado ao abrir.
- props de a11y: `ariaLabel`, `triggerLabel`, `markAllLabel`, `viewAllLabel`, `emptyLabel`, `closeLabel`, `expressiveLabel`

## VNotificationItem
1. **ARIA role="listitem"** — cada item com `role="listitem"`. 2. **Works within role="list"** — lista contentora com `role="list"` (ou `<ul>/<li>` nativos). 3. **Keyboard navigable actions** — ações inline e `…` atingíveis e operáveis por teclado. 4. **Visible focus indicators** — foco visível no item e nas ações (estado Focused action). 5. **Sufficient color contrast** — título, preview e timestamp dentro do mínimo WCAG AA; estado lido/não-lido não depende só da cor (ponto + peso). 6. **Meaningful alt text for avatars** — `alt="Sarah Chen"` nas fotos; ícones decorativos com `aria-hidden`. 7. **Supports screen readers** — título + tempo anunciados; mudança lido/não-lido via `aria-live` subtil ou região viva da lista. 8. **Follows WCAG 2.2 AA** — conforme WCAG 2.2 AA.
- props de a11y: `ariaLabel`, `dismissLabel`, `menuLabel`

## VNumberInput
`role="spinbutton"`, ArrowUp/ArrowDown, `aria-valuemin/max/now`, stepper focável, erro com `role="alert"`.

## VOtpInput
Input lógico único com `inputmode="numeric"` e `autocomplete="one-time-code"`, slots `aria-hidden`, erro com `role="alert"`.
- props de a11y: `resendLabel`, `ariaLabel`

## VPagination
- `<nav aria-label="Pagination">` como root - `aria-current="page"` na página ativa - `aria-label` em prev/next e em cada página - Ellipsis com `aria-hidden="true"` - Botões desabilitados com atributo `disabled` nativo - Teclado: Tab entre controles, ArrowLeft/ArrowRight em prev/next, Enter na página focada
- props de a11y: `prevLabel`, `nextLabel`, `pageSizeLabel`, `ariaLabel`

## VPanel
- Raiz `<section>` com `aria-labelledby` apontando para o título (`h2` ou `h3`, conforme `headingLevel`); sem a prop `title`, o nome vem de `ariaLabel`. - Com `interactive`, a raiz recebe `role="button"` e `tabindex="0"`; Enter e Espaço emitem `click` só quando o foco está no próprio painel (teclas de um botão ou link interno ficam com ele). - Ícone do cabeçalho com `aria-hidden="true"`; anel de foco de 2px em `:focus-visible`.
- props de a11y: `headingLevel`, `ariaLabel`

## VPasswordInput
Toggle com `aria-label`/`aria-pressed`, `type="password"` nativo, teclado completo, erro anunciado, feedback não só por cor.
- props de a11y: `revealLabel`, `maskLabel`

## VPopover
`role="dialog"` no painel; trigger com `aria-haspopup="dialog"` e `aria-expanded`; suporte a `aria-labelledby`/`aria-describedby`; Esc fecha; com `trigger="click"` o foco entra no painel ao abrir e retorna ao trigger ao fechar; click fora fecha.
- props de a11y: `ariaLabel`, `ariaLabelledby`, `ariaDescribedby`

## VProgress
- A trilha (linear) ou o `<svg>` (circular) tem `role="progressbar"`, com `aria-valuemin`, `aria-valuemax` e `aria-valuenow` quando há valor. - O indeterminado omite os valores e marca `aria-busy="true"`. - O nome acessível vem de `ariaLabel`, do texto de `label` ou de um padrão por estado; `ariaValuetext` descreve o valor em palavras (ex.: "5 de 7"). - Os ícones de sucesso e de erro são decorativos (`aria-hidden`).
- props de a11y: `ariaLabel`, `ariaValuetext`

## VPromptBar
Textarea com `aria-label`, botões com labels dedicados, `aria-pressed` no mic, `aria-busy` quando ocupado.
- props de a11y: `sendLabel`, `stopLabel`, `attachLabel`, `ariaLabel`, `dictationLabel`

## VRadioGroup
`fieldset` + `legend`, inputs nativos `type="radio"`, Tab e arrow keys, foco visível, área mínima 44×44px, `aria-invalid` no erro.

## VResizablePanel
Handle `role="separator"` with `tabindex="0"`, `aria-orientation`, `aria-valuemin/max/now` + `aria-valuetext`; polite `aria-live` region (`v-resizable-panel-live`); collapse trigger with `aria-expanded`; keyboard arrows/Home/End/Enter; `:focus-visible` ring; reduced motion honored.
- props de a11y: `ariaLabel`

## VSearchField
Nome acessível, `role="combobox"` + `listbox`, `aria-activedescendant`, clear com `aria-label`, foco visível.
- props de a11y: `clearLabel`, `ariaLabel`

## VSection
- Landmark `<section>` nativo - `aria-labelledby` apontando para o heading quando há título - Ações internas focáveis por teclado - Anel de foco de 2px em `:focus-visible` na seção (quando ela é focável) e nos filhos diretos do slot de ações - Contraste WCAG AA para título e descrição
- props de a11y: `headingLevel`, `ariaLabel`

## VSegmentedControl
- Container: `role="radiogroup"` - Segmentos: `role="radio"` com `aria-checked` - Navegação por setas ←/→, Home/End - `aria-label` no grupo (obrigatório em icon-only) - Foco visível em cada segmento
- props de a11y: `ariaLabel`

## VSelect
Combobox/listbox com `aria-expanded`, `aria-controls`, `aria-selected`, `aria-invalid` e `aria-describedby` para erros. Teclado: Tab, ↑/↓, Enter, Esc. Label via `for`/`id` ou `aria-label`.

## VSheet
Segue o padrão dialog WAI-ARIA: `role="dialog"` + `aria-modal="true"`, título como heading (`h2`) ligado via `aria-labelledby` (+ `aria-describedby` via `description`; `ariaLabel`/`ariaDescribedby` como override), focus-trap dialog padrão (Tab/Shift+Tab circulam presos, foco inicial no primeiro focável), Escape + backdrop dispensável fecham (`dismissible`), retorno de foco ao fechar, backdrop acessível com fechamento por clique.
- props de a11y: `closeLabel`, `ariaLabel`, `ariaDescribedby`

## VSidebar
`aside` semântico, `aria-current="page"` no item ativo, `aria-expanded` em seções, navegação por Tab/Enter/Space; ↑/↓ percorrem os itens visíveis, → abre/entra, ← fecha/volta ao pai, Home/End; `aria-controls` aponta para o submenu; foco visível.
- props de a11y: `actionLabel`, `ariaLabel`

## VSkeleton
- A raiz tem `role="status"` e `aria-busy="true"` enquanto `animated` está ligado e o componente não está desabilitado; aceita `ariaLabel`. - As formas têm `aria-hidden="true"`: o skeleton não carrega texto nem dado real. - `disabled` expõe `aria-disabled="true"`.
- props de a11y: `ariaLabel`

## VSlider
`role="slider"`, `aria-valuenow`/`aria-valuetext`, `aria-orientation`, suporte a Arrow/Home/End/PageUp/PageDown, área de acerto mínima 44×44px.
- props de a11y: `ariaLabel`

## VSnapGrid
1. **Keyboard accessible (arrow key nudge)** — mover objectos com setas; canvas focável. 2. **Visible focus indicators** — foco visível em objectos, handles e controlos do painel Grid. 3. **ARIA labels for canvas region** — `role="application"`/`region` + `aria-label` do canvas e das réguas. 4. **Screen reader friendly descriptions** — descrições textuais da posição ("x: 400 y: 120") e do snapping. 5. **Sufficient color contrast for grid and guides** — grelha `#E5E7EB`/guias `#06B6D4`/selecção `#3B82F6` com contraste suficiente. 6. **Does not rely on color alone** — snapping/selecção também com forma (tracejado, handles, mira), não só cor. 7. **Works with zoom up to 200%** — utilizável com zoom até 200%. 8. (Implícito do painel) Controlos nativos: `toggle`, `select` (Size/Style) e `checkbox` (rulers/guides/snapping) com labels.
- props de a11y: `ariaLabel`

## VSpinner
- A raiz tem `role="status"` e `aria-live="polite"`, com `aria-busy` enquanto `loading` e `aria-disabled` com `disabled`. - Sempre há nome acessível: `ariaLabel`, o `label` visível ou, com `label=""`, o texto "Loading" visualmente oculto. - Com `decorative`, a raiz recebe `aria-hidden="true"` e perde o `role`; use quando o contexto já anuncia o carregamento. - O indicador (anel, pontos ou grade) tem `aria-hidden="true"`.
- props de a11y: `decorative`, `ariaLabel`

## VSplitView
Divisores `role="separator"` focaveis com `aria-orientation`, `aria-valuemin/max/now` e label "Redimensionar paineis N e N+1"; teclado: vertical Left/Right e horizontal Up/Down ajustam 24px, Home/End vao a min/max, Enter/Space recolhe; `aria-expanded="false"` quando colapsado; `persist-key="ide-layout"` salva/restaura sizes via localStorage; panes `role="group"` com label "Pane N de M"; ordem logica de tab entre panes; contraste para divisores/handles; `aria-disabled` quando fixo/desabilitado. Segue WAI-ARIA (separator).
- props de a11y: `ariaLabel`

## VStatCard
- props de a11y: `loadingLabel`

## VStepper
- A raiz é um `<nav>` com `aria-label` (padrão "Progress") e, conforme o estado, `aria-disabled` e `aria-busy`; as etapas ficam numa lista ordenada (`<ol>`) e a etapa atual recebe `aria-current="step"`. - Cada marcador é um botão com `aria-label` no formato "rótulo, step N of T"; só o marcador da etapa atual entra na tabulação (`tabindex="0"`). - Setas para a direita ou para baixo e para a esquerda ou para cima levam o foco à próxima ou à anterior etapa habilitada; Enter e Espaço selecionam a etapa (emitem `update:modelValue` e `step-click`). - Os conectores são decorativos (`aria-hidden`).
- props de a11y: `ariaLabel`

## VSwitch
`role="switch"`, Space/Enter para alternar, label visível, foco com anel de 2px, opacidade no disabled, área mínima de toque 44×44px.
- props de a11y: `ariaLabel`

## VTable
- Navegação por teclado (Tab, Shift+Tab, arrows); semântica de tabela (`table/thead/tbody/th/td`); elementos focáveis (headers, rows, checkboxes, actions); colunas ordenáveis anunciam `aria-sort`; seleção com `aria-selected`; contraste WCAG 2.1 AA (4.5:1); loading & empty states anunciados; todas as ações via teclado/tecnologia assistiva.

## VTabs
- A lista tem `role="tablist"` e `aria-label` (prop `ariaLabel`); cada aba é um `<button role="tab">` com `aria-selected`, `aria-disabled` e, quando há painel, `aria-controls`. O painel tem `role="tabpanel"`, `aria-labelledby` e `tabindex="0"`. - Só a aba selecionada entra na tabulação (`tabindex="0"`); setas para a esquerda e para a direita, Home e End movem o foco e já selecionam a aba, pulando as desabilitadas. - As abas que não cabem ficam num menu com `aria-label="More tabs"`.
- props de a11y: `ariaLabel`

## VTag
Tag interativa usa `<button>` com foco visível e `aria-pressed` quando selecionada. Tag removível mantém o dismiss num botão próprio (`aria-label`), sem aninhar botões: com `removable`, `interactive` só liga se você passar a prop explicitamente.
- props de a11y: `ariaLabel`, `removeLabel`

## VTagInput
Combobox com `aria-expanded`, remove com `aria-label`, `aria-live` para adições/remoções, navegação por teclado.
- props de a11y: `ariaLabel`

## VTextarea
Label associado via `for`/`id`, `aria-describedby` para helper/erro/contador, `aria-invalid` no erro ou acima do limite, erro com `role="alert"`, estados `required` (`aria-required`) e `readonly`.

## VTextInput
Label associado via `for`/`id`, `aria-describedby` para helper/erro/sucesso, `aria-invalid` no erro, clear focável com `aria-label`, ícones decorativos com `aria-hidden`, suporte a `autocomplete`/`name`/`type`.
- props de a11y: `clearLabel`

## VThoughtLine
Header como `<button>` com `aria-expanded`. Trace oculto quando colapsado.
- props de a11y: `ariaLabel`

## VThumbnailGrid
1. **Keyboard navigation (Tab, Arrow keys)** — navegação sequencial e por setas (roving tabindex) entre miniaturas. 2. **Visible focus ring** — anel de foco visível via `:focus-visible`. 3. **Descriptive alt text for images** — `alt` descritivo (ex.: nome do ficheiro/conteúdo). 4. **ARIA labels for interactive actions** — `aria-label` em view/download/more, play de vídeo e Upload. 5. **Supports screen reader announcements** — selecção e carregamento anunciados via `aria-live`. 6. **Clear selection state semantics** — `aria-selected` / `aria-checked` reflectem o estado Selected. 7. **Sufficient color contrast** — label `#1F2937` e meta `#6B7280` com contraste suficiente. 8. **Works with dynamic content and lazy loading** — conteúdo dinâmico e lazy-load acessíveis (sem perda de foco/semântica).
- props de a11y: `emptyLabel`, `ariaLabel`

## VTimeline
- props de a11y: `ariaLabel`

## VTimeRange
- props de a11y: `startLabel`, `endLabel`

## VToast
- A raiz tem `role="status"` e `aria-live="polite"`; na variante `error`, `role="alert"` e `aria-live="assertive"`. Sempre com `aria-atomic`, e `aria-busy` em loading. - O timer de auto-dismiss pausa com o ponteiro sobre o toast ou com foco dentro dele; `Escape` com foco no toast dispensa. - O botão de fechar é um `VButton` com `aria-label` (`dismissLabel`); o ícone e a barra de progresso têm `aria-hidden`.
- props de a11y: `dismissLabel`, `ariaLabel`

## VToolbar
`role="toolbar"` no container; `role="group"` nos grupos; `role="separator"` nas divisórias; `aria-label` em botões icon-only; ArrowLeft/Right/Home/End entre botões; Enter/Space ativam; overflow com `aria-expanded` + `role="menu"`.
- props de a11y: `ariaLabel`

## VToolbarButton
- props de a11y: `ariaLabel`

## VToolbarGroup
- props de a11y: `ariaLabel`

## VTooltip
- O balão tem `role="tooltip"`; enquanto está visível, o gatilho e o primeiro elemento focável dentro dele recebem `aria-describedby` com o id do balão. - Aparece com hover, com foco e com toque longo (500ms); `Escape` esconde. - O ponteiro pode entrar no balão sem que ele feche; o balão não recebe foco. - `disabled` marca o gatilho com `aria-disabled` e impede o balão de aparecer.
- props de a11y: `ariaLabel`

## VTopBar
- `<header role="banner">` como root - Título principal via `<h1>` quando usa prop `title` - Estados `disabled` e `loading` com `aria-disabled` / `aria-busy`
- props de a11y: `ariaLabel`

## VTreeNavigation
- `role="tree"` no container, `role="treeitem"` nos nós - `aria-expanded`, `aria-selected`, `aria-level` - Teclado: Arrow keys, Enter, Space, Home, End - Foco visível com anel em `--v-color-focus`; só o nó em foco entra na tabulação - Suporta seleção single e multiple (`aria-multiselectable`)
- props de a11y: `ariaLabel`

## VWidgetCell
1. **Semantic container (section / article)** — usar `<section>`/`<article>` com heading para a célula. 2. **Keyboard accessible (Tab, Enter, Space)** — foco e activação por teclado de célula e acções. 3. **Clear focus indicator** — anel de foco visível via `:focus-visible`. 4. **Aria labels for interactive actions** — `aria-label` em `…`, `×`, Share, Invite team, View details. 5. **Supports drag and drop (ARIA)** — drag handle com semântica ARIA de DnD + alternativa por teclado. 6. **Sufficient color contrast** — texto, deltas e metas com contraste suficiente. 7. **Works with screen readers** — ordem header → conteúdo → footer anunciada correctamente. 8. **Responsive and readable content** — conteúdo legível e responsivo em qualquer tamanho (Small–Wide).
- props de a11y: `actionLabel`, `footerLabel`, `updatedLabel`, `ariaLabel`

## VWindow
`role="dialog"` + `aria-modal` no modal (senão `role="region"`), título/label acessível, Tab percorre controles, Esc fecha, setas redimensionam em passos de 16px quando `resizable` e o foco está na própria janela ou na alça, foco visível, focus trap no modal com retorno ao trigger, estrutura screen-reader friendly.
- props de a11y: `ariaLabel`

