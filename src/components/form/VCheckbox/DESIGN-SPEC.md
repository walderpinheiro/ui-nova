# VCheckbox — DESIGN-SPEC (fonte: doc/Ui/VCheckbox.png)

> Página de documentação do componente VCheckbox (VueUI Nova › Components › VCheckbox, v1.0.0).
> Tagline da página: "A checkbox component for boolean choices and multi-select interfaces."
> Três pilares no topo: **Flexible** (Supports checked, unchecked and indeterminate states) · **Accessible** (Built with inclusive design and keyboard support) · **Versatile** (Perfect for forms, settings and multi-select experiences).
> Header da página: breadcrumb "VueUI Nova › Components › VCheckbox", título "VCheckbox", badge `v1.0.0`, botão "View on GitHub".
> Sidebar esquerda (contexto de navegação da doc, não parte do componente): logo VueUI Nova "Build beautiful, faster.", busca `Search… ⌘K`, nav Getting Started / Foundations / Components (expandido: Alerts, Avatar, Badge, Button, Card, Input, Select, Tabs, Tooltip, **VCheckbox ativo**) / Patterns / Resources, card "Design. Build. Ship faster. A modern UI system for ambitious products." com botão circular `›`.
> Texto decorativo manuscrito no fundo: "Small components. Big possibilities."
> Footer da página: logo VueUI Nova + "Build beautiful, faster." · "Thoughtful components for modern products."
> Cor primária, anel de foco, raio da caixa e tempos de motion abaixo seguem o código atual (tinta escura, escala zinc); o poster mostra a primária indigo e os tempos antigos.

## 1) Objetivo do componente

Caixa de verificação para escolhas booleanas e interfaces de multisseleção. Usada em formulários, preferências e listas de opções independentes (ex.: preferências de notificação). Suporta três valores visuais: unchecked, checked e indeterminate (seleção parcial de grupo). Card lateral da doc resume a diretriz: "Clear and familiar — Checkboxes help users make selections quickly, whether it's a single option or multiple choices." Pro tip: usar checkbox para opções independentes; para escolha única mutuamente exclusiva, preferir radio buttons.

## 2) Anatomia (partes)

Anatomia oficial exibida no diagrama "Anatomy — The building blocks of a checkbox" (exemplo "Enable two-factor authentication"):

| Parte | Obrigatória | Observado na imagem |
|---|---|---|
| Container | sim | Linha clicável que agrupa box + label + textos (área de acerto mínima 44×44px) |
| Checkbox box | sim | Quadrado `20px` (md), borda `1.5px`, raio de 35% do lado (7px no md), fundo `#FFFFFF`; checked: fundo `--v-color-primary` (`#27272a`) |
| Check icon | estado | Marca `✓` branca (checked) ou traço `–` (indeterminate) dentro da box |
| Label | sim | Texto principal (ex.: "Enable two-factor authentication", "Product updates", "I agree to the Terms of Service") |
| Description (optional) | não | Texto secundário (ex.: "Add an extra layer of security to your account.", "Get the latest feature releases and improvements.") |
| Helper text (optional) | não | Linha auxiliar com ícone `ⓘ` (ex.: "We'll only use this for account security.") |

Elementos da secção "In context — Check boxes in a real interface" (card "Notification preferences — Choose what you'd like to be notified about", com ícone de engrenagem):

- `Product updates` checked — "Get the latest feature releases and improvements."
- `Marketing emails` unchecked — "Receive tips, stories and product news."
- `Security alerts` checked — "Important updates about your account security."
- `Weekly digest` indeterminate — "A summary of what's new, sent every Monday."

## 3) Variantes e tamanhos visíveis

### Variantes ("Variants — Common usage patterns for checkboxes", 5 exemplares)

