---
name: ui-nova-tema-tokens
description: Aplicar tema (light/dark/system) e design tokens --v-* da ui-nova (vueui-nova-kit). Use ao estilizar qualquer coisa num projeto com ui-nova, criar CSS/SCSS, ajustar cores, espaçamentos, raios, sombras ou tipografia, implementar dark mode, ou ao revisar código que usa hex/rgb/px literais.
---

# Tema e tokens da ui-nova

> `references/tokens.md` é **gerado** de `src/tokens/_tokens.scss` por
> `scripts/gen-skill-refs.mjs`.

## Regras

1. **Nunca** use hex/rgb/hsl literal nem px "mágico". Use tokens `--v-*` (ou `color-mix()` sobre eles).
2. Prefira **tokens semânticos** (`--v-color-bg`, `--v-color-surface`, `--v-color-text`,
   `--v-color-text-muted`, `--v-color-border`, `--v-color-{success|info|warning|error}-{soft|base|strong|contrast}`…).
   Eles invertem certo no dark. Escalas cruas (`--v-color-primary-600`) só quando não houver semântico.
3. Texto sobre fundo tintado (chips, badges, `primary-50`) usa `--v-color-primary-text`, nunca
   `--v-color-primary`. Texto e ícone sobre fundo primário usam `--v-color-on-primary`: a cor de
   destaque padrão é tinta escura e a escala inverte no dark, então branco fixo some. Para um branco
   que não muda com o tema, `--v-color-white`.
4. Espaço, raio e sombra vêm das escalas (`--v-space-*`, `--v-radius-*`, …). Não invente valores
   intermediários.
5. Movimento: use os tokens por intenção (`--v-motion-press` 100ms, `--v-motion-hover` 150ms,
   `--v-motion-normal` 200ms, `--v-motion-enter` 220ms, `--v-motion-exit` 150ms, `--v-motion-layout` 250ms)
   com `--v-ease-out` para entrar, `--v-ease-in-out` para mover e `--v-ease-in` para sair. Eles já vão a
   0ms com `prefers-reduced-motion`. Em script, use `vMotionDuration()` e `V_MOTION_EASING`, ou
   `useReducedMotion()`.

## Ativar tema

```html
<html data-theme="system">  <!-- light | dark | system -->
<section class="v-theme-dark">…</section>  <!-- só uma subárvore -->
```

```ts
import { useTheme } from 'vueui-nova-kit'
const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme({ default: 'system' })
```

`useTheme` persiste em `localStorage` (`storageKey: 'v-theme'`; `false` desliga).

## Customizar marca

Sobrescreva variáveis num escopo, sem editar a lib:

```css
/* os componentes leem os passos 500, 600 e 700; declare nos dois temas, com o texto por cima */
:root,
[data-theme='dark'],
.v-theme-dark {
  --v-color-primary-500: oklch(62% 0.19 255);
  --v-color-primary-600: oklch(55% 0.19 255);
  --v-color-primary-700: oklch(48% 0.18 255);
  --v-color-on-primary: var(--v-color-white);
}
```

Trocar só `--v-color-primary-500` ou o alias `--v-color-primary` não muda o botão primário.

## Em surfaces A2UI

A v1.0 do A2UI **não** tem tema na mensagem: a surface herda o tema do host. O renderer ui-nova
apenas monta dentro do escopo de tema da página. Payloads A2UI nunca carregam cor; as props de cor
são enum de tom (`tone`, `variant`, `intent`).

## Arquivos

- `references/tokens.md`: **gerado**. Lista de tokens por grupo (semânticos, escalas, motion,
  tipografia).
