# Changelog

## 1.1.1

Navegação da documentação com a árvore do `VSidebar` e tooltip do `VSlider` alinhado ao thumb.

- Docs: seções expansíveis com ícone, linhas conectoras curvadas e categoria da rota atual aberta.
- `VSlider`: o balão do valor acompanha o thumb em qualquer posição.

## 1.1.0

Componentes com motion, tinta e correções de layout, mais a documentação alinhada ao código.

- Tokens de destaque em tinta (`--v-color-primary-*`, `--v-color-on-primary`), com inversão no tema escuro.
- Motion nos componentes e tokens JS em `src/motion/tokens.ts` (`scaleFrom` 0.98, igual ao CSS).
- APIs opcionais: ação/meta/atalho no sidebar, timeline em andamento, progresso em blocos, contagem no segmented control, perda no funil.
- Correções: página atual da paginação, aliases do drawer, variantes do command item, limite do gráfico de barras acima do maior valor, `v-model` inicial do popover e do sidebar, indicador em pílula das abas.
- Layout estreito: filtros, paginação, toolbar, banner, empty state e grades não vazam do cartão.
- Landing nova em `landing/`, página estática com caminhos relativos.

## 1.0.2

Licença MIT e metadados do pacote `vueui-nova-kit`.