| Variante | Aparência na imagem | Uso |
|---|---|---|
| Unchecked | Box vazia com borda neutra | Estado inicial / opção não selecionada |
| Checked | Box sólida `--v-color-primary` (`#27272a`) com `✓` em `--v-color-on-primary` | Opção selecionada |
| Indeterminate | Box sólida `--v-color-primary` (`#27272a`) com traço `–` em `--v-color-on-primary` | Seleção parcial de grupo (ex.: "Weekly digest", "select all" parcial) |
| With description | Box + label + linha de descrição ("Receive product updates.") | Opções que precisam de contexto |
| With link | Box + label com link ("I agree to the Terms of Service", link sublinhado em `--v-color-primary-text`; no poster, azul) | Aceitação de termos; link focável separadamente |

### Tamanhos ("Sizes — Three sizes for different contexts", 3 exemplares)

| Tamanho | Observado | Token base |
|---|---|---|
| Small | Box `16px` | `--checkbox-size-sm: 16px` |
| Medium (default) | Box `20px` com `✓` | `--checkbox-size-md: 20px` |
| Large | Box `24px` | `--checkbox-size-lg: 24px` |

A área de acerto mantém-se ≥ 44×44px via padding do container em todos os tamanhos.

## 4) Estados ("States — Visual states for all interactions", 7 exemplares lado a lado)

| Estado | Aparência na imagem |
|---|---|
| Default | Box branca com borda neutra |
| Hover | Box com fundo neutro (`--v-color-neutral-100`) e borda mais escura |
| Focus | Box com contorno de foco de 2px em `--v-color-focus`, afastado 2px |
| Pressed | Box com fundo neutro mais escuro (`--v-color-neutral-200`) e escala 0.96 (feedback de pressão) |
| Checked | Box sólida `--v-color-primary` (`#27272a`) + `✓` em `--v-color-on-primary` |
| Indeterminate | Box sólida `--v-color-primary` (`#27272a`) + traço `–` em `--v-color-on-primary` |
| Disabled | Box cinzenta dessaturada, sem interação; `opacity 0.5`, `cursor: not-allowed` |

## 5) Micro-interações

| Interação | Comportamento |
|---|---|
| Click (container/label) | Alterna checked/unchecked; clique na box, label ou descrição ativa o input nativo; emite `update:modelValue` |
| Click (indeterminate) | Primeiro clique resolve para checked (padrão); `aria-checked="mixed"` → `"true"` |
| Click (link "Terms of Service") | Navega/abre termos; não alterna a checkbox (stopPropagation); foco separado por Tab |
| Hover | Fundo neutro da box em 150ms; cursor pointer (exceto disabled) |
| Focus / Tab | Anel de foco visível via `:focus-visible`; ordem: checkbox → link (se existir) → próximo campo |
| Teclado Space | Alterna o checkbox focado (semântica nativa `<input type="checkbox">`); Enter não alterna, apenas submete formulário |
| Grupo (select-all) | Pai reflete `mixed` quando filhos parcialmente marcados; clicar no pai marca/desmarca todos |
| Disabled | Sem ação pointer/teclado; semântica `disabled` + `aria-disabled` |

## 6) Motion ("Motion — Subtle, intentional interactions"; valores do código atual)

| Movimento | Duração / easing (código atual) | Token `--v-*` correspondente |
|---|---|---|
| Check animation | **Check icon fades and scales in (150ms)** | `--v-motion-hover: 150ms` + `--v-ease-out` (keyframe `opacity`/`transform: scale(0.85 → 1)`) |
| Hover background | **Subtle background color (150ms)** | `--v-motion-hover: 150ms` + `--v-ease-out` (`background-color`/`border-color`); press em `--v-motion-press: 100ms` |
| Focus ring | **A clear focus ring for keyboard users (sem transição)** | Contorno (`outline`) de 2px em `--v-color-focus`; aparece direto |

Regras gerais: animar só `transform`/`opacity` (+ `background` barato no hover); `prefers-reduced-motion: reduce` desativa fade/scale (troca instantânea de estado).

Exemplo SCSS (tokens `--v-*`, convenção do repo):

