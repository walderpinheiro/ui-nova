# VSplitView — DESIGN-SPEC

> Fontes: `doc/ui/VSplitView.png` (pôster principal), complemento "Split View — Resizable multi-pane workspace" e implementação atual em `VSplitView.vue`, `VSplitView.scss`, `VSplitView.types.ts` e `useVSplitView.ts`.
> Quando a referência e o código divergem, o código é a fonte de verdade e a divergência fica anotada como **(ref)**.
> Testes: `src/components/containment/VSplitView/_tests/VSplitView.spec.ts` (unitário) e `VSplitView.e2e.spec.ts` (Playwright).

## 1) Objetivo

Workspace multipainel redimensionável para IDEs, editores, dashboards e ferramentas de exploração de dados. O usuário arrasta divisores para ajustar o tamanho dos painéis, recolhe painéis quando precisa de espaço e mantém o layout entre recargas (`persistKey`).

Pilares da referência: **Flexible** (dois ou mais painéis com divisores redimensionáveis), **Adaptable** (layouts horizontais ou verticais, painéis recolhíveis), **Productive** (conteúdo relacionado sempre em contexto).

## 2) API pública (`VSplitView.types.ts`)

| Prop | Default | Função |
|---|---|---|
| `sizes` (`v-model:sizes`) | — | Tamanhos por painel. Número > 24 é px; número ≤ 24 é unidade flex; string aceita px, % ou fr |
| `orientation` | `'vertical'` | `vertical` = painéis lado a lado (divisor vertical, teclas ←/→). `horizontal` = empilhados (divisor horizontal, teclas ↑/↓) |
| `mode` | `'resizable'` | `fixed` (sem resize), `resizable` (arrastar), `collapsible` (resize + recolher) |
| `collapsible` | `false` | Mostra o botão de recolher no divisor (opt-in) |
| `persistKey` | — | Salva e restaura `sizes` em `localStorage` |
| `defaultSize` | `280` | Referência em px para painéis flexíveis |
| `minSize` / `maxSize` | `200` / `600` | Limites em px por painel |
| `disabled` | `false` | Desabilita divisores e botões de recolher |
| `ariaLabel` | `'Split view'` | Rótulo do contêiner |

Slots: `pane-1`, `pane-2`, `pane-3` ou os aliases `start`, `default` e `end`; `pane-N` para N > 3. Sem conteúdo, cada painel mostra um placeholder ("Sidebar Pane (Navigation)", "Content Pane (Main content)", "Inspector Pane (Properties)").

Eventos: `update:sizes`, `resize` (ambos com `VSplitViewSizeValue[]`), `collapse` e `expand` (com o índice do painel).

Exemplo (referência):

```vue
<SplitView v-model:sizes="[200, 1, 320]" :min-size="200">
  <template #start><Sidebar /></template>
  <template #default><MainContent /></template>
  <template #end><Inspector /></template>
</SplitView>
```

## 3) Anatomia

| Parte | Elemento | Observação |
|---|---|---|
| Contêiner | `div.v-split-view` (`role="group"`, `aria-label`) | Borda, raio `--v-radius-md`, sem sombra (`--v-split-shadow: none`) |
| Trilha | `div.v-split-view__track` (CSS grid) | Colunas ou linhas definidas por `sizes`; `padding: var(--v-space-1)` |
| Painel | `section[role="group"]` | `aria-label="Pane N de M"`, `data-pane-index`, `data-collapsed` |
| Divisor | `div[role="separator"]` | `aria-orientation`, `aria-valuemin/max/now/text`, `aria-expanded` (quando há painel recolhido) |
| Handle | `span.v-split-view__handle` | Visual, `aria-hidden`, ocupa o divisor (`inset: 0`) |
| Botão recolher | `VButton variant="ghost" size="sm"` dentro do divisor | Só com `collapsible`; `aria-label` contextual |

O botão de recolher usa `VButton` (componente da própria lib). Não há implementação paralela.

## 4) Variantes e modos

| Variante | Descrição | Referência |
|---|---|---|
| Dois painéis | Sidebar + conteúdo | "Two panes" |
| Três painéis | Sidebar + conteúdo + inspector | "Three panes" |
| Horizontal | `orientation="horizontal"`, painéis empilhados | "Horizontal split" |

| Modo (`data-mode`) | Comportamento |
|---|---|
| `fixed` | Sem resize. Divisores com `pointer-events: none` e `aria-disabled` |
| `resizable` (padrão) | Arraste e teclado |
| `collapsible` | Igual a `resizable` + recolher (com ou sem a prop `collapsible`) |

Tamanhos não são S/M/L. Cada painel tem `minSize`, `maxSize` e `defaultSize` em px.

## 5) Estados

| Estado | Atributo / classe | Aparência |
|---|---|---|
| Default | — | Divisor fino, cor `--v-color-border` |
| Hover | `:hover` | Cor mistura 45% de `--v-split-handle-hover` com `--v-color-border`, sem sombra |
| Pressed | `data-pressed`, `.v-split-view__divider--pressed` | Fundo `--v-color-primary`, sem sombra |
| Dragging | `.v-split-view--dragging` (`user-select: none`, painéis sem pointer events) | Igual a pressed, sem transição na trilha |
| Focus | `:focus-visible` | `outline` com `--v-focus-ring-width` e `--v-color-focus` |
| Collapsed | `data-collapsed`, `.v-split-view__divider--collapsed` | Linha pontilhada; painel com `--v-split-collapsed-size` (`--v-space-12`, 48px) |
| Disabled | `.v-split-view--disabled` | `opacity: --v-state-disabled-opacity`; divisores `cursor: not-allowed` |

