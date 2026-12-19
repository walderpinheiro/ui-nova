# VSlider — DESIGN-SPEC

> Fontes: `doc/Ui/VSlider.png` (página de referência) e implementação atual em `VSlider.vue`, `VSlider.scss`, `VSlider.types.ts` e `useVSlider.ts`.
> Quando a página de referência e o código divergem, o código é a fonte de verdade e a divergência fica anotada como **(ref)**.

## 1) Objetivo

Controle deslizante para escolher valores numéricos ou intervalos: volume e progresso de mídia, brilho/contraste/saturação, faixa de preço, filtros e configurações. Também serve de base para o `VColorPicker` (via `trackBackground`).

Tagline de referência: *"A slider component for selecting numeric values or ranges."*

## 2) API pública (`VSlider.types.ts`)

| Prop | Tipo / default | Função |
|---|---|---|
| `modelValue` | `number \| [number, number]`, default `0` | Valor único ou par `[min, max]` (ranged) |
| `min` / `max` / `step` | `0` / `100` / `1` | Limites e passo |
| `range` | `false` | Dois thumbs independentes |
| `marks` | `number[] \| Record<number, string>` | Marcos discretos com rótulo opcional |
| `snapToMarks` | `false` | Arraste/clique encaixa nos marcos |
| `orientation` | `'horizontal'` | `'vertical'` troca eixo e teclas |
| `size` | `'md'` (`sm` \| `md` \| `lg`) | Escala de track e thumb |
| `disabled` | `false` | Sem interação, `aria-disabled` |
| `showValue` | `true` | Rótulo numérico acima do controle |
| `showTooltip` | `true` | Tooltip do valor (hover, foco ou arraste) |
| `ariaLabel` / `id` | — | Rótulo acessível e id do root |
| `motion` | `'expressive'` (`V_MOTION_DEFAULT`) | `'expressive'` liga as wake bars; `'default'` e `'none'` não |
| `trackBackground` | — | Fundo inline do track (ex.: gradiente de matiz no `VColorPicker`) |

Eventos: `update:modelValue` e `change` (ambos com `number | [number, number]`).

## 3) Anatomia

| Parte | Elemento | Observação |
|---|---|---|
| Root | `div.v-slider` | Classes `v-slider--{sm,md,lg}`, `--{horizontal,vertical}`, `--range`, `--disabled`, `--dragging`, `--expressive` |
| Value label | `span.v-slider__value` | `data-test-id="v-slider-value"`; opcional (`showValue`) |
| Track | `div.v-slider__track` | Trilho neutro, `touch-action: none`, recebe pointer events |
| Fill | `div.v-slider__fill` | Trecho ativo, `--v-color-primary-500`; entre os thumbs no modo range |
| Wake | `div.v-slider__wake` + 5 `span.v-slider__wake-bar` | Só com `motion="expressive"`; `aria-hidden`, `pointer-events: none` |
| Thumb | `button.v-slider__thumb` (`--min` / `--max` no range) | Alvo de arraste e de teclado, com `role="slider"` |
| Tooltip | `VTooltip` controlado em volta de cada thumb | Abre em arraste, foco ou hover; placement `top` (`right` na vertical) |
| Marks | `div.v-slider__marks` + `span.v-slider__mark` | `aria-hidden` (a semântica fica no thumb); dot + rótulo |

**Por que `<button>` com `role="slider"`:** o thumb precisa de semântica de slider e de alvo de pointer/teclado. O `VButton` não expõe `role` de slider, então o uso do nativo está justificado no template (comentário no `VSlider.vue`).

Na página de referência, o thumb aparece como círculo branco com borda azul, 20px (`--slider-thumb-size`). No código, o tamanho vem de `--v-slider-thumb-size-{sm,md,lg}` e a borda de `--v-slider-focus-ring-width`.

## 4) Variantes e tamanhos

| Variante (`data-variant`) | Como se obtém | Referência |
|---|---|---|
| `single` | padrão | Single value |
| `range` | `range` + `modelValue` em par | Range selection |
| `marks` | `marks` (com `snapToMarks` opcional) | With marks |
| `vertical` | `orientation="vertical"` | Vertical orientation |
| `disabled` | `disabled` | Disabled state |

Tamanhos: `sm`, `md` (padrão), `lg`. Cada um define `--v-slider-track-size-*` e `--v-slider-thumb-size-*`. O thumb mantém área de acerto de `--v-slider-thumb-hit-size` por meio do `::after`, sem alterar o visual.

**(ref)** A página mostra 5 estados (default, hover, focus, dragging, disabled). Os estados reais vêm de `data-state` (`disabled` > `dragging` > `focus` > `hover` > `default`), calculado no composable.

## 5) Estados

| Estado | Como aparece no código |
|---|---|
| Default | Thumb `--v-color-surface` com borda `--v-color-primary-600` |
| Hover | Borda `--v-color-primary-hover` e `box-shadow: var(--v-shadow-sm)` (sem halo colorido) |
| Focus (`:focus-visible`) | `outline` de 2px em `--v-color-focus`, afastado 2px |
| Dragging / `:active` | `scale(1.08)`, `cursor: grabbing`, fundo `--v-color-primary-600`, classe `v-slider__thumb--dragging` |
| Disabled | `.v-slider--disabled`: `opacity: 0.55`, `pointer-events: none`; thumb com `tabindex="-1"` e `aria-disabled` |

## 6) Interações

