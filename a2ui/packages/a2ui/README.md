# @vueui-nova/a2ui

Renderer [A2UI v1.0](https://a2ui.org) para a [ui-nova](https://www.npmjs.com/package/vueui-nova-kit) (`vueui-nova-kit`).
O agente descreve a interface em mensagens JSON, e o app desenha essa interface com os componentes `V*` da lib.

- **1.0.0**, estável. Protocolo sobre o [`@a2ui/web_core`](https://www.npmjs.com/package/@a2ui/web_core) 0.15: ele valida as
  mensagens contra o catálogo, guarda surfaces e data model, avalia `@path`, `@call` e `@checks` e monta as actions. Este
  pacote liga isso à reatividade do Vue e renderiza com os componentes `V*`.
- **Catálogo v1 com 77 componentes**: 71 da lib e 6 primitivos (`Text`, `Row`, `Column`, `List`, `Divider`, `Image`), 14 funções e
  o registry de ícones da lib.
- **Conformance**: os casos oficiais da v1.0 (`adapter_conformance`, `actions`, `accessibility`) rodam em `npm test`. O
  resultado fica em `reports/conformance.json` (38 aprovados; 9 não aplicáveis, cada um com o motivo).

## Instalação

```bash
npm i @vueui-nova/a2ui vueui-nova-kit vue
```

`vue` e `vueui-nova-kit` (>= 1.0.0) são peer dependencies: o renderer usa a mesma cópia da lib que o app, inclusive o
registry de ícones (`resolveIconName`). `@a2ui/web_core` entra como dependência (e traz `lit` como dependência dele; o
renderer não importa nada de Lit).

## Uso

```vue
<script setup lang="ts">
import 'vueui-nova-kit/style.css'
import '@vueui-nova/a2ui/style.css'
import { createA2uiRenderer, A2uiSurface } from '@vueui-nova/a2ui'

const renderer = createA2uiRenderer({
  onAction: (env) => agent.send(env), // botões, submits e confirmações voltam ao agente
  onError: (env) => agent.send(env),  // erros de validação também voltam, com path, para o agente se corrigir
})

// SSE/JSONL chegando em pedaços
await renderer.processStream(response.body!.pipeThrough(new TextDecoderStream()))
</script>

<template>
  <A2uiSurface :runtime="renderer" announce />
</template>
```

### Transportes

```ts
import { parseJsonl, connectWebSocket } from '@vueui-nova/a2ui'

for (const env of parseJsonl(text)) renderer.process(env)           // JSONL ou SSE (data: …) já completo
await renderer.processStream(asyncIterableDeStrings)                 // linhas quebradas entre pedaços
const link = connectWebSocket(new WebSocket(url), renderer)          // e use link.send em onAction/onError
```

## API

| Export | Para que serve |
| --- | --- |
| `createA2uiRenderer(options?)` | Cria o renderer (alias: `createA2uiRuntime`). Expõe `process(env \| env[])`, `processStream(iterable)`, `reset()`, `surfaces`, `capabilities()` e `processor` (o `MessageProcessor` do web_core). |
| `A2uiSurface` | Renderiza uma surface (`surface-id`) ou todas as ativas. Props: `runtime`, `surface-id`, `announce` (região `aria-live` que avisa atualizações), `announce-text`, `empty-text`. Devolve o foco ao container quando o elemento focado some. |
| `A2uiSurfaces` | Todas as surfaces ativas, cada uma no seu container. |
| `renderSurface(rt, surface)` | Render de baixo nível, que devolve um VNode. |
| `parseJsonl(text)` · `connectWebSocket(ws, rt)` | Transportes (D5). |
| `rendererCapabilities(options?)` | `supportedCatalogIds` que o cliente anuncia ao agente. |
| `UI_NOVA_CATALOG_ID` · `LEGACY_CATALOG_IDS` | id do catálogo embutido e ids anteriores aceitos. |
| `FUNCTIONS` | Implementações da ui-nova para as funções de formatação (pt-BR) e `openUrl`. As demais funções do catálogo usam a implementação de referência do web_core. |
| `createFunctionImplementation` | Reexportado do web_core, para funções do host (`hostFunctions`). |
| `createUrlPolicy` · `DEFAULT_LIMITS` · `SENSITIVE_COMPONENTS` · `toWire` | Utilitários de segurança e conversão. |

### Opções

| Opção | Padrão | O que faz |
| --- | --- | --- |
| `catalogId` | `UI_NOVA_CATALOG_ID` | id do catálogo ui-nova (D3). |
| `legacyCatalogIds` | `urn:vueui-nova-kit:a2ui:catalog:v1` | ids anteriores ainda aceitos. |
| `compat` | `false` | D4: aceita surfaces do catálogo básico (TextField, CheckBox, ChoicePicker, MultipleChoice, DateTimeInput, Tabs, Modal, Icon) e traduz para a ui-nova. |
| `basicCatalogIds` | id oficial do catálogo básico | ids extras tratados como catálogo básico. |
| `allowSensitive` | `false` | D11: `PasswordInput` e `OtpInput` só renderizam com opt-in; sem ele, viram `error`. |
| `urlPolicy` | só `https:` | `{ allow, allowHttp, allowDataImages }` ou função. `javascript:` nunca passa. Vale para `Image`, links de Markdown e `openUrl`. |
| `onOpenUrl` | — | Chamado quando `openUrl` passa pela política. Sem ele, o renderer nunca navega. |
| `limits` | `DEFAULT_LIMITS` | `maxComponents` 2000, `maxDepth` 64, `maxDataBytes` 1 MB. Excesso gera `error` e a mensagem é descartada. |
| `functions` | — | Sobrescreve implementações de funções do catálogo. |
| `hostFunctions` | — | Funções extras do host (`createFunctionImplementation`), registradas em todos os catálogos. |
| `onLocalFunction` | — | Recebe as actions `functionCall` executadas no cliente (não vão ao agente). |
| `dev` | `false` | Cada nó ganha `data-a2ui-id`, `data-a2ui-type` e `data-a2ui-state` (inspeção e testes). |

## Catálogo, instruções e galeria

```ts
import catalog from '@vueui-nova/a2ui/catalog.json'      // catálogo v1 (JSON Schema A2UI)
import gallery from '@vueui-nova/a2ui/gallery.json'      // uma createSurface por componente
// instruções de sistema para o LLM: @vueui-nova/a2ui/instructions.md
// relatório de conformance: @vueui-nova/a2ui/conformance.json
```

## Comportamento

- **Segurança**: catálogo fechado (componente ou prop fora do catálogo vira `error`); `Text` escapa HTML e aceita só Markdown
  inline; URLs passam pela política; `href`/`to` vindos do agente são descartados; limites anti-abuso; inputs sensíveis com
  opt-in.
- **Estados**: filho que ainda não chegou, tipo desconhecido e referência cíclica viram um placeholder sem espaço no layout,
  com `error` (`UNKNOWN_COMPONENT_TYPE`, `CYCLIC_REFERENCE`) quando cabe.
- **Acessibilidade**: `@accessibility` (`label`, `description`, `live`, `hidden`) vira `aria-*`; `hidden` vale para todos os
  componentes. O web_core 0.15 lê `checks`/`accessibility` e a especificação escreve `@checks`/`@accessibility`: o renderer
  aceita as duas grafias.
- **Datas** viajam como ISO (`YYYY-MM-DD` ou data e hora) e viram `Date` só dentro da lib. **Ícones**, inclusive aninhados em
  itens, saem do registry da lib.
- **SSR**: o snapshot inicial renderiza no servidor; actions são client-only.

## Desenvolvimento

```bash
npm install
npm run build              # dist/ (ES + CJS) + .d.ts + style.css
npm test                   # fumaça do dist + Vitest (componentes, segurança, runtime, SSR, conformance)
npm run test:conformance   # só a conformance oficial
npm pack --dry-run
```

Os arquivos em `src/generated/` e `catalog/` saem do gerador (`ui-nova-a2ui/scripts`, `ui-nova-docs` → `npm run gen:meta`) e não
devem ser editados à mão. Ids de componente seguem UAX #31 (letras, dígitos e `_`).