```scss
.v-checkbox {
  display: inline-flex; align-items: flex-start; gap: 10px; // --checkbox-gap
  cursor: pointer;

  .v-checkbox__box {
    width: 20px; height: 20px; // --checkbox-size-md
    border: 1.5px solid var(--v-color-border-strong); // --checkbox-border
    border-radius: calc(var(--v-checkbox-size) * 0.35); // 7px no md
    background: var(--v-color-surface, #ffffff); // --checkbox-bg
    transition: background-color var(--v-motion-hover) var(--v-ease-out),
      border-color var(--v-motion-hover) var(--v-ease-out);

    .v-checkbox__icon { // montado só quando marcado: entra por keyframe (opacity 0 → 1, scale 0.85 → 1)
      animation: v-checkbox-check-in var(--v-motion-hover) var(--v-ease-out) both;
    }
  }

  &--checked .v-checkbox__box { background: var(--v-color-primary); border-color: transparent; } // #27272a
  .v-checkbox__input:focus-visible + .v-checkbox__box { outline: 2px solid var(--v-color-focus); outline-offset: 2px; }
  &--disabled { opacity: 0.5; cursor: not-allowed; }

  @media (prefers-reduced-motion: reduce) { * { transition: none; } }
}
```

## 7) Acessibilidade observada ("Accessibility — Inclusive by design", 6 checks literais)

1. **Properly associated with labels** — cada input tem `<label>` associado (clique no texto alterna).
2. **Fully keyboard accessible (Space to toggle)** — foco via Tab, alternância via Space com input nativo.
3. **Indeterminate state announced by screen readers** — `aria-checked="mixed"` anunciado como "parcialmente marcado".
4. **Visible focus indicator** — anel de foco sempre visível via `:focus-visible`.
5. **Sufficient color contrast** — `✓` em `--v-color-on-primary` sobre `--v-color-primary` (`#27272a`) e texto/label dentro do mínimo WCAG AA.
6. **Minimum 44×44px target size** — área de acerto do container, não só a box de 16–24px.

## 8) data-test-ids sugeridos

- `v-checkbox` (root; `data-state="unchecked|checked|indeterminate|disabled"`, `data-size="sm|md|lg"`)
- `v-checkbox-input` (input nativo)
- `v-checkbox-box`
- `v-checkbox-icon` (`✓`/`–`)
- `v-checkbox-label`
- `v-checkbox-description`
- `v-checkbox-helper`
- `v-checkbox-terms-link` (variante With link)
- `docs-checkbox-variant-{unchecked,checked,indeterminate,with-description,with-link}` (fileira de variantes)
- `docs-checkbox-size-{sm,md,lg}` (fileira de tamanhos)
- `docs-checkbox-state-{default,hover,focus,pressed,checked,indeterminate,disabled}` (fileira de estados)

## Tokens da página (card "Design tokens — Key tokens for customization", com os valores do código atual)

| Token | Valor |
|---|---|
| `--checkbox-size-sm` | `16px` |
| `--checkbox-size-md` | `20px` |
| `--checkbox-size-lg` | `24px` |
| `--checkbox-border` | `1.5px` |
| `--checkbox-bg` | `#FFFFFF` |
| `--checkbox-checked-bg` | `#27272a` (`--v-color-primary`; no poster, indigo `#6366F1`) |
| `--checkbox-border-radius` | 35% do lado: 5.6px (sm), 7px (md), 8.4px (lg); no poster, `4px` |
| `--checkbox-focus-ring` | contorno de 2px em `--v-color-focus`, afastado 2px |
| `--checkbox-gap` | `10px` |

No repo equivalem a `--v-space-*`, `--v-color-surface`, `--v-color-primary`, `--v-color-focus`, `--v-motion-hover` + `--v-ease-out`.

## Uso Vue (transcrição literal do card "Vue usage — Use in your Vue components")

```vue
<template>
  <VCheckbox
    v-model="notifications"
    label="Product updates"
    description="Get the latest feature releases."
  />
</template>
```

**Pro tip (literal):** "Use checkboxes for independent options. For a single, mutually exclusive choice, consider using radio buttons instead."
