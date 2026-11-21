# Changelog

## 1.0.0

Primeira versão estável.

- Renderer A2UI v1.0 sobre `@a2ui/web_core` 0.15 (D2), com espelho reativo para o Vue. Peer `vueui-nova-kit` >= 1.0.0 (correções de acessibilidade e contraste e os componentes de grade DashboardRow, DashboardColumn, WidgetCell e ThumbnailGrid).
- Código inline em `Text` herda a cor e o tema da surface (contraste AA nos dois temas).
- Catálogo v1 com 77 componentes (71 da lib + 6 primitivos). Bind múltiplo para componentes com dois valores
  (TimeRange, TreeNavigation, Pagination); inputs sensíveis (`PasswordInput`, `OtpInput`) com `allowSensitive` (D11).
- Galeria (`gallery.json`): uma `createSurface` por componente, montada nos testes.
- `processStream`, `A2uiSurfaces`, `announce` e devolução de foco em `A2uiSurface`, `createA2uiRenderer`.
- Política de URL (`urlPolicy`, `onOpenUrl`), limites anti-abuso, funções do host (`hostFunctions`) e `onLocalFunction`.
- Placeholders para filho pendente, tipo desconhecido e ciclo, com `UNKNOWN_COMPONENT_TYPE` e `CYCLIC_REFERENCE`.
- `@accessibility` completo (`label`, `description`, `live`, `hidden`) e severidade em `@checks`.
- Compat com o catálogo básico ampliada: Tabs e Modal.
- Datas ISO no fio e `Date` na lib; ícones aninhados pelo registry da lib.
- Testes: Vitest com componentes (um por componente do catálogo), segurança, runtime, SSR e a suíte oficial de conformance.

## 0.2.0

- Núcleo trocado para `@a2ui/web_core` 0.15; ids UAX #31; `catalogId` https configurável (D3); IconName da lib (D7);
  ColorToken (D8); falha em U+FFFD (D12).

## 0.1.0

- Pacote inicial: runtime, renderer, build ES/CJS, tipos e catálogo.
