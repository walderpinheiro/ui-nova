# Plano: ui-nova como catálogo e renderer A2UI (Vue) + skills para agentes

> Para: Walder · Data: 2026-11-15 · Status: **implementado — `@vueui-nova/a2ui` 1.0.0**. Os lotes
> L0–L7 estão concluídos e as decisões D1–D12 aplicadas (seções 14 e 16). O texto das seções 1–13
> registra a pesquisa e o desenho que levaram à versão 1.0.
> Base: `vueui-nova-kit` 1.0.0-rc.4 (snapshot de leitura `/workspace/ui-nova-build`), doc Nuxt 4
> (`/workspace/ui-nova-docs`, só leitura) e protocolo A2UI **v1.0**.
> Todo o trabalho fica em `/workspace/ui-nova-a2ui`, com commits locais apenas.

## Sumário

- [0. Resumo executivo](#0-resumo-executivo)
- [1. Pesquisa: o protocolo A2UI](#1-pesquisa-o-protocolo-a2ui)
- [2. Pacote e arquitetura do renderer Vue](#2-pacote-e-arquitetura-do-renderer-vue)
- [3. Mapeamento dos 111 componentes](#3-mapeamento-dos-111-componentes)
- [4. Catálogo em JSON Schema (gerado)](#4-catálogo-em-json-schema-gerado)
- [5. Data model e bindings](#5-data-model-e-bindings)
- [6. Actions (eventos de volta para o agente)](#6-actions-eventos-de-volta-para-o-agente)
- [7. Tema e tokens](#7-tema-e-tokens)
- [8. Segurança](#8-segurança)
- [9. Acessibilidade](#9-acessibilidade)
- [10. Testes](#10-testes)
- [11. Exemplo end-to-end](#11-exemplo-end-to-end)
- [12. Skills para agentes](#12-skills-para-agentes)
- [13. Plano da documentação](#13-plano-da-documentação)
- [14. Lotes de implementação (concluídos)](#14-lotes-de-implementação-concluídos)
- [15. Riscos](#15-riscos)
- [16. Decisões (aplicadas)](#16-decisões-aplicadas)
- [17. Achados durante a análise](#17-achados-durante-a-análise)
- [Anexo: o que existe neste repositório](#anexo-o-que-existe-neste-repositório)

---

## 0. Resumo executivo

- **Protocolo-alvo: A2UI v1.0.** É a versão atual: a v0.9/0.9.1 é a anterior e a v0.8 está
  deprecada. A v0.8 tinha `beginRendering`/`surfaceUpdate`/`dataModelUpdate`, que **não** são mais
  o formato atual. Na v1.0 as mensagens são:
  - agente → renderer: `createSurface`, `updateComponents`, `updateDataModel`, `deleteSurface` e
    chamadas de função;
  - renderer → agente: `action`, `error` e chamadas de função.
- **Não existe renderer Vue oficial.** Os oficiais são React, Lit, Angular, Flutter, SwiftUI e
  Compose. Os três web compartilham o núcleo `@a2ui/web_core`, e o projeto publica um *blueprint* de
  "framework adapter" para novas stacks. Solução adotada: um **adapter Vue sobre `@a2ui/web_core`**, num
  pacote separado (**`@vueui-nova/a2ui`**, decisão D1). O núcleo cuida de parsing, validação, data
  model, funções e negociação de versão; nós cuidamos de Vue + ui-nova (validado no L0).
- **Catálogo v1 já gerado de verdade.** O arquivo é `catalog/ui-nova.catalog.schema.json`
  (137 KB), gerado de `ui-nova-docs/app/generated/components/*.json` + `*.types.ts`. Ele valida
  contra o `catalog_definition.json` oficial da v1.0. Conteúdo:
  - **45 componentes**: 39 da lib + 6 primitivos de layout/texto;
  - **14 funções**: as do catálogo básico;
  - **127 ícones**.
- **Divisão dos 111 componentes (final, 1.0.0):** 71 no catálogo v1 (+6 primitivos = 77
  componentes) e 40 fora do catálogo por decisão (shell de app, composables, motion, drag-and-drop,
  upload de arquivo, overlays por coordenada). A tabela completa está na seção 3.
- **5 skills** completas (`skills/*/SKILL.md`). As referências delas são **geradas do código**
  por `scripts/gen-skill-refs.mjs`.
- **3 payloads de exemplo** validados contra os schemas oficiais e o catálogo (`examples/`).
- **Entrega:** L0–L7 concluídos — renderer 1.0.0 sobre `@a2ui/web_core` 0.15, catálogo único v1
  com 77 componentes, testes (componentes, segurança, SSR, runtime e conformance oficial) e doc.

---

## 1. Pesquisa: o protocolo A2UI

**Fonte principal:** o repositório oficial, clonado em 2026-11-13 (HEAD `3ed9601`). O antigo
`google/A2UI` hoje aponta para `a2ui-project/a2ui`.

As URLs abaixo usam a base `https://github.com/a2ui-project/a2ui/blob/main/`, abreviada como
`gh:`. Tudo marcado com ✅ foi lido no código ou na spec. O que está marcado com ⚠️ é **hipótese**.

### 1.1 Versões

| Item | Fonte |
|---|---|
| ✅ v1.0 é a atual, v0.9.1/v0.9 são as anteriores e v0.8 está deprecada | `gh:specification/versions.json` |
| ✅ Spec v1.0 (protocolo completo) | `gh:specification/v1_0/docs/a2ui_protocol.md` · site: https://a2ui.org/specification/v1.0-a2ui/ |
| ✅ O que mudou entre versões | `gh:specification/v1_0/docs/evolution_guide.md` |
| ⚠️ O conteúdo publicado em a2ui.org é idêntico ao do repositório | O site não foi lido ao vivo; as páginas são geradas de `gh:docs/site/src/content/docs/` |

**Mudanças relevantes da v0.8 para a v1.0** (✅ evolution_guide):

- `beginRendering`/`surfaceUpdate` viraram `createSurface`/`updateComponents`.
- A v0.9 introduziu o `createSurface` com `catalogId`.
- A v1.0 removeu `theme` da mensagem.
- A v1.0 adotou chaves reservadas com `@` (`@path`, `@call`, `@checks`, `@accessibility`, `@index`,
  `@metadata`, `@catalogId`).
- A v1.0 passou a exigir IDs no padrão UAX#31.
- Catálogos ganharam `allowedParents`/`allowedChildren` e `instructions`.

### 1.2 Mensagens

Envelope: `{"version": "1.0", "<tipo>": {...}}`. Schemas em
`gh:specification/v1_0/json/agent_to_renderer.json` e `.../renderer_to_agent.json`.

| Direção | Mensagem | Campos principais |
|---|---|---|
| agente → renderer | `createSurface` | `surfaceId`, `catalogId`, `components` (lista **plana**, um com `id: "root"`), `dataModel`, `sendDataModel` |
| | `updateComponents` | `surfaceId`, `components`: substitui ou adiciona por `id` |
| | `updateDataModel` | `surfaceId`, `path` (JSON Pointer), `value` (`null` remove) |
| | `deleteSurface` | `surfaceId` |
| | `callRendererFunction` / `agentFunctionResponse` | RPC de funções (`gh:specification/v1_0/docs/a2ui_custom_functions.md`) |
| renderer → agente | `action` | `name`, `surfaceId`, `sourceComponentId`, `timestamp`, `userMessage?`, `context` |
| | `error` | `code` (`VALIDATION_FAILED`, `INTEGRITY_ERROR`, `INVALID_FUNCTION_CALL`, `UNALLOWED_PARENT`, `UNALLOWED_CHILD`, `EXPRESSION_ERROR`), `message`, `surfaceId`, `path` |
| | `callAgentFunction` / `rendererFunctionResponse` | RPC no sentido inverso |

Capacidades do renderer ficam em `a2uiRendererCapabilities` (✅ `a2ui_protocol.md:1628`) e incluem
os catálogos suportados. O agente escolhe o catálogo a partir delas.

### 1.3 Catálogo

| Item | Fonte |
|---|---|
| ✅ Metaschema do catálogo | `gh:specification/v1_0/json/catalog_definition.json` |
| ✅ Tipos comuns (`DynamicString`, `ChildList`, `Action`, `CheckRule`…) | `gh:specification/v1_0/json/common_types.json` |
| ✅ Catálogo básico (18 componentes, 14 funções) | `gh:catalogs/basic/v1/catalog.json` |
| ✅ Conceito de catálogo e como definir um próprio | `gh:docs/site/src/content/docs/concepts/catalogs.mdx`, `.../guides/defining-a-catalog.mdx` |

**Estrutura do catálogo** (✅ catalog_definition):

- campos: `catalogId`, `components` (JSON Schema por componente), `functions`, `instructions`
  (Markdown para o LLM), `allowedParents`/`allowedChildren`;
- o catálogo deve ser **autocontido**: a conformance `catalog.yaml` tem um teste `selfContained`.

### 1.4 Data binding e funções

Fontes: ✅ `gh:docs/site/src/content/docs/concepts/data-binding.mdx`,
`.../concepts/actions-and-functions.mdx` e `a2ui_protocol.md`.

- **Valor dinâmico:** literal, `{"@path": "/json/pointer"}` ou `{"@call": "fn", "args": {...}}`.
- **Template de lista:** `children: {"componentId": "...", "path": "/lista"}`. Dentro do item os
  paths são relativos e `@index` dá a posição.
- **Inputs:** escrevem no data model **local**. O agente só recebe valores quando uma `action`
  dispara (via `context`) ou, com `sendDataModel: true`, junto das mensagens.
- **Validação:** `@checks` é uma lista de `{condition, message}`. Se um botão tem checks que falham,
  ele fica desabilitado.
- **Funções do catálogo básico:** `required`, `regex`, `length`, `numeric`, `email`,
  `formatString`, `formatNumber`, `formatCurrency`, `formatDate`, `pluralize`, `openUrl`, `and`,
  `or`, `not`. O `openUrl` exige ativação do usuário.

### 1.5 Transporte

| Item | Fonte |
|---|---|
| ✅ A2UI é agnóstico de transporte; a doc cita AG-UI, A2A, MCP e WebSockets | `gh:docs/site/src/content/docs/concepts/overview.mdx` (linhas 15 e 345), `.../guides/agent-integration.mdx` |
| ✅ Extensão A2A (`https://a2ui.org/a2a-extension/a2ui/v1.0`) | `gh:specification/v1_0/extensions/a2a/docs/a2ui_extension_specification.md` |
| ✅ A2UI sobre MCP e MCP Apps | `gh:docs/site/src/content/docs/guides/a2ui-over-mcp.mdx`, `.../guides/a2ui-in-mcp-apps.mdx` |
| ✅ MIME `application/a2ui+json` | evolution_guide, extensão A2A, guia MCP Apps |
| ⚠️ SSE "puro" como transporte | Não há spec dedicada. Funciona como JSONL de envelopes, mas isso é convenção nossa, não do protocolo. |

### 1.6 Renderers existentes e como fazer um custom

| Item | Fonte |
|---|---|
| ✅ Lista de renderers (oficiais e da comunidade) | `gh:docs/site/src/content/docs/ecosystem/renderers.mdx` |
| ✅ TypeScript oficiais: `@a2ui/react` 0.15.0, `@a2ui/lit` 0.15.0, `@a2ui/angular` 0.14.0, todos sobre `@a2ui/web_core` 0.15.0 | `gh:typescript/renderers/*/package.json`, `gh:typescript/core/web_core/package.json` |
| ✅ `@a2ui/markdown-it` 0.2.2 (markdown-it + DOMPurify) | `gh:typescript/renderers/markdown-it/package.json` |
| ✅ Flutter, SwiftUI e Compose são oficiais (fora do escopo web) | renderers.mdx |
| ✅ **Vue: não existe oficial.** Comunidade: `shawnwang15/a2ui-vue` (v0.8/v0.9.x) e `vercel-labs/json-render` (adapter A2UI) | renderers.mdx |
| ✅ Blueprint oficial de framework adapter | `gh:blueprints/modules/a2ui_framework_adapter.blueprint.md` |
| ✅ Conformance suite em YAML (`adapter_conformance`, `accessibility`, `validator_v1_0`, `functions`, `data_model`, `node_resolution`, `error_responses`, `catalog`…) | `gh:conformance/core/` |
| ✅ Guia de integração no cliente | `gh:docs/site/src/content/docs/guides/client-integration.mdx` |
| ✅ Skill oficial de A2UI (referência de formato) | `gh:skills/a2ui/SKILL.md` |
| ✅ O SDK de agente "gera skills, system prompt e exemplos a partir do catálogo" | `gh:docs/site/src/content/docs/concepts/sdks.mdx:46` |

**O que o blueprint define** (✅ seções 1–7):

- O adapter integra via `SurfaceModel` e a **Node API** (`NodeResolver`/`ComponentNode`).
- O Core faz versão, validação, data model, funções e checks, e **não deve ser reimplementado**.
- O adapter faz:
  - `Surface`, a visão de uma surface;
  - `ComponentImplementation`, o mapeamento componente → widget;
  - fallbacks para componente desconhecido ou erro;
  - `NodeView`, o despacho por nó;
  - ciclo de vida e destruição;
  - testes e uma galeria.

**Pontos verificados no `web_core`:**

- ✅ Expõe os subpaths `./catalog`, `./state`, `./processing`, `./resolution`, `./rendering`,
  `./validation`, `./reactivity`, `./expressions`, `./adapters` e `./rpc`.
- ✅ Dependências: `lit`, `@lit/context`, `@preact/signals-core`, `zod`, `zod-to-json-schema`,
  `validate-color`.
- ✅ A reatividade é plugável: `setSignalImplementation()` em `src/reactivity/signals.ts`. O
  renderer **Angular** já usa isso para ligar os signals do Angular
  (`gh:typescript/renderers/angular/src/core/reactivity.ts`). É o precedente direto para ligar
  `ref`/`computed`/`effect` do Vue.

**Hipóteses a validar no spike L0:**

- ⚠️ Importar só os subpaths de core evita carregar `lit` em runtime. Os imports de lit aparecem
  apenas em `src/universal/*`, mas o pacote declara lit como dependência.
- ⚠️ `setSignalImplementation` é **global por módulo**. Dois renderers diferentes na mesma página
  (ex.: Vue e Lit) entrariam em conflito; a doc com playground não tem esse caso.

---

## 2. Pacote e arquitetura do renderer Vue

### 2.1 Pacote

**Recomendação: `@vueui-nova/a2ui`**, um pacote separado com:

- peers: `vue ^3.3`, `vueui-nova-kit ^1`;
- dependência: `@a2ui/web_core` (versão exata).

**Por que não `vueui-nova-kit/a2ui`:** um subpath export obrigaria a lib a declarar `web_core`,
`zod` e signals como dependências, ou como optional peers frágeis. O A2UI também tem ciclo de
versão próprio (0.x, com muita mudança), que não deve travar releases da lib.

**Contra:** é mais um pacote para publicar. Decisão D1.

**Onde fica o código:** neste repositório (`/workspace/ui-nova-a2ui`) ou como workspace no repo da
ui-nova. Recomendo começar aqui e migrar para monorepo se a lib virar um. O catálogo é **artefato
do build** deste pacote (`dist/catalog.json`) e é exportado como `@vueui-nova/a2ui/catalog.json`.

### 2.2 Arquitetura

```
                transporte (host decide: A2A, AG-UI, MCP, WebSocket, SSE/JSONL)
                        │ envelopes JSON                       ▲ action / error
                        ▼                                      │
┌─────────────────────────────── @vueui-nova/a2ui ─────────────┴───────────────────┐
│  createA2uiRenderer(opts)                                                       │
│   ├─ MessageProcessor (web_core) ── valida envelope + catálogo (zod) ──► error  │
│   ├─ SurfaceGroupModel / SurfaceModel (web_core): componentes, data model,       │
│   │    @checks, funções (catálogo básico + custom), negociação de versão        │
│   ├─ VueSignals: setSignalImplementation → ref/computed/effect do Vue (L0)      │
│   ├─ ActionDispatcher: monta {name, surfaceId, sourceComponentId, timestamp,    │
│   │    context resolvido} → opts.onAction ; erros → opts.onError                 │
│   ├─ UrlPolicy: allowlist para openUrl / Image.src / links Markdown             │
│   └─ registry: nome A2UI → ComponentImplementation Vue                           │
│                                                                                  │
│  <A2uiSurface :renderer surface-id>  ──►  <A2uiNode :node>  (NodeView)          │
│        │                                     │ resolve props/bindings/children  │
│        │                                     ▼                                  │
│        │                        adapters/*.ts (1 por componente do catálogo)    │
│        │                        props A2UI → props V*; bind → v-model;          │
│        │                        eventos V* → action; @accessibility → aria-*    │
│        ▼                                     ▼                                  │
│   <A2uiFallback> (componente desconhecido / erro de nó, sem HTML do agente)     │
└──────────────────────────────────────────────┬──────────────────────────────────┘
                                               ▼
                              vueui-nova-kit (V*), tokens --v-*, tema do host
```

**Responsabilidades por módulo:**

| Módulo | Responsabilidade | Dono |
|---|---|---|
| `processing` | Parse, validação de envelope, aplicação das mensagens, erros com `path` | web_core |
| `state` | Surfaces, componentes por id, data model (JSON Pointer), templates | web_core |
| `expressions` / funções | `@path`, `@call`, `@checks`, funções do catálogo básico | web_core |
| `reactivity` (bridge) | Signals → reatividade Vue, sem cópia de dados | nosso |
| `components/A2uiSurface.vue`, `A2uiNode.vue` | Montagem, despacho por nó, `key` por id, teardown | nosso |
| `adapters/*` | 45 adapters (39 V* + 6 primitivos) | nosso |
| `catalog/` | Schema gerado + `Catalog` web_core construído a partir dele | nosso (gerado) |
| `actions.ts`, `url-policy.ts`, `a11y.ts` | Ações, política de URL, mapeamento de `@accessibility` | nosso |
| `transports/` (opcional) | Helpers: `fromJsonl(stream)`, `fromWebSocket(ws)`; A2A/AG-UI ficam com o host | nosso, fino |

**Alternativa (D2): núcleo próprio,** sem `web_core`.

- Prós: bundle menor, nada de lit/preact/zod e controle total.
- Contras: reimplementar parser, validador, data model, funções e checks, além de perseguir a
  conformance a cada versão.
- Estimativa: **+10–15 dias** sobre o plano.

Só vale se o spike L0 reprovar o `web_core` (bundle inaceitável, lit inevitável ou API instável
demais).

### 2.3 API pública

```ts
import { createA2uiRenderer } from '@vueui-nova/a2ui'

const renderer = createA2uiRenderer({
  compat: true,                           // aceita também o catálogo básico (D4)
  onAction: (msg) => transport.send(msg), // envelope {version:'1.0', action:{...}}
  onError:  (msg) => transport.send(msg),
  urlPolicy: { allow: [/^https:\/\/(.+\.)?empresa\.com\//] },
  onOpenUrl: (url) => window.open(url, '_blank', 'noopener'),
  hostFunctions: [/* createFunctionImplementation(...) do host (opcional) */],
})

transport.onMessage((env) => renderer.process(env))   // ou await renderer.processStream(asyncIterable)
renderer.capabilities()                                // a2uiClientCapabilities para o agente
```

```vue
<A2uiSurface :runtime="renderer" surface-id="chamado_7f3a" announce />
<!-- ou <A2uiSurfaces :runtime="renderer" /> para renderizar todas as surfaces ativas -->
```

**Outros detalhes da API:**

- Nuxt: registre o renderer num plugin ou composable; os componentes vêm do próprio pacote.
- SSR: o snapshot inicial renderiza no servidor (`renderToString`), e as actions são client-only.
- Integração avançada: `renderer.processor` expõe o `MessageProcessor` do `web_core`.

---

## 3. Mapeamento dos 111 componentes

**Critérios** (decisões em `scripts/catalog.config.mjs`, a única fonte manual do gerador). A divisão
é final: não há ondas posteriores.

- **v1:** serializável e útil para agentes. Componentes compostos (ranges, overlays com gatilho,
  menus) entram com bind múltiplo (`extraBinds`); inputs sensíveis entram com opt-in do host (D11).
- **fora:** shell de app, composables, módulos de motion e componentes cuja interação não cabe no
  protocolo (drag-and-drop, upload de arquivo, menus por coordenada x/y). Cada linha traz o motivo.

| Onda | Qtde |
|---|---:|
| **v1** (no catálogo gerado) | 71 (+6 primitivos do adapter = 77) |
| fora | 40 |
| **Total ui-nova** | **111** |

**Primitivos do adapter:** `Text`, `Row`, `Column`, `List`, `Divider` e `Image`. Não há V*
equivalente direto. Eles são implementados com tokens, para compatibilidade com o vocabulário do
catálogo básico. `Text` usa a escala tipográfica da lib e Markdown seguro.

**Origem da tabela abaixo:** cópia de `skills/ui-nova-a2ui/references/mapeamento-111.md`, gerado por
`scripts/gen-skill-refs.mjs`. A coluna "Equivalente no catálogo básico" alimenta a camada de
compatibilidade (D4).

| # | ui-nova | Categoria | Onda | Nome A2UI | Equivalente no catálogo básico | Observação |
|---:|---|---|---|---|---|---|
| 1 | `VActionList` | acoes | **v1** | `ActionList` | — | Itens viram actions; `href` dos itens é descartado pelo renderer. |
| 2 | `VButton` | acoes | **v1** | `Button` | Button |  |
| 3 | `VDateTile` | dados | **v1** | `DateTile` | — |  |
| 4 | `VDescriptionList` | dados | **v1** | `DescriptionList` | — |  |
| 5 | `VDiffStat` | dados | **v1** | `DiffStat` | — |  |
| 6 | `VTable` | dados | **v1** | `Table` | List (template) — sem equivalente direto | Somente leitura + row-click; paginação pelo componente Pagination ligado ao mesmo data model. |
| 7 | `VTimeline` | dados | **v1** | `Timeline` | — |  |
| 8 | `VAlert` | feedback | **v1** | `Alert` | — |  |
| 9 | `VBanner` | feedback | **v1** | `Banner` | — |  |
| 10 | `VEmptyState` | feedback | **v1** | `EmptyState` | — |  |
| 11 | `VNotificationItem` | feedback | **v1** | `NotificationItem` | — |  |
| 12 | `VProgress` | feedback | **v1** | `Progress` | — |  |
| 13 | `VSkeleton` | feedback | **v1** | `Skeleton` | — |  |
| 14 | `VSpinner` | feedback | **v1** | `Spinner` | — |  |
| 15 | `VStatusMark` | feedback | **v1** | `StatusMark` | — |  |
| 16 | `VToast` | feedback | **v1** | `Toast` | — | Aviso efêmero dentro da surface; fecha sozinho após `duration`. |
| 17 | `VCheckbox` | formularios | **v1** | `Checkbox` | CheckBox |  |
| 18 | `VNumberInput` | formularios | **v1** | `NumberInput` | TextField (variant number) |  |
| 19 | `VOtpInput` | formularios | **v1** | `OtpInput` | — | Input sensível (D11): só renderiza com `allowSensitive: true` no host. |
| 20 | `VPasswordInput` | formularios | **v1** | `PasswordInput` | — | Input sensível (D11): só renderiza com `allowSensitive: true` no host; sem isso vira fallback + error. |
| 21 | `VRadioGroup` | formularios | **v1** | `RadioGroup` | ChoicePicker / MultipleChoice (1 seleção) |  |
| 22 | `VSearchField` | formularios | **v1** | `SearchField` | — | Sugestões vêm do data model; o agente atualiza `suggestions` em resposta a `searchAction`. |
| 23 | `VSlider` | formularios | **v1** | `Slider` | Slider |  |
| 24 | `VSwitch` | formularios | **v1** | `Switch` | CheckBox |  |
| 25 | `VTagInput` | formularios | **v1** | `TagInput` | — | `validateTag` (função) fica fora do fio; use `maxTags`, `allowDuplicates` e `@checks`. |
| 26 | `VTextarea` | formularios | **v1** | `Textarea` | TextField (variant longText) |  |
| 27 | `VTextInput` | formularios | **v1** | `TextInput` | TextField |  |
| 28 | `VBadge` | fundamentos | **v1** | `Badge` | — |  |
| 29 | `VIcon` | fundamentos | **v1** | `Icon` | Icon | Prop `icon` (mesmo nome usado nos demais componentes da ui-nova; no catálogo básico é `name`) — string do registry central de ícones keyline. |
| 30 | `VKbd` | fundamentos | **v1** | `Kbd` | — |  |
| 31 | `VTag` | fundamentos | **v1** | `Tag` | — |  |
| 32 | `VBarChart` | graficos | **v1** | `BarChart` | — |  |
| 33 | `VBarList` | graficos | **v1** | `BarList` | — |  |
| 34 | `VFlowPath` | graficos | **v1** | `FlowPath` | — |  |
| 35 | `VFunnelChart` | graficos | **v1** | `FunnelChart` | — |  |
| 36 | `VStatCard` | graficos | **v1** | `StatCard` | — |  |
| 37 | `VAgentChip` | ia | **v1** | `AgentChip` | — |  |
| 38 | `VThoughtLine` | ia | **v1** | `ThoughtLine` | — |  |
| 39 | `VAutoLayoutGrid` | layout | **v1** | `AutoLayoutGrid` | — |  |
| 40 | `VAutoLayoutGridItem` | layout | **v1** | `AutoLayoutGridItem` | — |  |
| 41 | `VCardGrid` | layout | **v1** | `CardGrid` | Row/Column (wrap) |  |
| 42 | `VDashboardColumn` | layout | **v1** | `DashboardColumn` | Column | Coluna que empilha widgets (`children`). Redimensionar e arrastar são gestos do host e ficam fora do fio; `collapsed` liga ao data model com `variant: "collapsible"`. |
| 43 | `VDashboardRow` | layout | **v1** | `DashboardRow` | Row | Fileira de seção: `title`/`subtitle` à esquerda, `children` no meio e `actions` (ids) à direita; `wrap` quebra em telas pequenas. |
| 44 | `VMasonryGrid` | layout | **v1** | `MasonryGrid` | — |  |
| 45 | `VMasonryItem` | layout | **v1** | `MasonryItem` | — |  |
| 46 | `VThumbnailGrid` | layout | **v1** | `ThumbnailGrid` | — | `items[].src` passa pela política de URL do host (só https por padrão); `selected` é a lista de ids ligada ao data model. |
| 47 | `VWidgetCell` | layout | **v1** | `WidgetCell` | — | Célula de dashboard: KPI (`value`/`delta`), lista (`items`), CTA (`actionLabel` → `action`) ou placeholder (`addAction`). Navegação só por action (`footerAction`), nunca por href. |
| 48 | `VAvatar` | midia | **v1** | `Avatar` | — |  |
| 49 | `VGroupAvatar` | midia | **v1** | `GroupAvatar` | — |  |
| 50 | `VImageGallery` | midia | **v1** | `ImageGallery` | — | URLs passam pela política de URL do host (só https por padrão). |
| 51 | `VBreadcrumb` | navegacao | **v1** | `Breadcrumb` | — | Navegação só por action: o renderer descarta `href`/`to` dos itens. |
| 52 | `VPagination` | navegacao | **v1** | `Pagination` | — |  |
| 53 | `VStepper` | navegacao | **v1** | `Stepper` | — |  |
| 54 | `VTabs` | navegacao | **v1** | `Tabs` | Tabs | `items` é derivado de `tabs[].{value,label,icon}`; o slot default renderiza o `child` da aba ativa. |
| 55 | `VTreeNavigation` | navegacao | **v1** | `TreeNavigation` | — | Árvore completa no fio; `loadChildren` (função) fica fora. |
| 56 | `VDialog` | overlays | **v1** | `Modal` | Modal |  |
| 57 | `VDrawer` | overlays | **v1** | `Drawer` | — | Overlay lateral com o mesmo modelo do Modal. |
| 58 | `VSheet` | overlays | **v1** | `Sheet` | — | Overlay lateral com o mesmo modelo do Modal. |
| 59 | `VTooltip` | overlays | **v1** | `Tooltip` | — | Envolve um filho (`child`) com `content` textual. |
| 60 | `VColorPicker` | selecao | **v1** | `ColorPicker` | — | O valor é o dado escolhido pelo usuário (hex); cores de apresentação continuam só por token (D8). |
| 61 | `VDatePicker` | selecao | **v1** | `DatePicker` | DateTimeInput (enableDate) |  |
| 62 | `VDateRangePicker` | selecao | **v1** | `DateRangePicker` | — | Valor `{start, end}` em ISO 8601 no fio; o renderer converte para Date e de volta. |
| 63 | `VDropdownMenu` | selecao | **v1** | `DropdownMenu` | — | O gatilho é o botão da própria lib (`label`/`icon`); cada item escolhido dispara `selectAction`. |
| 64 | `VSegmentedControl` | selecao | **v1** | `SegmentedControl` | ChoicePicker (chips) |  |
| 65 | `VSelect` | selecao | **v1** | `Select` | ChoicePicker / MultipleChoice (1 seleção) |  |
| 66 | `VTimeRange` | selecao | **v1** | `TimeRange` | — | Dois valores ligados: `start` e `end` (HH:mm). |
| 67 | `VAccordion` | superficies | **v1** | `Accordion` | — |  |
| 68 | `VAccordionItem` | superficies | **v1** | `AccordionItem` | — | Só é válido como filho de Accordion. |
| 69 | `VCard` | superficies | **v1** | `Card` | Card |  |
| 70 | `VPanel` | superficies | **v1** | `Panel` | — |  |
| 71 | `VSection` | superficies | **v1** | `Section` | Column |  |
| 72 | `VSwipeRow` | acoes | **fora** | — | — | Gesto de swipe da UI do host; numa surface as ações viram Buttons. |
| 73 | `VToolbar` | acoes | **fora** | — | — | Ferramentas de editor do host. |
| 74 | `VToolbarButton` | acoes | **fora** | — | — | Subparte do VToolbar. |
| 75 | `VToolbarDivider` | acoes | **fora** | — | — | Subparte do VToolbar. |
| 76 | `VToolbarGroup` | acoes | **fora** | — | — | Subparte do VToolbar. |
| 77 | `VToolbarSpacer` | acoes | **fora** | — | — | Subparte do VToolbar. |
| 78 | `gestures` | composables | **fora** | — | — | Módulo JS (motion). |
| 79 | `springs` | composables | **fora** | — | — | Módulo JS (motion). |
| 80 | `useAudioRecorder` | composables | **fora** | — | — | Composable. |
| 81 | `usePointerDrag` | composables | **fora** | — | — | Composable. |
| 82 | `useReducedMotion` | composables | **fora** | — | — | Composable — usado PELO renderer para respeitar prefers-reduced-motion. |
| 83 | `useSpringValue` | composables | **fora** | — | — | Composable. |
| 84 | `useTheme` | composables | **fora** | — | — | Composable — usado PELO renderer para aplicar o tema da surface. |
| 85 | `useWarmTooltipGroup` | composables | **fora** | — | — | Composable. |
| 86 | `VFilterBar` | dados | **fora** | — | — | Barra de filtros da aplicação; numa surface, SearchField + Select + DateRangePicker compõem o mesmo resultado. |
| 87 | `VGroupedTable` | dados | **fora** | — | — | Cada coluna tem slot próprio (template por célula); numa surface o Table com rows cobre o caso. |
| 88 | `VKanbanBoard` | dados | **fora** | — | — | Arrastar e soltar com estado otimista é UI de aplicação, não conteúdo declarativo de surface. |
| 89 | `VNotificationCenter` | feedback | **fora** | — | — | Feature global do host. |
| 90 | `VToastStack` | feedback | **fora** | — | — | Container global do host. |
| 91 | `VFileUpload` | formularios | **fora** | — | — | Arquivo (File) não é JSON: o upload é do host, que entrega ao agente só a referência (URL/id) por action. |
| 92 | `VAudioRecorder` | ia | **fora** | — | — | Exige microfone e fluxo de mídia; não é UI declarativa. |
| 93 | `VPromptBar` | ia | **fora** | — | — | É o input do chat do host, não conteúdo de surface. |
| 94 | `VAppShell` | layout | **fora** | — | — | Shell de app. |
| 95 | `VCanvasGrid` | layout | **fora** | — | — | Editor visual com pan, zoom e arrastar objetos: é gesto do host, não conteúdo de surface (mesmo critério do VDashboardWidgetGrid). |
| 96 | `VDashboardWidget` | layout | **fora** | — | — | Subparte do VDashboardWidgetGrid. |
| 97 | `VDashboardWidgetGrid` | layout | **fora** | — | — | Editor de dashboard com arrastar e redimensionar; numa surface CardGrid + StatCard cobrem o caso. |
| 98 | `VResizablePanel` | layout | **fora** | — | — | Layout do host. |
| 99 | `VSnapGrid` | layout | **fora** | — | — | Canvas de construção com arrastar e redimensionar por ponteiro: gesto do host, não conteúdo de surface. |
| 100 | `VSplitView` | layout | **fora** | — | — | Layout do host. |
| 101 | `VBottomUtilityBar` | navegacao | **fora** | — | — | Shell de app (fixed/safe-area). |
| 102 | `VCommandItem` | navegacao | **fora** | — | — | Subparte do VCommandPalette. |
| 103 | `VCommandPalette` | navegacao | **fora** | — | — | Feature global do host (Cmd+K). |
| 104 | `VNavItem` | navegacao | **fora** | — | — | Subparte de navegação do shell. |
| 105 | `VSidebar` | navegacao | **fora** | — | — | Shell de app. |
| 106 | `VTopBar` | navegacao | **fora** | — | — | Shell de app. |
| 107 | `VContextMenu` | overlays | **fora** | — | — | Abre nas coordenadas do clique direito sobre a UI do host; numa surface o DropdownMenu cobre o caso. |
| 108 | `VPopover` | overlays | **fora** | — | — | Ancorado a um gatilho arbitrário; Tooltip e DropdownMenu cobrem os casos de surface. |
| 109 | `VMenuBar` | selecao | **fora** | — | — | Shell de app. |
| 110 | `VInspectorPanel` | superficies | **fora** | — | — | Painel de editor do host. |
| 111 | `VWindow` | superficies | **fora** | — | — | Janela estilo desktop do host. |

---

## 4. Catálogo em JSON Schema (gerado)

### 4.1 Pipeline

```
ui-nova-docs/app/generated/components/*.json   (props/eventos/slots extraídos do código pela doc)
ui-nova-build/src/components/**/*.types.ts      (tipos literais, enums, IconName)
scripts/catalog.config.mjs                       (só DECISÕES: onda, nome, bind, actions, slots→children, exclusões)
catalog/vendor/basic-functions.v1_0.json         (funções do catálogo básico, cópia com LICENSE/NOTICE)
        │
        ▼  node scripts/gen-catalog.mjs   (--check no CI: falha se o arquivo commitado divergir)
catalog/ui-nova.catalog.schema.json  +  catalog/generation-report.json
        │
        ▼  node scripts/gen-skill-refs.mjs
skills/*/references/*.md, skills/ui-nova-a2ui/{assets,examples}/
        │
        ▼  python3 scripts/validate-payloads.py
valida catálogo × catalog_definition.json v1.0 e examples/*.a2ui.json × agent_to_renderer.json + catálogo + regras semânticas
```

**Estado atual** (rodado nesta sessão):

- 45 componentes, 14 funções e 127 ícones.
- 0 props excluídas por não serem serializáveis.
- Props excluídas por decisão estão listadas por componente em `generation-report.json`: `motion`,
  `dataTestId`, ids de DOM, `teleport`, `modelValue` (que vira `value` ligado) e `ariaLabel` (que
  vira `@accessibility.label`).

### 4.2 Decisões de modelagem

1. **Nome A2UI = nome sem o `V`**, exceto `VDialog→Modal`, para casar com o catálogo básico.
2. **Valor ligado:** `modelValue` vira a prop `value` (ou `open`/`expanded`) aceitando
   `DynamicValue` com `@path`. A escrita é local, como na spec.
3. **Slots → filhos:**
   - slot default de container vira `child` ou `children` (`ChildList`, que aceita template);
   - slots de texto viram prop `label`/`text`;
   - slots nomeados viram props de id (ex.: `Card.header`, `Card.footer`).
4. **Eventos → actions:** um evento primário vira `action`. Os demais ganham nomes próprios:
   `confirmAction`, `cancelAction`, `dismissAction`, `removeAction`, `retryAction`, `rowAction`,
   `rowMenuAction`, `selectAction`, `stepAction`.
   - **Não** há action de `change` em inputs: o agente lê o valor no `context` da action de envio
     (D9).
5. **Ícones:** toda prop de ícone é `$ref: #/$defs/IconName`, um enum dos 127 nomes do registry
   keyline. Nunca SVG ou URL.
6. **Hierarquia:** `AccordionItem` tem `allowedParents: ["Accordion"]`, e `Accordion` tem
   `allowedChildren`.
7. **`@checks`** em todos os inputs e em `Button` (`checkable`, como no básico).
8. **`instructions`** (`catalog/instructions.md`, 11 diretrizes) vão embutidas no catálogo para o
   LLM.
9. **Tipos vindos de demo:** `Table.rows` tem `additionalProperties: true`, porque a lib tipa as
   linhas como genéricas (D10).

### 4.3 CI proposto

```bash
node scripts/gen-catalog.mjs --check && node scripts/gen-skill-refs.mjs --check && python3 scripts/validate-payloads.py
```

- O `--check` do `gen-skill-refs` é um item do L5.
- Gatilho: rodar no CI da lib quando `components/*.json` mudar (é o caso que quebra o catálogo).

---

## 5. Data model e bindings

**Leitura:** fica com o `web_core`, que resolve JSON Pointer, `@path` absoluto ou relativo dentro
de template, `@call` e `@index`. O bridge de signals torna cada valor resolvido reativo no Vue.

**Escrita** (inputs): o adapter recebe o binding e gera `modelValue` +
`onUpdate:modelValue → setValue(path, v)` local.

| Componente | Prop ligada | Tipo no data model |
|---|---|---|
| TextInput, Textarea | `value` | string |
| NumberInput, Slider | `value` | number |
| Select, RadioGroup, SegmentedControl, Tabs, Stepper | `value` | string (Stepper: number) |
| Checkbox, Switch | `value` | boolean |
| DatePicker | `value` | string ISO `YYYY-MM-DD` (o adapter converte) |
| Modal | `open` | boolean |
| Panel | `expanded` | boolean |
| Accordion | `value` | string[] (itens abertos) |

**Regras:**

- Binding para um path inexistente cria o valor na primeira escrita.
- Tipo incompatível gera `error` `EXPRESSION_ERROR` e o adapter mostra o valor vazio.
- `sendDataModel: true` é respeitado pelo `web_core`: o data model segue junto das actions.
  - Recomendação nas skills: preferir `context` explícito, que é menor e mais previsível.
- **Templates** (`List`, `Table`, `CardGrid`, `Timeline`…):
  - `key` do Vue = `componentId + índice` (ou campo `id` do item, se houver);
  - `updateDataModel` com `null` remove o item, e o Vue reconcilia.
- **Componentes órfãos:** `updateComponents` não remove ids que deixaram de ser referenciados. Não
  existe `deleteComponents`. Por isso o renderer só monta o que é alcançável a partir de `root`, e
  o validador local avisa sobre órfãos (risco R6).

---

## 6. Actions (eventos de volta para o agente)

**Fluxo:**

1. O usuário interage com um V*; por exemplo, `VButton @click`.
2. O adapter chama `dispatch(actionProp, node)`.
3. O `web_core` resolve o `context` (`@path`/`@call`) e checa `@checks` do componente. Se algum
   falha, a ação não sai.
4. Sai a mensagem:

```json
{ "version": "1.0", "action": { "name": "chamado.enviar", "surfaceId": "chamado-7f3a",
  "sourceComponentId": "enviar", "timestamp": "2026-11-15T13:02:11.120Z",
  "context": { "email": "ana@example.com", "assunto": "VPN" } } }
```

**Regras:**

- **Ativação do usuário:** só eventos de interação real disparam action (✅ blueprint §3, "Actions,
  user activation"). `openUrl` também exige ativação e passa pela `UrlPolicy`.
- **Estado de envio:** o renderer expõe `pending` por componente. O adapter de `Button` usa o
  `loading` da lib entre a action e a próxima mensagem do agente, com timeout configurável. Isso não
  está na spec: é UX nossa e fica como opção.
- **Actions nomeadas:** cada uma vem de um evento real do V*:
  - `Modal.confirmAction`/`cancelAction`;
  - `Alert.dismissAction`;
  - `Tag.removeAction`;
  - `EmptyState.action`;
  - `Table.rowAction`/`rowMenuAction`;
  - `Stepper.stepAction`;
  - `AgentChip.retryAction`.
- **Eventos internos que ficam no cliente:** focus, hover, abrir menu e ordenar tabela.
- **Erros** (`VALIDATION_FAILED` etc.) vão para `onError`, com `path` apontando o componente ou
  campo. A surface continua de pé: o nó com problema vira `<A2uiFallback>`.

---

## 7. Tema e tokens

- **A v1.0 não tem `theme` na mensagem** (✅ evolution_guide). A surface **herda o tema do host**:
  `data-theme` ou `.v-theme-*` + `useTheme`.
  - O renderer **não** chama `useTheme` e não escreve no `<html>`.
  - Ele só monta dentro do escopo existente. Opcionalmente aceita a prop `theme` em `<A2uiSurface>`
    para forçar `.v-theme-dark` numa subárvore.
- **Payload nunca carrega cor, fonte ou CSS.** No catálogo, cor é sempre enum semântico (`tone`,
  `variant`, `intent`).
- **Props de cor livre da lib:** `Badge.dotColor`, `StatCard.stats[].color`, `BarList.items[].color`.
  - Opção A: viram enum de token (`primary|success|warning|danger|info|neutral`), e o adapter
    converte para `var(--v-color-*)`.
  - Opção B: ficam excluídas.
  - Hoje o gerador as deixa como string. **D8** decide, e o L1 ajusta o config.
- **Primitivos** (`Row`/`Column` `gap`, `Text` `variant`): só valores das escalas `--v-space-*` e
  da tipografia da lib.
- **Reduced motion:** decidido pelo host (`useReducedMotion`). Por isso `motion` foi excluída do
  catálogo.

---

## 8. Segurança

1. **Só o catálogo:** nome desconhecido gera `error` `VALIDATION_FAILED` + fallback inerte (caixa
   neutra com "componente não suportado" em modo dev; nada em produção). Não existe `v-html`
   alimentado por payload.
2. **Validação estrita:** cada componente passa pelo schema gerado (`additionalProperties: false`,
   exceto os casos documentados como `Table.rows`) antes de montar.
3. **Markdown seguro em `Text`:**
   - subconjunto sem HTML, sem imagens e com links passando pela `UrlPolicy`;
   - implementação: markdown-it com `html: false` + sanitização, ou o `@a2ui/markdown-it` oficial
     (DOMPurify);
   - escolha no L2, medindo o tamanho de cada opção.
4. **URLs** (`Image.src`, links, `openUrl`):
   - allowlist configurável no host;
   - padrão `https:` apenas;
   - nunca `javascript:` ou `data:` (exceto `data:image/*` se o host permitir).
5. **Sem ids de DOM, `testId` ou `teleport`** vindos do agente, para que ele não colida com o DOM
   nem mire seletores do host. O `id` A2UI vira `data-a2ui-id` só em modo dev.
6. **Inputs sensíveis com opt-in (D11):** `PasswordInput` e `OtpInput` estão no catálogo, mas só
   renderizam com `allowSensitive: true` no host; `FileUpload` fica fora. Uma UI gerada por agente
   pedindo senha é vetor de phishing, por isso o padrão é recusar.
7. **Limites anti-abuso:** máximo de componentes por surface, profundidade e tamanho do data model,
   configuráveis com padrões generosos. Excesso gera `error`.
8. **Funções custom** só se o host registrar. `callRendererFunction` para nome não registrado gera
   `INVALID_FUNCTION_CALL`.
9. **Mesmo id em surfaces diferentes** não vaza: o estado é por surface, e o `web_core` isola.

---

## 9. Acessibilidade

- **A lib já entrega o básico:** foco visível, teclado, ARIA dos padrões (tabs, accordion, dialog
  com trap e retorno de foco, listbox) e reduced motion. O adapter **não** reimplementa: só repassa
  props.
- **Mapeamento de `@accessibility`** (✅ common_types v1.0):
  - `label` vira `ariaLabel` da lib (ou `aria-label` na raiz);
  - `description` vira `aria-describedby` apontando para um texto visualmente oculto gerado;
  - `live` vira `aria-live` no wrapper;
  - `hidden` vira `aria-hidden`, mas é ignorado (com aviso) em elemento focável.
- **Regras extras no catálogo:**
  - `instructions` obrigam `label` em inputs, `@accessibility.label` em botão só com ícone e `alt`
    (ou `decorative`) em `Image`;
  - o validador local avisa se faltar.
- **Mensagens de `@checks`** vão para o `error` do V* (ligado por `aria-describedby` pela lib) e
  são anunciadas.
- **Surface nova ou atualizada:** região `aria-live="polite"` opcional anuncia "conteúdo
  atualizado" (prop `announce`). O foco **nunca** é roubado por `updateComponents`, exceto quando o
  componente focado some; aí o foco volta para o container da surface.
- **Testes:** `conformance/core/accessibility.yaml` + axe em Playwright para cada exemplo (seção
  10).

---

## 10. Testes

| Camada | Ferramenta | O quê |
|---|---|---|
| Catálogo | `gen-catalog --check`, `validate-payloads.py` (já existe) | Schema válido × metaschema v1.0; exemplos válidos; regras semânticas (ids únicos, filhos existentes, `allowedParents`, ícones, órfãos) |
| Unit dos adapters | Vitest + @vue/test-utils | Para cada um dos 45: props A2UI → props V*, bind de leitura e escrita, actions emitidas, `@accessibility`, fallback |
| Conformance oficial | Runner YAML → Vitest | `adapter_conformance.yaml` (13 casos v1.0), `accessibility.yaml`, `actions.yaml`, `data_model*.yaml`, `node_resolution.yaml`, `error_responses.yaml`. O formato do runner segue o blueprint §"Testing" (⚠️ detalhes no L4). |
| E2E | Playwright | Os 3 `examples/`: monta, interage e confere que o `action` capturado é igual a `*.eventos.json` |
| A11y | `@axe-core/playwright` | 0 violações sérias nos exemplos, nos dois temas |
| Visual | Screenshots Playwright (reusar `scripts/shots.mjs` da doc como base) | Galeria de todos os componentes do catálogo, light e dark |
| Segurança | Unit | Payloads maliciosos: nome desconhecido, `javascript:`, HTML em Markdown, props extras, profundidade excessiva |

---

## 11. Exemplo end-to-end

Arquivos: `examples/01-formulario-chamado.a2ui.json` → `examples/01-formulario-chamado.eventos.json`.

**1. O agente envia `createSurface`.**

- Surface: `surfaceId: "chamado-7f3a"`, `catalogId` ui-nova, `dataModel.form` vazio.
- `root` é um `Card` "Abrir chamado" contendo um `Column` com:
  - `TextInput` e-mail, com `@checks` `required` + `email`;
  - `Select` "Categoria";
  - `Textarea` "Descrição", com `length` mínimo;
  - `Switch` "Urgente";
  - `Row` com dois `Button`s: "Cancelar" e "Abrir chamado" (`primary`).
- O botão "Abrir chamado" tem um `@checks` agregado com `and` e uma `action` `chamado.enviar`, cujo
  `context` lê `/form/*`.

**2. O renderer processa.**

- `renderer.process(env)`: o `web_core` valida contra o catálogo, cria o `SurfaceModel` e
  `<A2uiSurface>` monta `VCard > Column > VTextInput…` com os tokens e o tema do host.

**3. O usuário preenche.**

- Os `v-model` escrevem em `/form/email` etc., só localmente.
- Os `@checks` reavaliam a cada escrita.
- O botão sai de `disabled` quando tudo passa. A mensagem do check aparece no `error` do campo.

**4. O usuário clica em "Abrir chamado".** Sai o envelope:

```json
{ "version": "1.0", "action": { "name": "chamado.enviar", "surfaceId": "chamado-7f3a",
  "sourceComponentId": "enviar", "timestamp": "…",
  "context": { "email": "ana@example.com", "categoria": "acesso", "descricao": "…", "urgente": true } } }
```

**5. O agente responde.** Ele manda `updateComponents` trocando o `root` por um `Alert`
`tone: "success"` "Chamado #4821 aberto", ou `updateDataModel` para mostrar erro de servidor num
campo.

**Os outros exemplos cobrem:**

- `02-dashboard-vendas`: StatCard, BarChart, BarList, Table com template e `rowAction`.
- `03-integracoes-template-modal`: template de `List` com paths relativos, `Switch` ligado por
  item, botão só com ícone com `@accessibility.label` via `formatString`, `Modal` de confirmação
  destrutiva, `Tabs`, `Accordion`, remoção de item com `null` e o par de eventos
  `pedirRemocao` → `remover`.

---

## 12. Skills para agentes

**Formato:**

- Agent Skills, no padrão Claude Code: `SKILL.md` com frontmatter `name`/`description` (a descrição
  diz **o que faz e quando disparar**), corpo curto e operacional, e `references/`, `assets/` e
  `examples/` carregados sob demanda.
- Tudo que é fato da lib é **gerado** por `scripts/gen-skill-refs.mjs`. O texto manual traz só
  regras e procedimentos.
- Isso segue a mesma ideia do SDK oficial, que gera skills a partir do catálogo (✅ `sdks.mdx:46`).

| Skill | Objetivo | Dispara quando | Arquivos gerados |
|---|---|---|---|
| `ui-nova-vue` | Usar a lib em Vue 3/Nuxt 4: instalação, imports, exports, plugin Nuxt, raf-shim SSR, fluxo de trabalho | Projeto depende de `vueui-nova-kit`; pedido de tela/form/tabela; menção a V* | `references/components.md` (111 componentes: props, eventos, slots) |
| `ui-nova-escolher-componente` | Reuso obrigatório: procedimento + árvore de decisão dos pares confusos | Antes de criar qualquer UI; dúvida entre parecidos; proposta de componente novo | `references/inventario.md` (por categoria, descrição de 1 linha, variantes) |
| `ui-nova-tema-tokens` | Tokens `--v-*`, tema light/dark/system, `useTheme`, override de marca | Escrever CSS, cores, espaçamento, dark mode, revisão com hex/px literal | `references/tokens.md` (719 tokens por grupo) |
| `ui-nova-a11y` | WCAG 2.2 AA com a lib; mapeamento `@accessibility`; checklist | Formulários, diálogos, botão só com ícone, feedback dinâmico, auditoria | `references/a11y-por-componente.md` |
| `ui-nova-a2ui` | Gerar surfaces A2UI v1.0 com o catálogo: mensagens, modelo, binding, funções, actions, proibições, validação | O agente precisa responder com UI; montar ou depurar payload; tratar `action`/`error` | `references/catalogo.md`, `references/mapeamento-111.md`, `references/instrucoes-catalogo.md` (cópia), `assets/ui-nova.catalog.schema.json` (cópia), `examples/*.json` (cópia) |

**Distribuição:**

- Zip por skill + um zip com todas, gerados no build da doc (`/docs/skills`).
- Instalação: `~/.claude/skills/<nome>/` (pessoal) ou `.claude/skills/` (projeto).
- ⚠️ Publicar também como plugin/marketplace Claude Code: hipótese de canal, a avaliar no L6.

**Manutenção:**

- `gen-skill-refs.mjs --check` no CI (L5).
- A versão da lib entra no banner de cada referência gerada (já acontece).

---

## 13. Plano da documentação

(Nada editado nesta fase.)

### 13.1 Novas rotas

| Rota | Conteúdo |
|---|---|
| `/docs/a2ui` | Visão geral: o que é A2UI, versão suportada (v1.0), diagrama agente → transporte → renderer, instalação de `@vueui-nova/a2ui`, snippet Vue/Nuxt, segurança e limites |
| `/docs/a2ui/catalogo` | Tabela dos componentes do catálogo (gerada do `catalog.json`): nome A2UI ↔ V*, props do fio, actions, link para a página do V*. Link de download do `catalog.json`. Seção "ondas" com o mapeamento dos 111. |
| `/docs/a2ui/playground` | Editor JSON (envelope único ou JSONL de vários) à esquerda; `<A2uiSurface>` ao vivo à direita; painel "eventos" com cada `action`/`error` emitido; seletor dos `examples/`; botão de tema; validação em tempo real com `path` destacado. Sem agente: o usuário faz o papel dele. |
| `/docs/a2ui/protocolo` (opcional) | Resumo das mensagens v1.0 com links para a spec oficial |
| `/docs/skills` | As 5 skills: objetivo, quando dispara, conteúdo; download zip; instalação em Claude Code (pessoal/projeto); como regenerar |
| Página de cada componente (`/docs/components/[slug]`) | Bloco "No A2UI" quando o componente está no catálogo: nome, props do fio e um mini-payload copiável. Badge da onda quando ainda não está. |

### 13.2 O que reaproveitar da doc atual

| Peça existente | Uso |
|---|---|
| `scripts/gen-meta.mjs` → `app/generated/components/*.json` | **Já é a fonte do catálogo.** Adicionar um passo que gera `app/generated/a2ui/catalog.json` (rodando o nosso gerador) |
| `components/Playground.vue`, `PlaygroundControl`, `PlaygroundInspectorFields` | Layout do playground A2UI (painéis, toolbar, inspector) |
| `components/CodeBlock.vue` | Editor/visualização do JSON e do evento emitido |
| `components/ApiTables.vue` | Tabela de props do fio na página do catálogo e no bloco "No A2UI" |
| `components/LiveStory.vue` | Demos A2UI embutidas nas páginas de componente |
| `DocsSidebar`, `SearchPalette`, `useDocsIndex` | Novas entradas "A2UI" e "Skills" no índice e na busca |
| `ThemeToggle`, `useSiteTheme` | Teste de herança de tema no playground |
| `plugins/nova.ts`, `0.raf-shim.server.ts` | Registro global dos V* e SSR; o playground renderiza só no cliente (`<ClientOnly>`) |
| `scripts/shots.mjs` | Base para os screenshots visuais da galeria A2UI |

### 13.3 Dependência e editor

- A doc já consome a lib via `file:../ui-nova-build`. O mesmo vale para `@vueui-nova/a2ui` em
  `file:../ui-nova-a2ui` até publicar.
- Editor JSON: CodeMirror 6 com JSON Schema do catálogo (autocomplete) ou `<textarea>` +
  `CodeBlock`. Decidir no L6 pelo peso.

---

## 14. Lotes de implementação (concluídos)

| Lote | Escopo | Resultado |
|---|---|---|
| **L0 Núcleo** | `@a2ui/web_core` 0.15 dentro de Vue | ✅ D2 = web_core: `MessageProcessor`, `Catalog`, `DataContext` e `SurfaceModel` do core; o Vue lê um espelho reativo. `lit` é dependência do core e fica externo ao bundle |
| **L1 Fundação** | Pacote, `createA2uiRenderer`/`createA2uiRuntime`, `A2uiSurface`/`A2uiSurfaces`, fallback, `UrlPolicy`, limites, `@accessibility`, `capabilities()` | ✅ |
| **L2 Adapters A** | Primitivos + exibição e layout | ✅ |
| **L3 Adapters B** | Inputs, interação e dados (Table com templates e `rowAction`) | ✅ |
| **L4 Testes e conformance** | Vitest (componentes, segurança, runtime, SSR) + YAMLs oficiais da v1.0 + Playwright/axe na doc | ✅ `npm test` no pacote; relatório em `packages/a2ui/reports/conformance.json` |
| **L5 Catálogo, skills, CI** | `--check` dos geradores, skills, README, CHANGELOG, workflow de CI | ✅ |
| **L6 Documentação** | `/docs/ia` (A2UI, catálogo, playground, galeria, decisões), skills | ✅ |
| **L7 Catálogo completo** | Componentes que dependiam de bind múltiplo, overlays e política de inputs sensíveis | ✅ unificados no catálogo v1 (77); o restante ficou **fora** com motivo final |

---

## 15. Riscos

| # | Risco | Prob. | Impacto | Mitigação |
|---|---|---|---|---|
| R1 | `@a2ui/web_core` ainda é 0.x e muda de API entre minors | Alta | Médio | Versão exata pinada; camada fina de bridge isolando o core; conformance no CI detecta quebras; atualizar em PRs dedicados |
| R2 | `web_core` traz `lit`/preact/zod para o bundle (`lit` é dependência declarada) | Média | Médio | Spike L0 mede; importar só subpaths de core; se inaceitável, D2 = núcleo próprio (+10–15 dias) |
| R3 | `setSignalImplementation` é global: conflito com outro renderer A2UI na mesma página | Baixa | Médio | Documentar: um renderer A2UI por app. Alternativa: manter preact signals e só fazer bridge por `effect` → `shallowRef` |
| R4 | Spec v1.0 recente: a conformance pode ter casos ambíguos | Média | Baixo | Registrar divergências; seguir o comportamento do renderer React como referência |
| R5 | Catálogo depende do formato de `ui-nova-docs/app/generated/components/*.json` (outro agente mexe na doc) | Média | Médio | Gerador falha alto em campo ausente; `--check` no CI; plano B: extrair direto dos `.types.ts` (já usado para enums e IconName) |
| R6 | Órfãos: `updateComponents` não remove componentes, que acumulam em sessões longas | Média | Baixo | Montar só o alcançável a partir de `root`; validador avisa (já faz: 2 avisos esperados no exemplo 01); coletor de órfãos opcional no renderer |
| R7 | Props de cor livre (`Badge.dotColor`, `StatCard.stats[].color`, `BarList.items[].color`) permitem cor arbitrária | Alta (se nada for feito) | Baixo | D8: enum de tokens ou exclusão |
| R8 | `$id`/`catalogId` em URN quebra a resolução relativa de `common_types.json` em validadores | Média | Médio | Hoje o catálogo embute o necessário; D3 recomenda `https://` |
| R9 | Mojibake no upstream (U+FFFD em descrições) vaza para o catálogo e para a doc | Certa (já ocorre) | Baixo | Corrigir na lib (fora do escopo deste repo; ver seção 17); o gerador poderá falhar se encontrar U+FFFD |
| R10 | LLMs inventam props ou componentes | Alta | Médio | `additionalProperties: false`, `instructions`, skill com catálogo gerado, `error` com `path` para autocorreção |
| R11 | Phishing via UI gerada (pedir senha/cartão) | Média | Alto | Inputs sensíveis fora do catálogo; `UrlPolicy`; host pode exibir selo "conteúdo gerado por agente" |
| R12 | Componentes da lib chamam `requestAnimationFrame` no setup (SSR) | Certa | Baixo | Playground client-only; recomendar o raf-shim (já na skill `ui-nova-vue`) |

---

## 16. Decisões (aplicadas)

| # | Decisão | Opções consideradas | Aplicado na 1.0.0 |
|---|---|---|---|
| **D1** | Nome e local do pacote | `@vueui-nova/a2ui` (separado) · `vueui-nova-kit/a2ui` (subpath) | `@vueui-nova/a2ui`, em `packages/a2ui` |
| **D2** | Núcleo | Adapter sobre `@a2ui/web_core` · núcleo próprio | Adapter sobre `@a2ui/web_core` 0.15 |
| **D3** | `catalogId` / `$id` | `urn:vueui-nova-kit:a2ui:catalog:v1` (anterior) · `https://<domínio-da-doc>/a2ui/catalog/v1.json` | `https://ui-nova.example.com/a2ui/catalog/v1.json` (configurável); o URN antigo segue aceito |
| **D4** | Compatibilidade com o catálogo básico | Aceitar também `catalogId` básico mapeando para V* · só o catálogo ui-nova | Opcional (`compat: true`), mapeando para os V* |
| **D5** | Transportes | Nenhum (host integra) · JSONL/SSE + WebSocket · A2A/AG-UI | `parseJsonl`, `processStream` (JSONL/SSE) e `connectWebSocket` |
| **D6** | Lista do catálogo v1 | Os 39 propostos · cortar ou adicionar | 77 componentes (71 da lib + 6 primitivos) |
| **D7** | `IconName` central na lib | Lib exporta um tipo/registry único · gerador continua extraindo dos `.types.ts` | `iconNames`/`resolveIconName` exportados pela lib |
| **D8** | Props de cor livre | Enum de tokens · excluir | Enum de tokens (`ColorToken`) |
| **D9** | Action de `change` | Não (só `context` no envio) · opcional (`changeAction`) | Não: valores vão no `context` do envio |
| **D10** | `Table.rows` | Livre (`additionalProperties: true`) · schema por coluna derivado de `columns` | Livre, com validação semântica no renderer (`id` e chaves de coluna) |
| **D11** | Inputs sensíveis | Nunca · opt-in do host | `PasswordInput`/`OtpInput` no catálogo, só com `allowSensitive: true`; FileUpload fora |
| **D12** | Mojibake | Corrigir já (outro agente/Walder) · deixar | Corrigido na lib; o gerador falha com U+FFFD |

---

## 17. Achados durante a análise

1. **Caracteres corrompidos (U+FFFD) no código-fonte da lib.**
   - Arquivos (2 linhas cada):
     - `src/components/grid/VCardGrid/VCardGrid.types.ts` (linhas 6 e 8: "N�mero", "m�nima", "�");
     - `src/components/grid/VAutoLayoutGrid/VAutoLayoutGrid.types.ts`.
   - Onde aparece: tanto em `/workspace/ui-nova` quanto em `/workspace/ui-nova-build`. O último
     commit que tocou esses arquivos é `62ae2f3`.
   - Propagação: `ui-nova-docs/app/generated/components/VCardGrid.json` (2 descrições) e o nosso
     catálogo (5 caracteres U+FFFD em 2 descrições de `CardGrid`: `columns` e `minCardWidth`).
   - **Não corrigi** porque a lib é somente leitura nesta tarefa.
2. **Exports e props com nomes inconsistentes para o fio.** Ícone avulso é `icon` na ui-nova e
   `name` no catálogo básico. O catálogo usa `icon`, e a camada de compat (D4) traduz.
3. **Dados de demo como tipo:** `VTable` tipa linhas genericamente. O catálogo usa schema aberto
   (D10).
4. **A v1.0 do A2UI removeu `theme`**, o que favorece a ui-nova: o tema fica 100% no host e nos
   tokens.

---

## Anexo: o que existe neste repositório

| Caminho | O quê |
|---|---|
| `PLANO.md` | Este documento |
| `catalog/ui-nova.catalog.schema.json` | Catálogo v1 gerado (45 componentes, 14 funções, 127 ícones) |
| `catalog/instructions.md` | `instructions` do catálogo (fonte, embutida no schema) |
| `catalog/generation-report.json` | Relatório do gerador (props excluídas por componente) |
| `catalog/vendor/` | Schemas oficiais v1.0 e funções do catálogo básico (Apache-2.0, com LICENSE/NOTICE) |
| `scripts/gen-catalog.mjs` (+ `catalog.config.mjs`, `lib/resolve-ts.mjs`) | Gerador do catálogo (`--check` para CI) |
| `scripts/gen-skill-refs.mjs` | Gera ou copia as referências das skills |
| `scripts/validate-payloads.py` | Valida catálogo e exemplos (schemas oficiais + regras semânticas) |
| `skills/*/SKILL.md` | 5 skills completas, com `references/` geradas |
| `examples/` | 3 payloads A2UI + eventos esperados + README |

**Como reproduzir:**

```bash
node scripts/gen-catalog.mjs && node scripts/gen-skill-refs.mjs
pip install --target .pylib jsonschema regex && JSONSCHEMA_PATH=.pylib python3 scripts/validate-payloads.py
```

PLANO A2UI CONCLUÍDO
