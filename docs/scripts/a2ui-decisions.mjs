/**
 * Decisões D1–D12 do PLANO.md §16 e onde cada uma está aplicada em @vueui-nova/a2ui 1.0.0.
 * Todas estão aplicadas no catálogo, no pacote e nesta doc.
 */
export const DECISIONS_ADOPTED = {
  D1: {
    status: 'aplicado',
    adopted: 'Pacote separado `@vueui-nova/a2ui`, no repositório ui-nova-a2ui.',
    where: '`ui-nova-a2ui/packages/a2ui` 1.0.0: build ES + CJS, `.d.ts`, CSS, catálogo, instruções e galeria incluídos. Esta doc renderiza tudo com o pacote.',
  },
  D2: {
    status: 'aplicado',
    adopted: 'Adapter Vue sobre `@a2ui/web_core`.',
    where: 'O `MessageProcessor`, o `Catalog`, o `DataContext` e o `SurfaceModel` do `@a2ui/web_core` 0.15 cuidam de validação, surfaces, data model, `@path`, `@call`, checks e actions; o Vue lê um espelho reativo. O runtime aceita as duas grafias de checks e acessibilidade (`@checks`/`checks`, `@accessibility`/`accessibility`). Ids seguem UAX #31. A suíte de conformance oficial da v1.0 roda no pacote.',
  },
  D3: {
    status: 'aplicado',
    adopted: '`catalogId` e `$id` em `https://`, servidos pela doc em `/a2ui/catalog/v1.json`.',
    where: 'Domínio `{baseUrl}`, configurável com `A2UI_BASE_URL=https://seu-dominio` no gerador do catálogo e no build da doc. O renderer também aceita o URN anterior.',
  },
  D4: {
    status: 'aplicado',
    adopted: 'Camada de compatibilidade opcional com o catálogo básico.',
    where: 'Opção `compat` do runtime: o catálogo básico do web_core valida a surface e o renderer traduz TextField, CheckBox, ChoicePicker, MultipleChoice, DateTimeInput, Tabs, Modal e Icon para a ui-nova. Ligada no playground.',
  },
  D5: {
    status: 'aplicado',
    adopted: 'Helpers finos de transporte; A2A e AG-UI ficam como receita do host.',
    where: '`parseJsonl`, `processStream` (JSONL/SSE em pedaços) e `connectWebSocket`. A mensagem manual do playground aceita JSONL.',
  },
  D6: {
    status: 'aplicado',
    adopted: 'Catálogo v1 único e completo.',
    where: '73 componentes: 67 da lib e 6 primitivos. Componentes com dois valores ligados (TimeRange, TreeNavigation, Pagination) usam bind múltiplo. Os 44 restantes ficam fora do catálogo com o motivo registrado no mapeamento.',
  },
  D7: {
    status: 'aplicado',
    adopted: 'Fonte única de nomes de ícone (`IconName`).',
    where: 'A lib exporta `iconNames`, `iconRegistry` e `resolveIconName` (vueui-nova-kit 1.0.0-rc.5). O `IconName` do catálogo sai de `iconNames`, e o renderer resolve os ícones, inclusive os aninhados em itens, com `resolveIconName`.',
  },
  D8: {
    status: 'aplicado',
    adopted: 'Props de cor livre viram enum de tokens semânticos.',
    where: '`dotColor`, `items[].color` e `stats[].color` aceitam só primary, info, success, warning, danger ou neutral, e o renderer traduz para `--v-color-*`.',
  },
  D9: {
    status: 'aplicado',
    adopted: 'Sem action de `change` nos inputs: os valores vão no `context` quando uma action dispara.',
    where: 'Catálogo e renderer seguem isso. Busca ao vivo usa a action própria do SearchField.',
  },
  D10: {
    status: 'aplicado',
    adopted: '`Table.rows` livre, com validação semântica no renderer.',
    where: 'O renderer emite `error` VALIDATION_FAILED quando falta `id` numa linha ou quando uma coluna não existe em nenhuma linha.',
  },
  D11: {
    status: 'aplicado',
    adopted: 'Inputs sensíveis com opt-in explícito do host.',
    where: '`PasswordInput` e `OtpInput` estão no catálogo, marcados como sensíveis. Sem `allowSensitive: true` o runtime não os monta e responde com `error`. FileUpload fica fora do catálogo: arquivo não cabe no data model JSON.',
  },
  D12: {
    status: 'aplicado',
    adopted: 'Mojibake corrigido na lib, e o gerador falha se encontrar U+FFFD.',
    where: 'Corrigido na lib (VCardGrid e VAutoLayoutGrid). O gerador do catálogo, o `gen-a2ui` da doc e o build do pacote interrompem se encontrarem U+FFFD.',
  },
}
