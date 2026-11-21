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
      'Monte um `VToastStack` no layout da aplicação e chame `push` no ref (ou use a fila compartilhada) para enfileirar mensagens. Cada item some sozinho quando `duration` acaba, ou pelo botão de fechar.',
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

  VCanvasGrid: {
    tagline: 'Workspace infinito com grade de encaixe, pan, zoom e minimapa para editores e construtores visuais.',
    usageNotes:
      'Dê ao canvas uma altura (`height`) e ligue `v-model:objects` e `v-model:selected`. Com o canvas focado, as setas movem a vista e Ctrl +/−/0 controlam o zoom; Ctrl + roda (ou pinça) dá zoom no cursor, e a roda sem modificador continua rolando a página. Espaço + arrastar, o botão do meio ou o modo mão movem a vista. Com um objeto focado, setas deslocam 1px (Shift: um passo da grade), Enter seleciona, Delete exclui e Esc devolve o foco ao canvas. O slot `object` desenha o conteúdo de cada bloco.',
    example: `<script setup lang="ts">
import { ref } from 'vue'
import { VCanvasGrid, type VCanvasGridObject } from 'vueui-nova-kit'

const objects = ref<VCanvasGridObject[]>([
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
    @comment="({ id }) => abrirComentarios(id)"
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

  VDashboardColumn: {
    tagline: 'Coluna do dashboard que empilha widgets, com cabeçalho, recolhimento, redimensionamento e zona de largada.',
    usageNotes:
      'Coloque as colunas lado a lado num container flex (com `flex-wrap` para telas estreitas). `variant="fluid"` divide o espaço; `fixed` usa `size` ou `v-model:width`. Com `resizable`, a borda direita é um separador operável por ponteiro e por setas (Shift acelera, Home/End vão aos limites). `variant="collapsible"` + `v-model:collapsed` mostra o botão com `aria-expanded`. Com `droppable`, arrastar sobre a coluna revela a zona de largada e soltar emite `drop` (anunciado num `aria-live`).',
    example: `<script setup lang="ts">
import { ref } from 'vue'
import { VDashboardColumn, VStatCard } from 'vueui-nova-kit'

const collapsed = ref(false)
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start">
    <VDashboardColumn title="Visão geral" variant="collapsible" v-model:collapsed="collapsed" menu>
      <VStatCard label="Usuários" value="12.486" delta="+12%" size="sm" />
      <VStatCard label="Sessões" value="8.421" delta="+8%" size="sm" />
    </VDashboardColumn>
    <VDashboardColumn title="Conversões" variant="fluid" droppable @drop="onDrop">
      <VStatCard label="Conversão" value="3,6%" delta="+0,8%" size="sm" />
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

  VSnapGrid: {
    tagline: 'Canvas de construção com grade de encaixe, guias de alinhamento e réguas para editores e builders.',
    usageNotes:
      'Ligue `v-model:objects` (posições em px) e `v-model:selected`. Arrastar encaixa na grade e nas bordas/centros dos vizinhos, com guias tracejadas e um rótulo de posição; as 8 alças redimensionam com encaixe. Pelo teclado: Tab chega aos objetos, Enter seleciona, setas deslocam 1px e Shift + setas um passo da grade; cada mudança é anunciada num `aria-live`. Objetos com `disabled` ficam travados. O canvas rola por dentro quando os objetos passam da largura, sem estourar a página.',
    example: `<script setup lang="ts">
import { ref } from 'vue'
import { VSnapGrid, type VSnapGridObject } from 'vueui-nova-kit'

const objects = ref<VSnapGridObject[]>([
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

  VWidgetCell: {
    tagline: 'Célula de dashboard para KPIs, gráficos, listas e chamadas, com cabeçalho, rodapé e estados.',
    usageNotes:
      'Escolha `variant` pelo conteúdo: `stat` (`value`, `delta`, `deltaCaption`), `chart` (gráfico no slot padrão), `list` (`items`), `action` (`description` + `actionLabel` → `action`) e `placeholder` (o tile inteiro vira botão e emite `add`). Dentro de grades, use `stretch` para ocupar a célula. `menu`, `closable` e `draggable` mostram os controles do cabeçalho; `selectable` adiciona um botão de seleção com `aria-pressed`; `loading` aplica spinner, shimmer e `aria-busy`.',
    example: `<script setup lang="ts">
import { VCardGrid, VWidgetCell } from 'vueui-nova-kit'
import wallet from '@iconify-icons/keyline-icons/wallet'
</script>

<template>
  <VCardGrid :min-card-width="260" :gap="4" aria-label="Dashboard">
    <VWidgetCell
      stretch
      title="Receita total"
      subtitle="Este mês"
      :icon="wallet"
      value="R$ 24.780"
      delta="+12%"
      delta-caption="vs. mês passado"
      footer-label="Ver detalhes"
      updated-label="Atualizado há 2 min"
      menu
    />
    <VWidgetCell stretch variant="placeholder" action-label="Adicionar widget" @add="abrirSeletor" />
  </VCardGrid>
</template>`,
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