| Interação | Comportamento |
|---|---|
| Arraste (pointer/touch) | `setPointerCapture` no track; valor segue o ponteiro em tempo real; fill acompanha sem transição |
| Clique no track | Move o thumb mais próximo (no range, escolhe o thumb pela distância) |
| Teclado horizontal | `ArrowLeft`/`ArrowRight` = passo; `PageDown`/`PageUp` = salto maior; `Home`/`End` = min/max |
| Teclado vertical | `ArrowDown`/`ArrowUp` (as setas laterais não ajustam) |
| Range | Cada thumb tem `aria-valuenow` próprio; Tab alcança os dois thumbs |
| Marks | Com `snapToMarks`, o valor encaixa no marco mais próximo |
| Tooltip | Mostra em arraste, foco ou hover e fecha ao soltar/perder foco (`showTooltip`) |

## 7) Motion

Tokens usados (todos em `src/tokens/_tokens.scss`):

| Movimento | Implementação | Token |
|---|---|---|
| Transições do thumb (`box-shadow`, `border-color`, `transform`, `background-color`) | `transition` com `--v-ease-out`; no press/arraste a duração cai para `--v-motion-press` (100ms) | `--v-motion-hover` (150ms) |
| Passo de teclado ou valor vindo de fora (`left`/`bottom` do thumb, `width`/`height` do fill) | `transition` com `--v-ease-out`, só fora do arraste | `--v-motion-fast` (100ms) |
| Opacidade do wake (intensidade pela velocidade do arraste: `min(1, velocidade × 0.08)`) | `transition: opacity` | `--v-motion-hover` (150ms) |
| Wake bars (5 barras, `scaleY` 0.4 → 1, opacidade 0.25 → 0.9, indo e voltando) | `animation: v-slider-wake`, `infinite alternate`, pausada fora do arraste, `transform-origin: center bottom` | `--v-motion-emphasis` (300ms) + `--v-ease-in-out` |
| Stagger entre as barras | `animation-delay: index × stagger` | `--v-motion-stagger-tight` (40ms) |
| Fill e thumb durante arraste | Sem transição (resposta 1:1 ao ponteiro) | — |

Referência: *"Thumb follows cursor or touch with smooth easing"*, *"Value tooltip fades and scales in (100ms ease-out)"*, *"Track width updates in real time as you drag"*.

Regras:

- O movimento decorativo (wake) só existe em `motion="expressive"`. Os outros níveis mantêm o slider estático.
- `prefers-reduced-motion: reduce`: `.v-slider__thumb`, `.v-slider__fill`, `.v-slider__wake` e `.v-slider__wake-bar` ficam com `transition: none` e `animation: none`, e o wake some (`display: none`). Além disso, o mixin global zera os tokens `--v-motion-*` (`fast`, `emphasis`, `stagger-tight` etc.) em `:root` e temas.

## 8) Acessibilidade

Implementado em `thumbAttrs` (`useVSlider.ts`):

- `role="slider"` no `<button>` de cada thumb.
- `aria-valuemin`, `aria-valuemax`, `aria-valuenow` e `aria-valuetext` (texto igual ao valor).
- `aria-orientation` (`horizontal` / `vertical`).
- `aria-label`: padrão `"Slider value"`, `"Minimum value"` ou `"Maximum value"` (no range); sobrescrito por `ariaLabel`.
- `aria-disabled` e `tabindex="-1"` quando desabilitado; `tabindex="0"` caso contrário.
- Teclado completo (setas conforme orientação, Page Up/Down, Home/End).
- Foco visível via `:focus-visible` (contorno de 2px em `--v-color-focus`, afastado 2px).
- Marcos e wake são `aria-hidden`; o valor é anunciado pelo thumb.
- Contraste: fill `--v-color-primary-600` sobre track `--v-color-neutral-200` e tooltip do `VTooltip`, conforme os tokens do tema.

## 9) data-test-ids e atributos de dados

- `v-slider` (root; `data-variant`, `data-size`, `data-state`, `data-orientation`)
- `v-slider-value`, `v-slider-track`, `v-slider-fill`
- `v-slider-thumb` (single), `v-slider-thumb-min` / `v-slider-thumb-max` (range)
- `v-slider-mark-{valor}` (marcos)

## 10) Tokens

| Token | Uso |
|---|---|
| `--v-color-primary-600` | Fill, borda e fundo no arraste |
| `--v-color-neutral-200` | Track |
| `--v-color-surface` | Fundo do thumb |
| `--v-color-text` / `--v-color-text-muted` | Valor e rótulos de marcos |
| `--v-radius-sm` / `--v-radius-circle` | Track / thumb e barras do wake |
| `--v-slider-track-size-{sm,md,lg}`, `--v-slider-thumb-size-{sm,md,lg}`, `--v-slider-thumb-hit-size`, `--v-slider-focus-ring-width`, `--v-slider-vertical-height`, `--v-slider-vertical-min-height`, `--v-slider-wake-bar-width` | Dimensões |
| `--v-motion-hover`, `--v-motion-press`, `--v-motion-fast`, `--v-motion-emphasis`, `--v-motion-stagger-tight`, `--v-ease-out`, `--v-ease-in-out` | Motion (seção 7) |
| `--v-space-2`, `--v-field-gap-tight`, `--v-font-size-text-small`, `--v-font-size-caption` | Espaçamento e texto |

Os valores hex da página de referência (`#E5EAF9`, `#6366F1`, `#1F2937`) são a amostra visual da marca e não são os tokens usados pelo código.

## 11) Uso

```vue
<VSlider v-model="value" :min="0" :max="100" :step="1" />

<VSlider v-model="range" range :min="0" :max="100" />

<VSlider v-model="level" :marks="[0, 25, 50, 75, 100]" snap-to-marks />
```

Dica da página: use `range` para faixas de valores mínimo–máximo, como faixas de preço ou de datas.
