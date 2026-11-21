# Relatório — site de documentação do vueui-nova-kit

Site em Nuxt 4 + TypeScript (SSR) que documenta o `vueui-nova-kit` 1.0.0-rc.4. A lib é consumida localmente via
`"vueui-nova-kit": "file:../ui-nova"` (dist existente, sem rebuild). As páginas ensinam a instalação via
`npm install vueui-nova-kit`. Nada em `/workspace/ui-nova` foi alterado; de lá só foram lidos o código-fonte e o dist,
e usado o Playwright do `node_modules`.

## O que foi feito

### Landing (`/`)
- Identidade visual na cor primária da lib, seguindo a mudança de direção pedida. Hero com gradiente de
  `--v-color-primary-*`, CTAs, pills, acentos e links na primária, sem hex fixo: as cores do site são derivadas dos
  tokens `--v-*` via `color-mix`. Por isso o CTA "Começar" é na primária, e não preto como no texto original da
  tarefa.
- Hero com tipografia serifada fina (Instrument Serif), segunda linha em itálico num tom mais claro, pill de badge,
  subtítulo e CTAs "Começar" e "Ver componentes".
- Cards flutuantes levemente rotacionados e com sombra, montados com componentes reais da lib:
  - VSelect aberto
  - VSwitch
  - VBadge e VTag
  - VTabs
  - VBarChart com VSegmentedControl
  - VStatCard
  - VProgress e VButton nas seções de features
- Também na landing:
  - faixa de ecossistema e estatísticas (componentes, exemplos, categorias e tokens, contados pelo gerador)
  - quatro seções de features (motion, temas, acessibilidade, reuso)
  - bloco de instalação com código copiável e footer
- Animações de entrada (rise no hero e reveal por IntersectionObserver) desativadas com `prefers-reduced-motion`.
  Sem JS, o conteúdo continua visível.

### Documentação (`/docs`)
- Layout com sidebar sticky agrupada pelas 10 categorias e campo de filtro na sidebar.
- Busca global com Cmd/Ctrl+K (VCommandPalette) cobrindo guias e componentes. Quando o termo casa com o nome do
  componente, ele vai para o grupo "Melhores correspondências" (ex.: "sel" → VSelect).
- Quatro guias:
  - Introdução
  - Instalação: npm/pnpm/yarn, `style.css` + tokens, registro global ou por componente, Nuxt e Vite
  - Configuração de tema: `data-theme`, `useTheme()`, tema por seção, script anti-flash
  - Customização de estilo: sobrescrita de tokens `--v-*` de cor, raio, espaçamento, tipografia e motion,
    reduced-motion, `setToken`
- Uma página por componente ou composable (111 páginas, geradas por rota dinâmica `[slug]`), com:
  - descrição e snippet de importação
  - playground interativo: controles (select, switch, input, número, JSON) gerados a partir das props tipadas, com
    preview isolado em light/dark e snippet copiável que acompanha os controles
  - exemplos ao vivo a partir das stories do Storybook, cada um com "Ver código"
  - seções de Acessibilidade, Estados e Motion, quando a lib as documenta
  - tabelas de Props, Events e Slots extraídas dos `*.types.ts`
- Páginas mínimas para itens sem story ou tipos, sem inventar props. Todas as 111 páginas têm implementação na lib
  (a partir da 1.0.0-rc.9); `npm run audit:docs` reprova qualquer página sem `.vue`.
- Toggle light/dark global no cabeçalho (sol/lua). A escolha fica na chave `v-theme` e é aplicada antes da primeira
  pintura por um script inline, sem flash.

### Gerador de metadados
`scripts/gen-meta.mjs` lê `/workspace/ui-nova/src` e grava `app/generated/` (índice e um JSON por componente). Ele
extrai:
- componentes, categorias e descrições (catálogo, COMPONENTS.md e JSDoc)
- props com tipos expandidos, defaults e descrições, a partir dos `*.types.ts`
- eventos e slots
- stories (args, templates e render)
- documentação de a11y, estados e motion
- contagem de tokens

Ele roda automaticamente antes de `dev`, `build` e `generate`.

## Estrutura

```
nuxt.config.ts               CSS da lib + site, script anti-flash, runtimeCompiler, cssMinify esbuild
scripts/gen-meta.mjs         gerador de metadados (lê /workspace/ui-nova/src)
scripts/shots.mjs            capturas Playwright (light/dark) com vigia de 2 min por captura
app/
  app.vue                    raiz + paleta de busca
  assets/css/main.css        tokens do site derivados de --v-*, prose, animações, contorno do VTabs pill
  plugins/nova.ts            registro global dos componentes V*
  plugins/0.raf-shim.server.ts  stub de requestAnimationFrame no SSR
  layouts/default.vue        landing
  layouts/docs.vue           header + sidebar + conteúdo
  pages/index.vue            landing
  pages/docs/index.vue       introdução
  pages/docs/instalacao.vue  guia de instalação
  pages/docs/tema.vue        guia de tema
  pages/docs/customizacao.vue  guia de customização
  pages/docs/components/[slug].vue  página de componente
  components/                SiteHeader, DocsSidebar, SearchPalette, Playground, PlaygroundControl,
                             LiveStory, ApiTables, CodeBlock, ThemeToggle, SiteLogo
  composables/               useDocsIndex, useSiteTheme, useSearchOpen
  utils/                     highlight (realce de código), md, snippet, story (renderização das stories)
  generated/                 saída do gerador (não editar à mão)
.shots/                      capturas: landing, docs, busca, vselect, vbutton, vtabs (light e dark) + landing mobile
```

