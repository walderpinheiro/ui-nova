import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import VCanvasGrid from './VCanvasGrid.vue'
import type { VCanvasGridObject } from './VCanvasGrid.types'

const board: VCanvasGridObject[] = [
  { id: 'header', label: 'Cabeçalho', x: 48, y: 32, w: 320, h: 64 },
  { id: 'hero', label: 'Hero', x: 48, y: 128, w: 208, h: 144 },
  { id: 'card', label: 'Card', x: 288, y: 128, w: 160, h: 144 },
  { id: 'footer', label: 'Rodapé (travado)', x: 48, y: 304, w: 400, h: 48, disabled: true },
]

const meta = {
  parameters: {
    docs: {
      description: {
        component:
          '`VCanvasGrid` é o workspace infinito com grade de encaixe para editores e construtores visuais. Pan (modo mão, Espaço + arrastar, botão do meio ou setas com o canvas focado), zoom (Ctrl + roda, Ctrl +/−/0 ou os botões; `v-model:zoom`), objetos (`v-model:objects`) com seleção, 8 alças, encaixe na grade e nos vizinhos com guias, barra flutuante (comentar, duplicar, excluir) e minimapa clicável. Use `variant` (`lines`, `dots`, `dense`, `presentation`) e `size` (`compact` 8px, `default` 16px, `wide` 32px).',
      },
    },
  },
  title: 'grid/VCanvasGrid',
  component: VCanvasGrid,
  tags: ['autodocs'],
  args: { variant: 'lines', size: 'default', snap: true, showControls: true, showMinimap: true, showToolbar: true, height: 380, disabled: false },
  argTypes: {
    variant: { control: 'select', options: ['lines', 'dots', 'dense', 'presentation'] },
    size: { control: 'select', options: ['compact', 'default', 'wide'] },
  },
} satisfies Meta<typeof VCanvasGrid>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: {
    docs: { description: { story: 'Canvas com quatro blocos. Arraste para mover (encaixa a cada 16px), selecione para ver as alças e a barra de ações, use os controles de zoom e o minimapa. Com o canvas focado, as setas movem a vista; com um bloco focado, as setas o deslocam 1px (Shift: um passo da grade) e Delete o exclui.' } },
  },
  render: (args) => ({
    components: { VCanvasGrid },
    setup: () => ({ args, objects: ref(board.map((b) => ({ ...b }))), selected: ref<string | null>('card'), zoom: ref(1), pan: ref({ x: 0, y: 0 }) }),
    template: `<VCanvasGrid v-bind="args" v-model:objects="objects" v-model:selected="selected" v-model:zoom="zoom" v-model:pan="pan" aria-label="Quadro do editor" />`,
  }),
}

export const InContext: Story = {
  parameters: {
    docs: { description: { story: 'Construtor de páginas: o slot `object` desenha cada bloco com conteúdo próprio, e um painel externo mostra zoom, posição da vista e o objeto selecionado (tudo via `v-model`). Comentários disparam o evento `comment`.' } },
  },
  render: () => ({
    components: { VCanvasGrid },
    setup: () => {
      const objects = ref(board.map((b) => ({ ...b })))
      const selected = ref<string | null>('hero')
      const zoom = ref(1)
      const pan = ref({ x: 16, y: 8 })
      const comments = ref<string[]>([])
      return { objects, selected, zoom, pan, comments }
    },
    template: `
      <div style="display:flex;flex-direction:column;gap:10px">
        <VCanvasGrid variant="dots" v-model:objects="objects" v-model:selected="selected" v-model:zoom="zoom" v-model:pan="pan" :height="420" aria-label="Construtor de páginas" @comment="comments.push($event.id)">
          <template #object="{ object, selected: isSel }">
            <div style="display:flex;flex-direction:column;gap:6px;width:100%;height:100%;pointer-events:none">
              <strong style="font-size:12px">{{ object.label }}</strong>
              <span v-for="n in Math.max(1, Math.floor(object.h / 40))" :key="n" :style="'height:6px;border-radius:3px;background:var(--v-color-surface-muted);width:' + (90 - n * 12) + '%'" />
              <span v-if="isSel" style="margin-top:auto;font-size:11px;color:var(--v-color-primary-text)">{{ object.w }} × {{ object.h }}</span>
            </div>
          </template>
        </VCanvasGrid>
        <p style="margin:0;font-size:13px;color:var(--v-color-text-muted)">Zoom {{ Math.round(zoom * 100) }}% · vista ({{ pan.x }}, {{ pan.y }}) · selecionado: {{ selected ?? 'nenhum' }} · comentários: {{ comments.length }}</p>
      </div>
    `,
  }),
}

