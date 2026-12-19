# Landing da Nova UI

Proposta de página inicial com motion. É um site estático: `preview/` abre servindo a pasta, sem build do Nuxt.

Os arquivos usam caminhos relativos (`./nova.css`, `./app.js`). A página funciona na raiz `/` ou em qualquer subpasta, desde que o servidor entregue o conteúdo de `landing/preview/` como índice dessa pasta. Não há `baseURL` do Nuxt.

As fontes ficam em `fonte/`. `preview/` já traz Vue, o CSS/JS da lib e os templates pré-compilados.

```bash
npx serve landing/preview
```