## Como rodar

```bash
cd /workspace/ui-nova-docs
npm install                      # .npmrc usa install-links=true para o file:../ui-nova
npm run dev                      # gera metadados e sobe em http://localhost:3100
npm run build                    # gera metadados e faz o build de produção (.output/)
node .output/server/index.mjs    # serve o build
PLAYWRIGHT_BROWSERS_PATH=/home/box/.cache/ms-playwright timeout 580 node scripts/shots.mjs   # capturas em .shots/
```

No fim desta sessão, o dev server está rodando na porta 3100 via `nohup npm run dev > .dev.log 2>&1 &`.

## Verificação
- `npm run build` passa (build completo em ~2 min 35 s).
- Dev server:
  - Todas as 111 páginas de componente e os guias respondem 200 no SSR.
  - O console do navegador ficou sem erros nem avisos nas capturas (`.shots/console.txt`).
- Capturas com Playwright em light e dark revisadas: landing, /docs, busca aberta, VSelect, VButton, VTabs e landing
  em 390px. Não há rolagem horizontal no mobile (landing, docs, guias e páginas de componente).
- Todo script Playwright tem limite de tempo: vigia interno de 120 s por captura, `timeout` no shell e
  `animations: 'disabled'`. Um script anterior travou ao capturar um elemento com animação contínua.

## Limitações e pendências

### Problemas da lib (rc.4) contornados no site, sem tocar na lib

| Problema | Contorno no site |
|---|---|
| O dist não traz `tokens.css`, `tokens.es.js` nem `index.d.ts`, embora o `package.json` declare `./tokens` e `./tokens.css` | O guia de instalação orienta usar `style.css`, que já contém todos os tokens |
| O `style.css` tem uma media query inválida (`@media(min-width:var(--v-breakpoint-sm))`) que quebra o minificador padrão | `vite.build.cssMinify: 'esbuild'` |
| O `style.css` define uma classe utilitária global `.container` (com `max-width: 0px` em algumas faixas), que conflita com qualquer `.container` de quem usa a lib | O site usa `.site-wrap` |
| `useSpringValue` (VSegmentedControl e outros) chama `requestAnimationFrame` durante o setup e quebra o SSR | Plugin de servidor com stub |
| `useAnchoredOverlay` (VSelect, VSearchField e demais overlays) acessa `window` num watch imediato e quebra o SSR | O VSearchField da sidebar e a paleta de busca ficam em `<ClientOnly>`; nas páginas de componente, playground e exemplos montam só no cliente |
| A variante pill do VTabs tem o indicador com 1px de altura e ignora `--v-tabs-indicator-sy`, então o rótulo ativo (branco) fica sem fundo no tema claro | Correção global no CSS do site (`.v-tabs--pill .v-tabs__indicator` usando as variáveis que o componente já expõe); vale para a landing e para as páginas da documentação |

Essas correções deveriam ser feitas na lib.

### Catálogo e conteúdo
- **Grades novas (1.0.0-rc.9):** VCanvasGrid, VDashboardColumn, VDashboardRow, VSnapGrid, VThumbnailGrid e VWidgetCell
  saíram da especificação e foram implementados na lib. Cada um tem página completa em "Layout e grids", com
  playground, exemplos ao vivo e tabelas de Props, Events e Slots. Não há mais itens planejados.
- **Itens sem stories:** 25 itens (subcomponentes como VToolbarButton e VAccordionItem, além dos composables)
  ganharam página só com descrição e tabelas, quando há tipos.
- **COMPONENTS.md desatualizado:** cita componentes que não existem no código. O gerador prioriza o código-fonte.
- **Stories:** são renderizadas a partir das próprias stories da lib. Alguma story com dependências de runtime
  específicas pode não refletir 100% o Storybook. As revisadas (VSelect, VButton, VTabs) renderizam corretamente.
- **Exemplos de VSelect:** as stories "Near Viewport Bottom" e "In Scroll Container" são altas ou ficam
  praticamente vazias até interagir, porque reproduzem o cenário de posicionamento do painel.

### Comportamentos conhecidos do site
- O VSelect do hero é aberto programaticamente para a vitrine e fecha com um clique fora, como o componente real.
- Em capturas full-page a sidebar sticky aparece cortada; no navegador ela rola normalmente.

### Pendência
- Não houve push (só commits locais, conforme pedido).

DOCS CONCLUÍDA