const few: VCanvasGridObject[] = [
  { id: 'a', label: 'A', x: 32, y: 32, w: 96, h: 64 },
  { id: 'b', label: 'B', x: 160, y: 64, w: 80, h: 80 },
]

export const Variants: Story = {
  parameters: {
    docs: { description: { story: '**lines** (linhas sólidas), **dots** (pontos discretos), **dense** (linhas menores + maiores a cada 4 passos, para precisão) e **presentation** (espaçamento amplo para visão geral).' } },
  },
  render: () => ({
    components: { VCanvasGrid },
    setup: () => ({ variants: ['lines', 'dots', 'dense', 'presentation'], sets: Object.fromEntries(['lines', 'dots', 'dense', 'presentation'].map((v) => [v, ref(few.map((f) => ({ ...f })))])) }),
    template: `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:16px">
        <div v-for="v in variants" :key="v" :data-test-id="'docs-canvasgrid-variant-' + v">
          <p style="margin:0 0 6px;font-size:12px;color:var(--v-color-text-muted)">{{ v }}</p>
          <VCanvasGrid :variant="v" :height="200" :show-minimap="false" v-model:objects="sets[v].value" :aria-label="'Grade ' + v" />
        </div>
      </div>
    `,
  }),
}

export const Sizes: Story = {
  parameters: {
    docs: { description: { story: 'Densidade: `compact` (8px), `default` (16px, padrão) e `wide` (32px). O passo define o encaixe e o salto de Shift + setas.' } },
  },
  render: () => ({
    components: { VCanvasGrid },
    setup: () => ({ sizes: ['compact', 'default', 'wide'], sets: Object.fromEntries(['compact', 'default', 'wide'].map((v) => [v, ref(few.map((f) => ({ ...f })))])) }),
    template: `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:16px">
        <div v-for="s in sizes" :key="s" :data-test-id="'docs-canvasgrid-size-' + s">
          <p style="margin:0 0 6px;font-size:12px;color:var(--v-color-text-muted)">{{ s }}</p>
          <VCanvasGrid :size="s" :height="200" :show-minimap="false" v-model:objects="sets[s].value" :aria-label="'Densidade ' + s" />
        </div>
      </div>
    `,
  }),
}

export const States: Story = {
  parameters: {
    docs: { description: { story: 'Estados: **ocioso**, **hover** (contorno tracejado), **selecionando** (caixa com alças), **encaixando** (guias durante o arrasto), **foco** (anel de foco no objeto ou no canvas) e **desativado** (`disabled`: sem pan, zoom nem edição).' } },
  },
  render: () => ({
    components: { VCanvasGrid },
    setup: () => ({ objects: ref(few.map((f) => ({ ...f }))), selected: ref('b'), off: ref(few.map((f) => ({ ...f }))) }),
    template: `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:16px">
        <div data-test-id="docs-canvasgrid-state-selecting"><p style="margin:0 0 6px;font-size:12px;color:var(--v-color-text-muted)">selecionando</p>
          <VCanvasGrid :height="220" :show-minimap="false" v-model:objects="objects" v-model:selected="selected" aria-label="Selecionando" /></div>
        <div data-test-id="docs-canvasgrid-state-disabled"><p style="margin:0 0 6px;font-size:12px;color:var(--v-color-text-muted)">desativado</p>
          <VCanvasGrid :height="220" :show-minimap="false" :objects="off" disabled aria-label="Desativado" /></div>
      </div>
    `,
  }),
}

export const Zoomed: Story = {
  parameters: { docs: { description: { story: 'Zoom inicial de 150% (`zoom`).' } } },
  args: { zoom: 1.5, objects: board },
}

export const WithoutControls: Story = {
  parameters: { docs: { description: { story: 'Sem controles nem minimapa: zoom e pan só pelo teclado, roda e gestos.' } } },
  args: { showControls: false, showMinimap: false, objects: board },
}
