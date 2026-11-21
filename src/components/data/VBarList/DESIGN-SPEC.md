# VBarList — DESIGN-SPEC

## Semântica de acessibilidade

- Raiz `<ul>` com `aria-label` opcional; cada item é um `<li>`.
- Cada barra é um `role="meter"` (elemento `.v-bar-list__track`) com:
  `aria-label` = rótulo do item, `aria-valuemin="0"`, `aria-valuemax` = escala máxima,
  `aria-valuenow` = valor bruto do item e `aria-valuetext` = texto exibido na coluna de valor.
- A barra visual é um `VProgress` (`size="sm"`, `label=false`) com `aria-hidden="true"`.
  Motivo: o VProgress expõe `role="progressbar"`; mantê-lo visível duplicaria cada linha
  na árvore de acessibilidade. Por isso o papel exposto é só `meter`, e o VProgress
  continua sendo a única implementação visual da trilha/preenchimento.
- Testes: `_tests/VBarList.spec.ts` verifica um `meter` por item, os atributos `aria-value*`
  e que todo `progressbar` interno está dentro de um ancestral `aria-hidden="true"`.
