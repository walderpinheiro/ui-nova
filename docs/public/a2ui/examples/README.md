# Exemplos A2UI v1.0 com o catálogo ui-nova

Cada `*.a2ui.json` é a **sequência de mensagens agente → renderer** (um array JSON). Num transporte
real elas chegam uma a uma (JSONL/SSE). Cada `*.eventos.json` traz as mensagens **renderer → agente**
que a interação produziria.

Todos usam `catalogId: "https://ui-nova.example.com/a2ui/catalog/v1.json"` (decisão D3: domínio configurável por `A2UI_BASE_URL`), ids de componente UAX #31 (sem hífen) e
foram validados contra os schemas oficiais v1.0 (cópia em `catalog/vendor/a2ui-v1_0/`).

| Arquivo | Cenário | O que demonstra |
|---|---|---|
| `01-formulario-chamado.a2ui.json` | Formulário de chamado de suporte | `Section` com `footer`, `TextInput`/`Select`/`Textarea`/`Checkbox` com binding em `/form/*`, `@checks` (`required`, `email`, `length`, `and`), `Button` com `action.event` + `userMessage` via `formatString`, depois um `loading`, a troca do `root` por um `Alert` de sucesso com `@accessibility.live` e o `updateDataModel` com o protocolo. |
| `01-formulario-chamado.eventos.json` | Volta pro agente | `action` `chamado.enviar` com o `context` **já resolvido** e um `error` `VALIDATION_FAILED` (ícone fora de `IconName`). |
| `02-dashboard-vendas.a2ui.json` | Dashboard de vendas | `sendDataModel: false`, `CardGrid` responsivo (`cols` por breakpoint), `StatCard` com `formatCurrency`/`formatNumber`, `weight` (flex) em `Card`, `BarList`/`DescriptionList`/`Table` alimentados por `@path`, botão de ícone com `@accessibility.label`, atualizações parciais (`/kpis` e `/canais/0/value`). |
| `03-integracoes-template-modal.a2ui.json` | Lista de integrações + FAQ + confirmação | `Tabs` com valor ligado, `List` com **template** (`{componentId, path}`) e paths **relativos** (`nome`, `ativa`), `Switch` ligado dentro do template, `Accordion`/`AccordionItem` (`allowedParents`), `Modal` de confirmação destrutiva com `open` ligado e `confirmAction`/`cancelAction`, remoção de item com `updateDataModel` `value: null`. |
| `03-integracoes-template-modal.eventos.json` | Volta pro agente | `integracao.pedirRemocao` (de dentro do template: `context` resolvido no item) e `integracao.remover` (do Modal). |

## Como validar

```bash
pip install --target .pylib jsonschema regex   # uma vez (regex: os padrões da spec usam \p{L})
JSONSCHEMA_PATH=.pylib python3 scripts/validate-payloads.py
```

O script valida:

1. o catálogo contra `catalog_definition.json`;
2. cada mensagem contra `agent_to_renderer.json` ou `renderer_to_agent.json`;
3. cada componente contra `ComponentCommon` + a definição do catálogo, com `unevaluatedProperties: false`, então prop inexistente vira erro;
4. as regras semânticas: `root` existe, ids são únicos, filhos referenciados existem, `allowedParents`/`allowedChildren` são respeitados, paths relativos só aparecem dentro de template, paths absolutos existem no data model (aviso) e componentes órfãos são apontados (aviso).

Saída atual: `✓ catálogo válido …; 5 arquivo(s) de exemplo válidos (2 aviso(s))`.

### Avisos esperados

No exemplo 01, `form` e `acoes` ficam **órfãos** depois que o `root` é trocado pelo `Alert` de sucesso.
A v1.0 não tem `deleteComponents`: o renderer deve ignorar componentes não alcançáveis a partir de
`root` (e pode coletá-los). Isso está registrado como risco R6 no `PLANO.md`.