Foco: o divisor é focável (`tabindex="0"`) quando interativo (modo diferente de `fixed` e não desabilitado).

## 6) Interações

| Interação | Comportamento |
|---|---|
| Arraste do divisor | Redimensiona em tempo real; delta relativo ao `pointerdown`; respeita `minSize`/`maxSize` |
| Duplo clique no divisor | Alterna recolher (`toggleCollapse`) |
| Botão recolher | Recolhe ou restaura o painel; `stopPropagation` para não iniciar arraste |
| Teclado (divisor focado) | Vertical: ←/→. Horizontal: ↑/↓. Passo de 24px (`--v-space-6`) |
| Home / End | Leva o painel ao limite (`jumpToEdge`) |
| Enter / Espaço | Alterna recolher |
| Tab | Move o foco entre divisores e botões na ordem do DOM |
| Persistência | Com `persistKey`, cada alteração grava em `localStorage`; a leitura é protegida por try/catch |

Não há overlay próprio. Painéis podem conter menus e dropdowns normais.

## 7) Motion

| Movimento | Implementação | Token |
|---|---|---|
| Duração da trilha e do settle | `transition: grid-template-columns/rows` | `--v-split-transition-duration: var(--v-motion-layout)` (250ms) |
| Easing do settle | `var(--v-ease-in-out)` | `--v-ease-in-out` |
| Cor do divisor | `transition: background-color` | `--v-motion-hover` (150ms) + `--v-ease-out`; no press, `--v-motion-press` (100ms) |
| Arraste | Sem transição na trilha (`.v-split-view--dragging .v-split-view__track { transition: none }`) | — |

**(ref)** A referência cita "Smooth settle — 120ms" e "150ms ease-out". O código usa `--v-motion-layout` (250ms), que é o token do sistema para mudança de layout.

Regras:

- Durante o arraste a resposta é 1:1 ao ponteiro, sem animação.
- Ao soltar, a trilha assenta na nova posição com a transição acima.
- `prefers-reduced-motion: reduce` zera a transição do contêiner, da trilha, do divisor, do handle e do botão recolher. O mixin global também zera `--v-split-transition-duration`.

## 8) Acessibilidade

Implementado em `useVSplitView.ts`:

- Divisor com `role="separator"`, `aria-orientation` e `aria-valuemin`, `aria-valuemax`, `aria-valuenow` e `aria-valuetext` ("N pixels de M pixels maximo", em português no código).
- `aria-label` do divisor: "Redimensionar paineis N e N+1".
- `aria-disabled` quando `fixed` ou desabilitado; `aria-expanded="false"` quando há painel recolhido.
- Painéis com `role="group"` e rótulo "Pane N de M".
- Teclado completo (setas por orientação, Home, End, Enter, Espaço).
- Foco visível com `:focus-visible`.
- Botão recolher com `aria-label` que descreve a ação atual.

**(ref)** A referência cita "Supports collapsed state announcements" e "Responsive and touch friendly". O estado recolhido é anunciado por `aria-expanded` e `aria-valuenow`. O toque usa `touch-action: none` nos divisores.

## 9) data-test-ids e atributos

- Raiz: `v-split-view` (`data-orientation`, `data-mode`, `aria-disabled`)
- Trilha: `v-split-view-track`
- Painéis: `v-split-view-pane-start` / `v-split-view-pane-center` / `v-split-view-pane-end` (ou `v-split-view-pane-N`), `data-pane-index`, `data-collapsed`
- Divisores: `v-split-view-divider-{i}` (`data-collapsed`, `data-pressed`)
- Handles: `v-split-view-handle-{i}`
- Botões recolher: `v-split-view-collapse-{i}`

## 10) Tokens

Tokens locais do componente (declarados em `.v-split-view`):

| Token | Valor / origem |
|---|---|
| `--v-split-divider` | `var(--v-space-1)`: espessura mínima do divisor |
| `--v-split-handle-hover` | `var(--v-color-primary)` |
| `--v-split-pane-bg` | `var(--v-color-surface)` |
| `--v-split-pane-border` | `var(--v-color-border)` |
| `--v-split-collapsed-size` | `var(--v-space-12)` (48px) |
| `--v-split-transition-duration` | `var(--v-motion-layout)` |
| `--v-split-shadow` | `none` |

**(ref)** A referência usa nomes `--split-*` (ex.: `--split-divider-size: 4px`, `--split-transition-duration: 120ms`). O código usa o prefixo `--v-split-*` com tokens do sistema, e não os valores literais do pôster.

Outros tokens: `--v-color-bg` (trilha), `--v-radius-md`, `--v-border-width`, `--v-state-disabled-opacity`, `--v-focus-ring-width`, `--v-focus-ring-offset`, `--v-color-focus`.

## 11) Uso e boas práticas

- Use `persistKey` para restaurar o layout do usuário ("ide-layout" na referência).
- Combine com `Window` ou `Tabs` para layouts tipo IDE.
- Valores em px para painéis laterais de largura fixa; valores `fr` ou flex para o painel central.
