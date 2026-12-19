/**
 * Complementos da documentação gerada (só no lado da docs).
 * O gerador preenche descrição/exemplo a partir de *.mdx, DESIGN-SPEC.md e
 * parameters.docs.description.component das stories. Este arquivo entra quando
 * isso não existe ou quando o texto do diretório do pai não serve para o filho.
 *
 * Campos: description, tagline, usageNotes, example, returns, playgroundArgs,
 * api (descrições por símbolo), demo (módulo com demo ao vivo).
 */
export const docsOverrides = {
  VDrawer: {
    // right/md são aplicados no código, depois de olhar os aliases `side` e `width`; não estão no withDefaults.
    propDefaults: { placement: 'right', size: 'md' },
  },
  VAccordionItem: {
    description:
      'Item de um VAccordion: o gatilho mostra o título e o slot default é o corpo que se expande. Precisa viver dentro de um VAccordion — o contexto do pai controla o que está aberto.',
    usageNotes:
      'Identifique o item com `id` ou `value` para o `v-model` do acordeão. O slot `title` substitui o texto da prop `title`; o slot `icon` aparece na variante `leading-icon` do pai.',
    example: `<script setup lang="ts">
import { VAccordion, VAccordionItem } from 'vueui-nova-kit'
</script>

<template>
  <VAccordion aria-label="Perguntas frequentes">
    <VAccordionItem id="what" title="O que é a Nova UI?">
      Biblioteca de componentes Vue 3 com temas, motion e acessibilidade.
    </VAccordionItem>
  </VAccordion>
</template>`,
    playgroundArgs: { id: 'prefs', title: 'Preferências' },
  },

  VAutoLayoutGridItem: {
    description:
      'Célula da VAutoLayoutGrid. Declara `colSpan` e `rowSpan` quando precisa ocupar mais de uma trilha; o pai decide quantas colunas cabem conforme `minItemWidth`.',
    usageNotes:
      'Renderize os itens como filhos da grade. Com `interactive`, a célula pode ser selecionada; `disabled` e `dragging` descrevem estados visuais.',
    example: `<script setup lang="ts">
import { VAutoLayoutGrid, VAutoLayoutGridItem, VCard } from 'vueui-nova-kit'
</script>

<template>
  <VAutoLayoutGrid :min-item-width="220" behavior="auto-fit">
    <VAutoLayoutGridItem id="alpha" :interactive="false">
      <VCard title="Projeto Alpha">Sprint atual</VCard>
    </VAutoLayoutGridItem>
    <VAutoLayoutGridItem id="beta" :interactive="false">
      <VCard title="Projeto Beta">Em revisão</VCard>
    </VAutoLayoutGridItem>
  </VAutoLayoutGrid>
</template>`,
    playgroundArgs: { id: 'proj-1', interactive: false },
  },

  VDashboardWidget: {
    description:
      'Widget de uma VDashboardWidgetGrid. Ocupa uma célula (`x`, `y`) com um span (`w` × `h`); a grade resolve colisões e a compactação vertical.',
    usageNotes:
      'Use sempre dentro de `VDashboardWidgetGrid`. No modo de edição do pai o widget pode ser arrastado e redimensionado. `locked` impede o movimento; `closable` exibe o controle de fechar.',
    example: `<script setup lang="ts">
import { VDashboardWidgetGrid, VDashboardWidget } from 'vueui-nova-kit'
</script>

<template>
  <VDashboardWidgetGrid :cols="12" :row-height="128">
    <VDashboardWidget id="revenue" title="Receita total" :x="0" :y="0" :w="4" :h="2">
      R$ 84.620
    </VDashboardWidget>
  </VDashboardWidgetGrid>
</template>`,
    playgroundArgs: { id: 'revenue', title: 'Receita total', x: 0, y: 0, w: 4, h: 2 },
  },

  VGroupAvatar: {
    description:
      'Grupo de avatares empilhados, com um contador de overflow quando há mais membros do que o `max` visível. Serve para times, responsáveis e listas de participantes.',
    usageNotes:
      'Passe `members` com `src`, `initials` e `alt`. `size` e `shape` valem para todos os avatares do grupo.',
    example: `<script setup lang="ts">
import { VGroupAvatar } from 'vueui-nova-kit'

const members = [
  { initials: 'WP' },
  { initials: 'AL' },
  { initials: 'LF' },
  { initials: 'MC' },
]
</script>

<template>
  <VGroupAvatar :members="members" :max="3" size="md" />
</template>`,
    playgroundArgs: {
      members: [{ initials: 'WP' }, { initials: 'AL' }, { initials: 'LF' }, { initials: 'MC' }],
      max: 3,
      size: 'md',
    },
  },

  VMasonryItem: {
    description:
      'Tile de uma VMasonryGrid: mídia, título, categoria e metadados numa célula de altura variável. O pai organiza as colunas sem buracos.',
    usageNotes:
      'Use o slot `media` para a imagem ou um bloco visual; `meta` complementa o rodapé. `likes` e `category` alimentam o chrome padrão quando você não substitui os slots.',
    example: `<script setup lang="ts">
import { VMasonryGrid, VMasonryItem } from 'vueui-nova-kit'
</script>

<template>
  <VMasonryGrid :cols="3" :gap="6">
    <VMasonryItem id="mountains" title="Montanhas" category="Natureza" :likes="342">
      <template #media>
        <div style="height: 180px; background: var(--v-color-info-soft)" />
      </template>
    </VMasonryItem>
  </VMasonryGrid>
</template>`,
    playgroundArgs: { id: 'mountains', title: 'Montanhas serenas', category: 'Natureza', likes: 342 },
  },

  VNotificationItem: {
    description:
      'Unidade de notificação com título, resumo, horário e estados (não lida, carregando, desabilitada). Combina com o VNotificationCenter, mas também funciona sozinha em listas e feeds.',
    usageNotes:
      'A variante `avatar` mostra a foto ou as iniciais; `system`, `success` e `actionable` mudam o destaque e as ações. Use `unread` com moderação. Eventos: `click`, `dismiss`, `menu` e `action`.',
    example: `<script setup lang="ts">
import { VNotificationItem } from 'vueui-nova-kit'
</script>

<template>
  <VNotificationItem
    title="Sarah Chen mencionou você"
    preview="Comentou no checklist de lançamento."
    time="há 2 min"
    unread
    variant="avatar"
  />
</template>`,
    playgroundArgs: {
      title: 'Sarah Chen mencionou você',
      preview: 'Comentou no checklist de lançamento.',
      time: 'há 2 min',
      unread: true,
      variant: 'avatar',
    },
  },

  VToastStack: {
    description:
      'Pilha de toasts ligada à fila `useVToastQueue()`. Teleporta os VToast para o `body` e empilha conforme o `placement` (cantos ou centros).',
    usageNotes:
      'Monte um `VToastStack` no layout da aplicação e chame `push` no ref (ou use a fila compartilhada) para enfileirar mensagens. Cada item some sozinho quando `duration` acaba, pelo botão de fechar ou arrastando o aviso para fora. `placement` escolhe o canto ou o centro (padrão `top-right`). Com `depth`, o aviso mais novo fica nítido e os anteriores recuam, um pouco menores e mais apagados; passar o ponteiro ou focar a pilha traz todos de volta.',
    example: `<script setup lang="ts">
import { ref } from 'vue'
import { VToastStack, VButton } from 'vueui-nova-kit'

const stack = ref<{ push: (toast: { message: string; variant?: string }) => void } | null>(null)
</script>

<template>
  <VButton @click="stack?.push({ message: 'Projeto salvo.', variant: 'success' })">
    Mostrar toast
  </VButton>
  <VToastStack ref="stack" placement="top-right" />
</template>`,
  },

  VToolbarButton: {
    description:
      'Botão da VToolbar: ícone, rótulo ou os dois, com variante, estado ativo e menu opcional. Pense nele como a ação de uma barra de produtividade, não como um VButton genérico.',
    usageNotes:
      'Coloque-o dentro de um `VToolbar` (ou de um `VToolbarGroup`). Se for só ícone, informe `ariaLabel`. `menu` abre um menu de ações a partir do botão.',
    example: `<script setup lang="ts">
import { VToolbar, VToolbarButton } from 'vueui-nova-kit'
</script>

<template>
  <VToolbar aria-label="Ações do editor">
    <VToolbarButton label="Arquivo" />
    <VToolbarButton label="Editar" />
  </VToolbar>
</template>`,
    playgroundArgs: { label: 'Arquivo' },
  },

  VToolbarDivider: {
    description:
      'Separador vertical da VToolbar. Agrupa visualmente ações vizinhas sem precisar de um grupo formal.',
    usageNotes: 'Use entre botões ou grupos dentro de um `VToolbar`. Não possui props.',
    example: `<script setup lang="ts">
import { VToolbar, VToolbarButton, VToolbarDivider } from 'vueui-nova-kit'
</script>

<template>
  <VToolbar aria-label="Ações do editor">
    <VToolbarButton label="Arquivo" />
    <VToolbarDivider />
    <VToolbarButton label="Editar" />
  </VToolbar>
</template>`,
  },

  VToolbarGroup: {
    description:
      'Agrupa botões da VToolbar (por exemplo um segmento de alinhamento) para que o espaçamento e o foco fiquem consistentes.',
    usageNotes: 'O slot default recebe `VToolbarButton` (ou outros controles compactos) e deve viver dentro de um `VToolbar`.',
    example: `<script setup lang="ts">
import { VToolbar, VToolbarButton, VToolbarGroup } from 'vueui-nova-kit'
</script>

<template>
  <VToolbar aria-label="Formatação">
    <VToolbarGroup>
      <VToolbarButton label="N" />
      <VToolbarButton label="I" />
      <VToolbarButton label="S" />
    </VToolbarGroup>
  </VToolbar>
</template>`,
  },

  VToolbarSpacer: {
    description:
      'Espaçador flexível da VToolbar: empurra o que vem depois para a extremidade oposta (ações primárias à esquerda, ajuda ou avatar à direita).',
    usageNotes: 'Coloque-o entre dois conjuntos de ações dentro do `VToolbar`. Não possui props.',
    example: `<script setup lang="ts">
import { VToolbar, VToolbarButton, VToolbarSpacer } from 'vueui-nova-kit'
</script>

<template>
  <VToolbar aria-label="Ações do editor">
    <VToolbarButton label="Arquivo" />
    <VToolbarSpacer />
    <VToolbarButton label="Ajuda" />
  </VToolbar>
</template>`,
  },

  VActionList: {
    example: `<script setup lang="ts">
import { ref } from 'vue'
import { VActionList, iconRegistry } from 'vueui-nova-kit'

const sections = [
  {
    id: 'ambiente',
    label: 'Ambiente',
    items: [
      { value: 'branch', label: 'feat/checkout-pix', icon: iconRegistry.workflow },
      { value: 'publicar', label: 'Publicar alterações', icon: iconRegistry.cloud },
      { value: 'servidores', label: 'Servidores locais', icon: iconRegistry.globe, hint: '2' },
    ],
  },
  {
    id: 'projeto',
    label: 'Projeto',
    items: [{ value: 'pasta', label: 'Abrir pasta do projeto', icon: iconRegistry.folder }],
  },
]
const ultima = ref('nenhuma')
</script>

<template>
  <VActionList :sections="sections" aria-label="Ambiente" @select="(item) => (ultima = item.label)" />
  <p>Última ação: {{ ultima }}</p>
</template>`,
  },

  VAppShell: {
    example: `<script setup lang="ts">
import { ref } from 'vue'
import { VAppShell, VButton } from 'vueui-nova-kit'

const navItems = [
  { value: 'dashboard', label: 'Painel' },
  { value: 'projects', label: 'Projetos' },
  { value: 'team', label: 'Equipe' },
  { value: 'settings', label: 'Ajustes' },
]
const pagina = ref('dashboard')
const recolhida = ref(true)
</script>

<template>
  <div style="height: 360px; overflow: hidden">
    <VAppShell
      v-model:active-nav-item="pagina"
      v-model:sidebar-collapsed="recolhida"
      :nav-items="navItems"
      :show-utility="false"
      brand-name="Loja Aurora"
      search-placeholder="Buscar pedidos…"
    >
      <h2>{{ navItems.find((item) => item.value === pagina)?.label }}</h2>
      <VButton size="sm" variant="secondary" @click="recolhida = !recolhida">
        {{ recolhida ? 'Abrir menu' : 'Recolher menu' }}
      </VButton>
    </VAppShell>
  </div>
</template>`,
  },

  VAudioRecorder: {
    example: `<script setup lang="ts">
import { VAudioRecorder, VButton, useAudioRecorder } from 'vueui-nova-kit'

const { status, elapsed, duration, levels, start, pause, resume, save, play, stop, discard } = useAudioRecorder()
</script>

<template>
  <VButton v-if="status === 'idle'" @click="start()">Gravar nota de voz</VButton>
  <VAudioRecorder
    v-else
    :state="status"
    :elapsed="elapsed"
    :duration="duration"
    :levels="levels"
    aria-label="Nota de voz"
    @pause="pause"
    @resume="resume"
    @save="save"
    @play="play"
    @stop="stop"
    @discard="discard"
    @close="discard"
  />
</template>`,
  },

  VAutoLayoutGrid: {
    example: `<script setup lang="ts">
import { VAutoLayoutGrid, VAutoLayoutGridItem, VCard } from 'vueui-nova-kit'

const projetos = [
  { id: 'site', titulo: 'Site institucional', etapa: 'Em revisão' },
  { id: 'app', titulo: 'Aplicativo de entregas', etapa: 'Sprint 4' },
  { id: 'crm', titulo: 'Integração com o CRM', etapa: 'Planejado' },
  { id: 'loja', titulo: 'Loja virtual', etapa: 'Publicado' },
]
</script>

<template>
  <VAutoLayoutGrid :min-item-width="200" :gap="12" aria-label="Projetos">
    <VAutoLayoutGridItem v-for="projeto in projetos" :id="projeto.id" :key="projeto.id" :interactive="false">
      <VCard :title="projeto.titulo" :description="projeto.etapa" variant="outlined" />
    </VAutoLayoutGridItem>
  </VAutoLayoutGrid>
</template>`,
  },

  VBarChart: {
    example: `<script setup lang="ts">
import { ref } from 'vue'
import { VBarChart } from 'vueui-nova-kit'

const vendas = [
  { label: 'Jan', value: 62, display: 'R$ 62 mil' },
  { label: 'Fev', value: 71, display: 'R$ 71 mil' },
  { label: 'Mar', value: 68, display: 'R$ 68 mil' },
  { label: 'Abr', value: 84, display: 'R$ 84 mil' },
  { label: 'Mai', value: 93, display: 'R$ 93 mil' },
]
const ativo = ref(4)
</script>

<template>
  <VBarChart
    v-model:active="ativo"
    :data="vendas"
    :threshold="80"
    threshold-label="Meta 80"
    interactive
    aria-label="Vendas por mês, em milhares de reais"
  />
</template>`,
  },

  VCanvasGrid: {
    tagline: 'Workspace infinito com grade de encaixe, pan, zoom e minimapa para editores e construtores visuais.',
    usageNotes:
      'Dê ao canvas uma altura (`height`) e ligue `v-model:objects` e `v-model:selected`. Com o canvas focado, as setas movem a vista e Ctrl +/−/0 controlam o zoom; Ctrl + roda (ou pinça) dá zoom no cursor, e a roda sem modificador continua rolando a página. Espaço + arrastar, o botão do meio ou o modo mão movem a vista. Com um objeto focado, setas deslocam 1px (Shift: um passo da grade), Enter seleciona, Delete exclui e Esc devolve o foco ao canvas. O slot `object` desenha o conteúdo de cada bloco.',
    example: `<script setup lang="ts">
import { ref } from 'vue'
import { VCanvasGrid } from 'vueui-nova-kit'

const objects = ref([
  { id: 'header', label: 'Cabeçalho', x: 48, y: 32, w: 320, h: 64 },
  { id: 'card', label: 'Card', x: 48, y: 128, w: 160, h: 144 },
])
const selected = ref<string | null>(null)
const zoom = ref(1)
</script>

<template>
  <VCanvasGrid
    v-model:objects="objects"
    v-model:selected="selected"
    v-model:zoom="zoom"
    variant="dots"
    :height="420"
    aria-label="Quadro do editor"
  />
</template>`,
    playgroundArgs: {
      objects: [
        { id: 'header', label: 'Cabeçalho', x: 48, y: 32, w: 320, h: 64 },
        { id: 'card', label: 'Card', x: 48, y: 128, w: 160, h: 144 },
        { id: 'chart', label: 'Gráfico', x: 240, y: 128, w: 208, h: 144 },
      ],
      selected: 'card',
    },
  },

  VCardGrid: {
    example: `<script setup lang="ts">
import { VBadge, VCard, VCardGrid } from 'vueui-nova-kit'

const projetos = [
  { id: 'site', titulo: 'Site institucional', resumo: 'Novo layout e textos revisados.', etapa: 'Em revisão' },
  { id: 'app', titulo: 'Aplicativo de entregas', resumo: 'Rastreio do pedido em tempo real.', etapa: 'Sprint 4' },
  { id: 'crm', titulo: 'Integração com o CRM', resumo: 'Sincroniza contatos e negócios.', etapa: 'Planejado' },
]
</script>

<template>
  <VCardGrid :min-card-width="220" :gap="4" aria-label="Projetos">
    <VCard v-for="projeto in projetos" :key="projeto.id" :title="projeto.titulo" :description="projeto.resumo" variant="outlined">
      <template #header-trailing>
        <VBadge size="sm">{{ projeto.etapa }}</VBadge>
      </template>
    </VCard>
  </VCardGrid>
</template>`,
  },

  VDashboardColumn: {
    tagline: 'Coluna do dashboard que empilha widgets, com cabeçalho, recolhimento, redimensionamento e zona de largada.',
    usageNotes:
      'Coloque as colunas lado a lado num container flex (com `flex-wrap` para telas estreitas). `variant="fluid"` divide o espaço; `fixed` usa `size` ou `v-model:width`. Com `resizable`, a borda direita é um separador operável por ponteiro e por setas (Shift acelera, Home/End vão aos limites). `variant="collapsible"` + `v-model:collapsed` mostra o botão com `aria-expanded`. Com `droppable`, arrastar sobre a coluna revela a zona de largada e soltar emite `drop` (anunciado num `aria-live`).',
    example: `<script setup lang="ts">
import { ref } from 'vue'
import { VDashboardColumn, VStatCard } from 'vueui-nova-kit'

const collapsed = ref(false)
const soltos = ref(0)
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start">
    <VDashboardColumn title="Visão geral" variant="collapsible" v-model:collapsed="collapsed">
      <VStatCard label="Usuários" value="12.486" delta="+12%" size="sm" />
      <VStatCard label="Sessões" value="8.421" delta="+8%" size="sm" />
    </VDashboardColumn>
    <VDashboardColumn title="Conversões" variant="fluid" droppable @drop="soltos++">
      <VStatCard label="Conversão" value="3,6%" delta="+0,8%" size="sm" />
      <p v-if="soltos">Itens soltos aqui: {{ soltos }}</p>
    </VDashboardColumn>
  </div>
</template>`,
  },

  VDashboardRow: {
    tagline: 'Fileira do dashboard que alinha, distribui e espaça seções na horizontal, com quebra responsiva.',
    usageNotes:
      'Use `variant="split"` com `title`/`subtitle` e o slot `actions` para cabeçalhos de seção, e `variant="wrap"` (ou `wrap`) para fileiras de KPIs que devem quebrar em telas pequenas. `as="section"` transforma o título num h2 que nomeia a região. `selectable` + `v-model:selected` deixa a fileira alternável por clique, Enter ou Espaço (cliques em botões internos não alternam); `dropTarget` mostra o indicador de largada.',
    example: `<script setup lang="ts">
import { VButton, VDashboardRow, VStatCard } from 'vueui-nova-kit'
</script>

<template>
  <VDashboardRow as="section" variant="split" title="Análise do produto" subtitle="Últimos 30 dias" divider wrap>
    <template #actions>
      <VButton size="sm" variant="secondary">Filtros</VButton>
      <VButton size="sm">Exportar</VButton>
    </template>
  </VDashboardRow>
  <VDashboardRow variant="wrap" align="stretch" aria-label="Indicadores">
    <VStatCard label="Usuários" value="12.568" delta="+12%" style="flex: 1 1 200px" />
    <VStatCard label="Receita" value="R$ 28.430" delta="+16%" style="flex: 1 1 200px" />
  </VDashboardRow>
</template>`,
  },

  VDashboardWidgetGrid: {
    example: `<script setup lang="ts">
import { ref } from 'vue'
import { VButton, VDashboardWidget, VDashboardWidgetGrid, VProgress } from 'vueui-nova-kit'

const editando = ref(false)
</script>

<template>
  <VDashboardWidgetGrid
    v-model:edit-mode="editando"
    :cols="{ default: 1, sm: 4 }"
    :row-height="96"
    aria-label="Painel de vendas"
  >
    <template #toolbar="{ editMode, toggle }">
      <VButton size="sm" variant="ghost" @click="toggle">
        {{ editMode ? 'Concluir edição' : 'Editar layout' }}
      </VButton>
    </template>
    <VDashboardWidget id="receita" title="Receita do mês" :x="0" :y="0" :w="2" :h="1">R$ 84.620</VDashboardWidget>
    <VDashboardWidget id="pedidos" title="Pedidos" :x="2" :y="0" :w="2" :h="1">1.248</VDashboardWidget>
    <VDashboardWidget id="meta" title="Meta do trimestre" :x="0" :y="1" :w="4" :h="1">
      <VProgress :value="72" label="72% da meta" />
    </VDashboardWidget>
  </VDashboardWidgetGrid>
</template>`,
  },

  VDescriptionList: {
    example: `<script setup lang="ts">
import { VDescriptionList } from 'vueui-nova-kit'

const itens = [
  { label: 'Plano Profissional', hint: '5 usuários, cobrança mensal', value: 'R$ 249,00' },
  { label: 'Armazenamento extra', hint: '100 GB', value: 'R$ 39,90' },
  { label: 'Suporte prioritário', hint: 'Resposta em até 2 horas', value: 'R$ 59,00' },
]
</script>

<template>
  <VDescriptionList
    :items="itens"
    :total="{ label: 'Total', value: 'R$ 347,90' }"
    dividers
    aria-label="Resumo da assinatura"
  />
</template>`,
  },

  VFilterBar: {
    example: `<script setup lang="ts">
import { ref } from 'vue'
import { VFilterBar } from 'vueui-nova-kit'

const busca = ref('')
const filtros = ref<Record<string, string>>({ status: 'todas' })
const chips = ref([
  { id: 'design', label: 'Design' },
  { id: 'prioridade', label: 'Prioridade alta' },
])
const opcoes = [
  { label: 'Todas', value: 'todas' },
  { label: 'Em andamento', value: 'andamento' },
  { label: 'Concluídas', value: 'concluidas' },
]
const selects = [{ id: 'status', label: 'Status', value: 'todas', options: opcoes }]
</script>

<template>
  <VFilterBar
    v-model:search="busca"
    v-model:filters="filtros"
    v-model:chips="chips"
    :selects="selects"
    :results-count="24"
    :total-count="128"
    variant="chips"
    title="Tarefas do projeto"
  />
</template>`,
  },

  VFlowPath: {
    example: `<script setup lang="ts">
import { VFlowPath } from 'vueui-nova-kit'

const nodes = [
  { id: 'pedido', title: 'Pedido recebido', subtitle: 'Loja virtual, 14h02' },
  { id: 'pagamento', title: 'Pagamento aprovado', subtitle: 'Pix, R$ 189,90' },
  { id: 'envio', title: 'Pedido enviado', subtitle: 'Entrega em 2 dias úteis' },
]
const edges = [
  { label: 'Cobrança', metrics: [{ value: '4 s', label: 'para aprovar' }] },
  { label: 'Separação', metrics: [{ value: '35 min', label: 'no estoque' }] },
]
</script>

<template>
  <VFlowPath :nodes="nodes" :edges="edges" aria-label="Caminho do pedido" />
</template>`,
  },

  VFunnelChart: {
    example: `<script setup lang="ts">
import { VFunnelChart } from 'vueui-nova-kit'

const etapas = [
  { label: 'Visitas', value: 12000, display: '12 mil', caption: 'no mês' },
  { label: 'Carrinho', value: 3000, display: '3 mil', caption: 'com produto' },
  { label: 'Pagamento', value: 1800, display: '1.800', caption: 'iniciados' },
  { label: 'Pedidos', value: 1440, display: '1.440', caption: 'concluídos' },
]
</script>

<template>
  <VFunnelChart :stages="etapas" show-dropoff share-label="do início" aria-label="Funil de compra" />
</template>`,
  },

  VGroupedTable: {
    example: `<script setup lang="ts">
import { ref } from 'vue'
import { VGroupedTable } from 'vueui-nova-kit'
import type { VGroupedTableColumn } from 'vueui-nova-kit'

const columns: VGroupedTableColumn[] = [
  { key: 'cliente', label: 'Cliente' },
  { key: 'valor', label: 'Valor', align: 'end' },
  { key: 'fechamento', label: 'Fechamento', align: 'end', minWidth: 480, collapseInto: 'cliente' },
]
const groups = [
  {
    id: 'proposta',
    label: 'Proposta',
    rows: [
      { id: 1, cliente: 'Padaria Estrela', valor: 'R$ 4.500', fechamento: '27 ago' },
      { id: 2, cliente: 'Clínica Vida', valor: 'R$ 24.000', fechamento: '15 out' },
    ],
  },
  {
    id: 'negociacao',
    label: 'Negociação',
    rows: [
      { id: 3, cliente: 'Estúdio Lume', valor: 'R$ 18.000', fechamento: '22 out' },
      { id: 4, cliente: 'Mercado Bom Dia', valor: 'R$ 9.800', fechamento: '3 nov' },
    ],
  },
]
const recolhidos = ref<string[]>([])
</script>

<template>
  <VGroupedTable v-model:collapsed="recolhidos" :columns="columns" :groups="groups" aria-label="Negócios por etapa" />
</template>`,
  },

  VIcon: {
    example: `<script setup lang="ts">
import { VIcon, iconRegistry } from 'vueui-nova-kit'

const calendario = iconRegistry.calendar
</script>

<template>
  <span style="display: inline-flex; align-items: center; gap: 8px">
    <VIcon :icon="calendario" size="sm" />
    Reunião de planejamento, quinta às 14h
  </span>
</template>`,
  },

  VImageGallery: {
    example: `<script setup lang="ts">
import { ref } from 'vue'
import { VImageGallery } from 'vueui-nova-kit'

// Imagem de exemplo gerada aqui mesmo; no seu projeto, use o endereço de cada foto.
const capa = (tom: number) =>
  \`data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'%3E%3Crect width='4' height='3' fill='gray' fill-opacity='\${tom}'/%3E%3C/svg%3E\`

const fotos = [
  { id: 'serra', src: capa(0.3), alt: 'Serra ao amanhecer' },
  { id: 'praia', src: capa(0.45), alt: 'Praia vazia no fim da tarde' },
  { id: 'feira', src: capa(0.6), alt: 'Feira de rua' },
  { id: 'ponte', src: capa(0.75), alt: 'Ponte iluminada à noite' },
]
const selecionadas = ref<number[]>([])
</script>

<template>
  <VImageGallery v-model="selecionadas" :images="fotos" :columns="2" selectable multiple />
  <p>Fotos selecionadas: {{ selecionadas.length }}</p>
</template>`,
  },

  VKanbanBoard: {
    example: `<script setup lang="ts">
import { ref } from 'vue'
import { VKanbanBoard } from 'vueui-nova-kit'
import type { VKanbanColumn } from 'vueui-nova-kit'

const colunas = ref<VKanbanColumn[]>([
  {
    id: 'a-fazer',
    title: 'A fazer',
    items: [
      { id: 'WEB-148', code: 'WEB-148', title: 'Migrar o blog para o novo CMS', priority: 2, due: '21 out' },
      { id: 'WEB-130', code: 'WEB-130', title: 'Escrever os textos da home', priority: 1, due: '11 out' },
    ],
  },
  {
    id: 'andamento',
    title: 'Em andamento',
    items: [
      { id: 'WEB-112', code: 'WEB-112', title: 'Finalizar a navegação', priority: 3, progress: { done: 1, total: 3 }, due: 'Hoje', dueTone: 'warning' },
    ],
  },
  {
    id: 'concluido',
    title: 'Concluído',
    items: [{ id: 'WEB-101', code: 'WEB-101', title: 'Reunião de início com o cliente', done: true }],
  },
])
</script>

<template>
  <VKanbanBoard v-model:columns="colunas" :addable="false" aria-label="Quadro do site" />
</template>`,
  },

  VMasonryGrid: {
    example: `<script setup lang="ts">
import { VMasonryGrid, VMasonryItem } from 'vueui-nova-kit'

const fotos = [
  { id: 'serra', titulo: 'Serra ao amanhecer', categoria: 'Natureza', curtidas: 342, altura: 180 },
  { id: 'mesa', titulo: 'Mesa de trabalho', categoria: 'Design', curtidas: 128, altura: 110 },
  { id: 'vila', titulo: 'Vila de pescadores', categoria: 'Viagem', curtidas: 521, altura: 150 },
  { id: 'trilha', titulo: 'Trilha do cânion', categoria: 'Aventura', curtidas: 299, altura: 200 },
]
</script>

<template>
  <VMasonryGrid :cols="{ xs: 2, md: 3 }" :gap="4" aria-label="Fotos em destaque">
    <VMasonryItem
      v-for="foto in fotos"
      :id="foto.id"
      :key="foto.id"
      :title="foto.titulo"
      :category="foto.categoria"
      :likes="foto.curtidas"
    >
      <template #media>
        <div :style="{ height: foto.altura + 'px', background: 'var(--v-color-surface-muted)' }" />
      </template>
    </VMasonryItem>
  </VMasonryGrid>
</template>`,
  },

  VSnapGrid: {
    tagline: 'Canvas de construção com grade de encaixe, guias de alinhamento e réguas para editores e builders.',
    usageNotes:
      'Ligue `v-model:objects` (posições em px) e `v-model:selected`. Arrastar encaixa na grade e nas bordas/centros dos vizinhos, com guias tracejadas e um rótulo de posição; as 8 alças redimensionam com encaixe. Pelo teclado: Tab chega aos objetos, Enter seleciona, setas deslocam 1px e Shift + setas um passo da grade; cada mudança é anunciada num `aria-live`. Objetos com `disabled` ficam travados. O canvas rola por dentro quando os objetos passam da largura, sem estourar a página.',
    example: `<script setup lang="ts">
import { ref } from 'vue'
import { VSnapGrid } from 'vueui-nova-kit'

const objects = ref([
  { id: 'hero', label: 'Hero', x: 24, y: 24, w: 216, h: 96 },
  { id: 'card', label: 'Card', x: 24, y: 144, w: 192, h: 120 },
])
const selected = ref<string | null>('card')
</script>

<template>
  <VSnapGrid
    v-model:objects="objects"
    v-model:selected="selected"
    variant="rulers"
    size="medium"
    :height="340"
    aria-label="Canvas do editor"
  />
</template>`,
    playgroundArgs: {
      objects: [
        { id: 'hero', label: 'Hero', x: 24, y: 24, w: 216, h: 96 },
        { id: 'card', label: 'Card', x: 24, y: 144, w: 192, h: 120 },
        { id: 'cta', label: 'CTA', x: 264, y: 48, w: 144, h: 48 },
      ],
      selected: 'card',
    },
  },

  VSwipeRow: {
    example: `<script setup lang="ts">
import { ref } from 'vue'
import { VSwipeRow } from 'vueui-nova-kit'

const ultima = ref('nenhuma')
</script>

<template>
  <VSwipeRow
    :actions="[
      { key: 'arquivar', label: 'Arquivar' },
      { key: 'excluir', label: 'Excluir', intent: 'destructive' },
    ]"
    motion="expressive"
    @action="(acao) => (ultima = acao.label)"
  >
    <div style="padding: 16px; background: var(--v-color-surface)">
      <strong>Marina Duarte</strong>
      <div>Proposta revisada em anexo</div>
    </div>
  </VSwipeRow>
  <p>Última ação: {{ ultima }}</p>
</template>`,
  },

  VTable: {
    example: `<script setup lang="ts">
import { ref } from 'vue'
import { VTable } from 'vueui-nova-kit'

const columns = [
  { key: 'name', label: 'Nome', sortable: true },
  { key: 'role', label: 'Cargo', sortable: true },
  { key: 'lastActive', label: 'Último acesso' },
]
const rows = [
  { id: 1, name: 'Ana Carvalho', role: 'Designer de produto', lastActive: 'há 2 horas' },
  { id: 2, name: 'Bruno Lima', role: 'Engenheiro de front-end', lastActive: 'ontem' },
  { id: 3, name: 'Carla Souza', role: 'Gerente de produto', lastActive: 'há 5 horas' },
  { id: 4, name: 'Diego Rocha', role: 'Analista de dados', lastActive: 'há 3 dias' },
]
const rowActions = [
  { value: 'editar', label: 'Editar' },
  { value: 'remover', label: 'Remover', destructive: true },
]
const selecionados = ref<Array<string | number>>([])
</script>

<template>
  <VTable
    v-model:selected="selecionados"
    :columns="columns"
    :rows="rows"
    :row-actions="rowActions"
    :show-toolbar="false"
  />
</template>`,
  },

  VThumbnailGrid: {
    tagline: 'Grade responsiva de miniaturas para mídia, arquivos e galerias, com seleção e ações rápidas.',
    usageNotes:
      'Passe `items` com `id`, `label` e `meta`; imagens e capas de vídeo usam `src` (com lazy-load e fade-in) e arquivos mostram o ícone pela extensão. Sem seleção, ativar uma miniatura emite `open`; com `selection="single"` ou `"multiple"` (ou `variant="selectable"`), o `v-model` guarda os ids e cada mudança é anunciada. `actions` mostra ver, baixar e mais no hover e no foco, como botões irmãos da miniatura. Setas, Home e End navegam (roving tabindex).',
    example: `<script setup lang="ts">
import { ref } from 'vue'
import { VThumbnailGrid, type VThumbnailItem } from 'vueui-nova-kit'

const items: VThumbnailItem[] = [
  { id: 'montanhas', label: 'montanhas.jpg', meta: '2,4 MB · há 2 dias', src: '/img/montanhas.jpg', alt: 'Montanhas' },
  { id: 'guia', label: 'guia-da-marca.pdf', meta: '4,2 MB · há 5 dias' },
]
const selected = ref<string[]>([])
</script>

<template>
  <VThumbnailGrid
    v-model="selected"
    :items="items"
    selection="multiple"
    actions
    aria-label="Arquivos do projeto"
    @action="({ item, action }) => executar(action, item)"
  />
</template>`,
  },

  VTimeline: {
    example: `<script setup lang="ts">
import { VTimeline } from 'vueui-nova-kit'
import type { VTimelineItem } from 'vueui-nova-kit'

const etapas: VTimelineItem[] = [
  { id: 'pedido', title: 'Pedido confirmado', description: 'Pagamento aprovado por Pix.', time: '09:14' },
  { id: 'separacao', title: 'Separação no estoque', description: '3 itens conferidos.', time: '10:02' },
  { id: 'transporte', title: 'Em transporte', description: 'Saiu do centro de distribuição.', time: '11:30', state: 'current' },
  { id: 'entrega', title: 'Entrega', description: 'Prevista para amanhã.', state: 'upcoming' },
]
</script>

<template>
  <VTimeline :items="etapas" running :progress="0.6" aria-label="Andamento do pedido" />
</template>`,
  },

  VTimeRange: {
    example: `<script setup lang="ts">
import { ref } from 'vue'
import { VTimeRange } from 'vueui-nova-kit'

const inicio = ref('14:00')
const fim = ref('15:30')
</script>

<template>
  <VTimeRange
    v-model:start="inicio"
    v-model:end="fim"
    :step="15"
    :closable="false"
    start-label="Início"
    end-label="Fim"
  />
</template>`,
  },

  VWidgetCell: {
    tagline: 'Célula de dashboard para KPIs, gráficos, listas e chamadas, com cabeçalho, rodapé e estados.',
    usageNotes:
      'Escolha `variant` pelo conteúdo: `stat` (`value`, `delta`, `deltaCaption`), `chart` (gráfico no slot padrão), `list` (`items`), `action` (`description` + `actionLabel` → `action`) e `placeholder` (o tile inteiro vira botão e emite `add`). Dentro de grades, use `stretch` para ocupar a célula. `menu`, `closable` e `draggable` mostram os controles do cabeçalho; `selectable` adiciona um botão de seleção com `aria-pressed`; `loading` mostra um spinner sobre um véu e aplica `aria-busy`.',
    example: `<script setup lang="ts">
import { VCardGrid, VWidgetCell, iconRegistry } from 'vueui-nova-kit'

const carteira = iconRegistry.wallet
const maisVendidos = [
  { label: 'Plano Profissional', value: 128 },
  { label: 'Plano Equipe', value: 64 },
  { label: 'Plano Inicial', value: 37 },
]
</script>

<template>
  <VCardGrid :min-card-width="260" :gap="4" aria-label="Dashboard">
    <VWidgetCell
      stretch
      title="Receita total"
      subtitle="Este mês"
      :icon="carteira"
      value="R$ 24.780"
      delta="+12%"
      delta-caption="vs. mês passado"
      updated-label="Atualizado há 2 min"
    />
    <VWidgetCell stretch variant="list" title="Mais vendidos" subtitle="Este mês" :items="maisVendidos" />
  </VCardGrid>
</template>`,
  },

  motionTokens: {
    title: 'Tokens de motion em JS',
    description:
      'As durações e curvas da lib como constantes JavaScript, com os mesmos valores das variáveis CSS `--v-motion-*` e `--v-ease-*`. Servem para animação feita por script.',
    usageNotes:
      'No CSS, use as variáveis `--v-motion-*` e `--v-ease-*`. Use estas constantes quando quem anima é o script (Web Animations API, `requestAnimationFrame`) ou quando o código fica fora dos componentes, como numa landing. `vMotionDuration(nome)` devolve `0` quando o sistema pede movimento reduzido. A regra da lib: entrar com `out`, mover o que já está na tela com `inOut`, sair com `in` e mais rápido que a entrada.',
    example: `import { V_MOTION_EASING, vMotionDuration } from 'vueui-nova-kit'

// entrada de um painel com a Web Animations API
painel.animate(
  [
    { opacity: 0, transform: 'translateY(4px)' },
    { opacity: 1, transform: 'none' },
  ],
  { duration: vMotionDuration('enter'), easing: V_MOTION_EASING.out },
)`,
    returns: [
      { name: 'V_MOTION_DURATION', type: '{ press: 100, hover: 150, ui: 200, enter: 220, exit: 150, layout: 250, emphasis: 300 }', description: 'Durações em ms, por intenção.' },
      { name: 'V_MOTION_EASING', type: '{ out, inOut, in, spring }', description: 'Curvas como texto `cubic-bezier(...)`, prontas para CSS ou Web Animations.' },
      { name: 'V_MOTION_DISTANCE', type: '{ rise: 4, scaleFrom: 0.98, pressScale: 0.98, stagger: 40 }', description: 'Deslocamento (px), escalas e intervalo de cascata (ms) usados nas entradas.' },
      { name: 'vPrefersReducedMotion', type: '() => boolean', description: 'Verdadeiro quando o sistema pede menos movimento. Seguro no servidor.' },
      { name: 'vMotionDuration', type: '(name) => number', description: 'A duração em ms, ou 0 com movimento reduzido.' },
    ],
    api: {
      V_MOTION_DURATION: 'Durações em ms: press, hover, ui, enter, exit, layout e emphasis.',
      V_MOTION_EASING: 'Curvas out, inOut, in e spring (sem quique visível).',
      V_MOTION_DISTANCE: 'Subida de 4px, escala inicial de overlays, escala do press e intervalo de cascata.',
      vPrefersReducedMotion: 'Lê `prefers-reduced-motion: reduce`; devolve false fora do navegador.',
      vMotionDuration: 'Duração efetiva em ms: 0 quando o sistema pede movimento reduzido.',
      VMotionDurationName: 'Nomes aceitos por `vMotionDuration`.',
      VMotionEasingName: 'Nomes das curvas de `V_MOTION_EASING`.',
    },
    demo: true,
  },

  gestures: {
    description:
      'Utilitários puros de gesto (sem DOM): resistência elástica fora do intervalo e decisão de concluir um swipe a partir do deslocamento e da velocidade.',
    usageNotes:
      'Use com `usePointerDrag` ou com o seu próprio ponteiro. `rubberBand` amortece valores além de `min`/`max`; `snapFromVelocity` devolve se o gesto deve completar (threshold ou flick). `GESTURE_DEFAULTS` expõe os números padrão da lib.',
    example: `import { rubberBand, snapFromVelocity, GESTURE_DEFAULTS } from 'vueui-nova-kit'

const offset = rubberBand(delta, -120, 0)
if (snapFromVelocity(-offset, velocity, GESTURE_DEFAULTS.swipeThreshold)) {
  // conclui o swipe
}`,
    returns: [
      { name: 'rubberBand', type: '(value, min, max, factor?) => number', description: 'Devolve o valor com resistência elástica fora de [min, max].' },
      { name: 'snapFromVelocity', type: '(offset, velocity, threshold?, flick?) => boolean', description: 'Indica se o gesto deve completar, por distância ou por flick.' },
      { name: 'GESTURE_DEFAULTS', type: '{ swipeThreshold, flickVelocity, rubberBandFactor }', description: 'Limiares padrão usados pelos componentes de swipe.' },
    ],
    api: {
      rubberBand: 'Aplica um fator de resistência quando o valor sai do intervalo permitido.',
      snapFromVelocity: 'Retorna true se o deslocamento passa do limiar ou se a velocidade caracteriza um flick.',
      GESTURE_DEFAULTS: 'Constantes: swipeThreshold 80, flickVelocity 0.5, rubberBandFactor 0.35.',
    },
    demo: true,
  },

  springs: {
    description:
      'Utilitários de mola amortecida, sem DOM: um passo de integração (`springStep`), presets (`snappy`, `bouncy`, `critical`) e leituras visuais derivadas do progresso.',
    usageNotes:
      'Para animar um número reativo na interface, prefira `useSpringValue`, que já chama `springStep` a cada frame e respeita `prefers-reduced-motion`. Esta API serve quando você mesmo conduz o loop ou precisa dos presets/leituras.',
    example: `import { springStep, SPRING_PRESETS } from 'vueui-nova-kit'

let value = 0
let velocity = 0
const target = 1
function tick() {
  const step = springStep(value, target, velocity, 180, 18)
  value = step.value
  velocity = step.velocity
}`,
    returns: [
      { name: 'springStep', type: '(current, target, velocity, stiffness?, damping?, dt?) => { value, velocity }', description: 'Avança um frame da mola amortecida.' },
      { name: 'SPRING_PRESETS', type: '{ snappy, bouncy, critical }', description: 'Presets com visualDuration e bounce.' },
      { name: 'zetaFromBounce', type: '(bounce: number) => number', description: 'Converte bounce no fator de amortecimento ζ.' },
      { name: 'springReadings', type: '(t, doneOpacity?, strikeLag?) => leituras visuais', description: 'Escala, opacidade e offset derivados do progresso da mola.' },
    ],
    api: {
      springStep: 'Um passo de mola amortecida (sem dependências externas).',
      SPRING_PRESETS: 'Presets snappy, bouncy e critical (visualDuration e bounce).',
      zetaFromBounce: 'Converte o bounce de um preset no amortecimento ζ.',
      springReadings: 'Leituras visuais (fillScale, boxScale, tickOffset, wordOpacity, ruleScale) a partir do progresso t.',
    },
    demo: true,
  },

  useAudioRecorder: {
    description:
      'Captura de microfone para o VAudioRecorder: status, tempo, níveis (0–1) e o `blob` gravado via MediaRecorder.',
    usageNotes:
      'Ligue `status` à prop `state` do `VAudioRecorder` (começa em `idle` antes da primeira tomada). Trate permissão negada e navegadores sem `MediaRecorder` com `isAudioRecordingSupported()` e o `error` devolvido.',
    example: `<script setup lang="ts">
import { VAudioRecorder, useAudioRecorder } from 'vueui-nova-kit'

const rec = useAudioRecorder()
</script>

<template>
  <VAudioRecorder
    v-if="rec.status.value !== 'idle'"
    :state="rec.status.value"
    :elapsed="rec.elapsed.value"
    :duration="rec.duration.value"
    :levels="rec.levels.value"
    @pause="rec.pause"
    @resume="rec.resume"
    @save="rec.save"
    @play="rec.play"
    @stop="rec.stop"
    @discard="rec.discard"
  />
</template>`,
    returns: [
      { name: 'status', type: "Ref<'idle' | 'recording' | 'paused' | 'ready' | 'playing'>", description: 'Estado da captura; ligue à prop `state` do VAudioRecorder.' },
      { name: 'elapsed', type: 'Ref<number>', description: 'Segundos da tomada atual.' },
      { name: 'duration', type: 'Ref<number>', description: 'Duração do áudio salvo.' },
      { name: 'levels', type: 'Ref<number[]>', description: 'Amostras de amplitude 0–1 para a waveform.' },
      { name: 'blob', type: 'Ref<Blob | null>', description: 'Arquivo gravado após `save`.' },
      { name: 'error', type: 'Ref<string | null>', description: 'Falha de permissão ou de suporte do navegador.' },
    ],
    api: {
      useAudioRecorder: 'Inicia a captura via getUserMedia + MediaRecorder e devolve estado reativo para o VAudioRecorder.',
      isAudioRecordingSupported: 'Indica se o ambiente atual expõe MediaRecorder e getUserMedia.',
    },
    demo: true,
  },

  usePointerDrag: {
    description:
      'Arraste por ponteiro em um elemento, com eixo (`x`, `y` ou ambos), limites, rubber band e velocidade no `pointerup`.',
    usageNotes:
      'Passe um `ref` do elemento e ligue `onPointerDown`, `onPointerMove` e `onPointerUp`. Com `rubberBand` e `min`/`max`, o offset resiste além dos limites. `onCommit` recebe o deslocamento e a velocidade no fim do gesto.',
    example: `<script setup lang="ts">
import { ref } from 'vue'
import { usePointerDrag } from 'vueui-nova-kit'

const el = ref<HTMLElement | null>(null)
const { offset, dragging, onPointerDown, onPointerMove, onPointerUp } = usePointerDrag(el, {
  axis: 'x',
  min: -80,
  max: 80,
  rubberBand: true,
})
</script>

<template>
  <div
    ref="el"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    :style="{ transform: \`translateX(\${offset}px)\` }"
  >
    Arraste
  </div>
</template>`,
    returns: [
      { name: 'offset', type: 'Ref<number>', description: 'Deslocamento atual no eixo escolhido.' },
      { name: 'dragging', type: 'Ref<boolean>', description: 'True enquanto o ponteiro estiver capturado.' },
      { name: 'onPointerDown / Move / Up', type: '(event: PointerEvent) => void', description: 'Handlers para ligar no elemento.' },
      { name: 'snapFromVelocity', type: 'typeof snapFromVelocity', description: 'O mesmo helper de `gestures`, para decidir se o gesto completa.' },
      { name: 'reset', type: '() => void', description: 'Zera offset, velocidade e o estado de arraste.' },
    ],
    api: {
      usePointerDrag: 'Liga listeners de ponteiro a um elemento e expõe offset, velocidade e helpers de commit.',
    },
    demo: true,
  },

  useReducedMotion: {
    description:
      'Ref que acompanha `prefers-reduced-motion: reduce`. Use para desligar ou encurtar animações.',
    usageNotes:
      'O valor só sincroniza no cliente (`onMounted`). `isMotionDisabled(level, reduced)` é um atalho: retorna true quando o nível do componente é `none` ou quando o usuário pediu movimento reduzido.',
    example: `<script setup lang="ts">
import { useReducedMotion, isMotionDisabled } from 'vueui-nova-kit'

const reduced = useReducedMotion()
const skip = isMotionDisabled('default', reduced.value)
</script>`,
    returns: [
      { name: '(retorno de useReducedMotion)', type: 'Ref<boolean>', description: 'True quando o sistema pede movimento reduzido.' },
      { name: 'isMotionDisabled', type: "(level: 'default' | 'expressive' | 'none', reduced: boolean) => boolean", description: 'Combina o nível de motion do componente com a preferência do usuário.' },
    ],
    api: {
      useReducedMotion: 'Observa a media query prefers-reduced-motion e devolve um Ref<boolean>.',
      isMotionDisabled: 'True se o nível for none ou se reduced for true.',
    },
    demo: true,
  },

  useSpringValue: {
    description:
      'Anima um número até o alvo com uma mola amortecida (`springStep`). Respeita `useReducedMotion` e pode pular a transição com `immediate`.',
    usageNotes:
      'Passe um `Ref<number>` como alvo. O retorno `value` é o número interpolado; `jump` vai ao valor sem animar; `start` retoma o loop. Ajuste `stiffness` (padrão 180) e `damping` (18) se precisar de outra curva.',
    example: `<script setup lang="ts">
import { ref } from 'vue'
import { useSpringValue, VButton } from 'vueui-nova-kit'

const target = ref(24)
const { value } = useSpringValue(target)
</script>

<template>
  <VButton @click="target = target === 24 ? 80 : 24">Alternar</VButton>
  <div :style="{ width: value + '%' }" />
</template>`,
    returns: [
      { name: 'value', type: 'Ref<number>', description: 'Valor interpolado da mola.' },
      { name: 'jump', type: '(next: number) => void', description: 'Define o valor imediatamente, cancelando o frame em curso.' },
      { name: 'start', type: '() => void', description: 'Reinicia a animação em direção ao alvo atual.' },
    ],
    api: {
      useSpringValue: 'Observa um Ref alvo e anima um valor com mola, pulando a transição se o movimento reduzido estiver ativo.',
    },
    demo: true,
  },

  useTheme: {
    description:
      'Lê e aplica o tema (`light`, `dark` ou `system`) num elemento via `data-theme`, com persistência opcional no localStorage.',
    usageNotes:
      'Por padrão o alvo é `document.documentElement` e a chave é `v-theme` — a mesma usada pelo header desta documentação. Num demo isolado, passe `target` e `storageKey: false` para não alterar o tema da página. `toggleTheme` alterna entre claro e escuro com base no tema resolvido.',
    example: `<script setup lang="ts">
import { useTheme, VButton } from 'vueui-nova-kit'

const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme()
</script>

<template>
  <p>Preferência: {{ theme }} · resolvido: {{ resolvedTheme }}</p>
  <VButton @click="toggleTheme">Alternar tema</VButton>
</template>`,
    returns: [
      { name: 'theme', type: "Ref<'light' | 'dark' | 'system'>", description: 'Preferência escolhida pelo usuário.' },
      { name: 'resolvedTheme', type: "ComputedRef<'light' | 'dark'>", description: 'Tema efetivo, resolvendo `system` com prefers-color-scheme.' },
      { name: 'setTheme', type: "(t: 'light' | 'dark' | 'system') => void", description: 'Aplica o tema no alvo e persiste se houver storageKey.' },
      { name: 'toggleTheme', type: '() => void', description: 'Alterna entre claro e escuro a partir do tema resolvido.' },
    ],
    api: {
      useTheme: 'Sincroniza a preferência de tema com data-theme e, opcionalmente, com o localStorage.',
      VTheme: "União 'light' | 'dark' | 'system'.",
      UseThemeOptions: 'target, storageKey e default controlam onde e como o tema é persistido.',
      UseThemeReturn: 'theme, resolvedTheme, setTheme e toggleTheme.',
    },
    demo: true,
  },

  useWarmTooltipGroup: {
    description:
      'Grupo de tooltips “aquecidos”: depois que o primeiro aparece, trocar de item não reaplica o atraso de exibição.',
    usageNotes:
      'Chame `onGroupEnter` ao entrar no grupo e `onGroupLeave` ao sair. `getShowDelay(baseDelay)` devolve 0 enquanto o grupo estiver quente (e o delay normal depois do cooldown). É o que o VTooltip usa internamente em listas densas.',
    example: `<script setup lang="ts">
import { VButton, VTooltip } from 'vueui-nova-kit'
</script>

<template>
  <div style="display: flex; gap: 8px">
    <VTooltip v-for="label in ['Cortar', 'Copiar', 'Colar']" :key="label" :content="label" warm-group="editor">
      <VButton size="sm" variant="ghost">{{ label }}</VButton>
    </VTooltip>
  </div>
</template>`,
    returns: [
      { name: 'getShowDelay', type: '(baseDelay?: number) => number', description: '0 se o grupo está quente; caso contrário o delay base (padrão 400 ms).' },
      { name: 'onGroupEnter', type: '() => void', description: 'Marca o grupo como quente.' },
      { name: 'onGroupLeave', type: '() => void', description: 'Inicia o cooldown que esfria o grupo.' },
      { name: 'isWarm', type: '() => boolean', description: 'Indica se o atraso ainda deve ser ignorado.' },
    ],
    api: {
      useWarmTooltipGroup: 'Compartilha um relógio de “aquecimento” para tooltips vizinhos.',
    },
    demo: true,
  },
}
