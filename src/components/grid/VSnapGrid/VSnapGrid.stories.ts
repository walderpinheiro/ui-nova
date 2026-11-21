import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import VSwitch from '../../form/VSwitch/VSwitch.vue'
import VSegmentedControl from '../../navigation/VSegmentedControl/VSegmentedControl.vue'
import VSnapGrid from './VSnapGrid.vue'
import type { VSnapGridObject } from './VSnapGrid.types'

const layers: VSnapGridObject[] = [
  { id: 'hero-section', label: 'Hero', x: 24, y: 24, w: 216, h: 96 },
  { id: 'image', label: 'Imagem', x: 264, y: 24, w: 144, h: 96 },
  { id: 'card', label: 'Card do produto', x: 24, y: 144, w: 192, h: 120 },
  { id: 'button', label: 'Botão', x: 240, y: 168, w: 120, h: 48 },
  { id: 'text', label: 'Texto (travado)', x: 384, y: 168, w: 120, h: 48, disabled: true },
]

const meta = {
  parameters: {
    docs: {
      description: {
        component:
          '`VSnapGrid` é o canvas de construção com grade de encaixe para editores, builders e áreas de arrastar e soltar. Objetos (`v-model:objects`) são arrastados com atração magnética à grade e às bordas/centros dos vizinhos (com guias de alinhamento), redimensionados pelas 8 alças e movidos pelo teclado (setas: 1px; Shift + setas: um passo da grade). Use `variant` (`visible`, `subtle`, `magnetic`, `rulers`), `size` (`fine` 8px, `medium` 24px, `coarse` 48px) ou `gridSize`, e os interruptores `snap`, `snapToObjects`, `showGuides` e `showRulers`.',
      },
    },
  },
  title: 'grid/VSnapGrid',
  component: VSnapGrid,
  tags: ['autodocs'],
  args: { variant: 'visible', size: 'medium', snap: true, snapToObjects: true, showGuides: true, showRulers: false, height: 320, disabled: false },
  argTypes: {
    variant: { control: 'select', options: ['visible', 'subtle', 'magnetic', 'rulers'] },
    size: { control: 'select', options: ['fine', 'medium', 'coarse'] },
  },
} satisfies Meta<typeof VSnapGrid>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: {
    docs: { description: { story: 'Arraste os blocos: eles encaixam na grade de 24px e se alinham aos vizinhos (guias tracejadas). Clique para selecionar e use as alças para redimensionar; o bloco "Texto" está travado.' } },
  },
  render: (args) => ({
    components: { VSnapGrid },
    setup: () => ({ args, objects: ref(layers.map((l) => ({ ...l }))), selected: ref<string | null>('card') }),
    template: `<VSnapGrid v-bind="args" v-model:objects="objects" v-model:selected="selected" aria-label="Canvas do editor" />`,
  }),
}

export const InContext: Story = {
  parameters: {
    docs: { description: { story: 'Editor completo: painel de camadas (selecionar pelo nome), canvas com réguas e painel de grade com densidade e interruptores (grade, réguas, guias, encaixe magnético e encaixe em objetos).' } },
  },
  render: () => ({
    components: { VSnapGrid, VSwitch, VSegmentedControl },
    setup: () => {
      const objects = ref(layers.map((l) => ({ ...l })))
      const selected = ref<string | null>('card')
      const size = ref<'fine' | 'medium' | 'coarse'>('medium')
      const showGrid = ref(true)
      const rulers = ref(true)
      const guides = ref(true)
      const magnetic = ref(true)
      const toObjects = ref(true)
      return { objects, selected, size, showGrid, rulers, guides, magnetic, toObjects }
    },
    template: `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:12px;align-items:start">
        <nav aria-label="Camadas" data-test-id="v-snap-grid-layers" style="border:1px solid var(--v-color-border);border-radius:12px;padding:8px;display:flex;flex-direction:column;gap:2px">
          <strong style="font-size:13px;padding:4px 8px">Camadas</strong>
          <button v-for="o in objects" :key="o.id" type="button" :aria-pressed="String(selected === o.id)" @click="selected = o.id"
            :style="'text-align:left;border:0;border-radius:8px;padding:6px 8px;font:inherit;font-size:13px;cursor:pointer;color:var(--v-color-text);background:' + (selected === o.id ? 'color-mix(in srgb, var(--v-color-primary) 16%, transparent)' : 'transparent')">{{ o.label }}</button>
        </nav>
        <div style="grid-column:span 2;min-width:0">
          <VSnapGrid variant="rulers" :show-rulers="rulers" :hide-grid="!showGrid" :size="size" :snap="magnetic" :snap-to-objects="toObjects" :show-guides="guides" v-model:objects="objects" v-model:selected="selected" :height="340" aria-label="Canvas do editor" />
        </div>
        <section aria-label="Grade" style="border:1px solid var(--v-color-border);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:10px;font-size:13px">
          <strong>Grade</strong>
          <VSegmentedControl v-model="size" aria-label="Densidade" :options="[{ value: 'fine', label: '8px' }, { value: 'medium', label: '24px' }, { value: 'coarse', label: '48px' }]" />
          <VSwitch v-model="showGrid" label="Mostrar grade" data-test-id="v-snap-grid-panel-grid-toggle" />
          <VSwitch v-model="rulers" label="Réguas" data-test-id="v-snap-grid-panel-show-rulers" />
          <VSwitch v-model="guides" label="Guias" data-test-id="v-snap-grid-panel-show-guides" />
          <VSwitch v-model="magnetic" label="Encaixe magnético" data-test-id="v-snap-grid-panel-magnetic-snapping" />
          <VSwitch v-model="toObjects" label="Encaixar em objetos" data-test-id="v-snap-grid-panel-snap-objects" />
        </section>
      </div>
    `,
  }),
}

const small: VSnapGridObject[] = [
  { id: 'a', label: 'A', x: 24, y: 24, w: 72, h: 72 },
  { id: 'b', label: 'B', x: 120, y: 48, w: 96, h: 48 },
]

export const Variants: Story = {
  parameters: {
    docs: { description: { story: '**visible** (pontos e linhas), **subtle** (linhas quase invisíveis), **magnetic** (só pontos de encaixe) e **rulers** (grade com réguas numeradas).' } },
  },
  render: () => ({
    components: { VSnapGrid },
    setup: () => ({ variants: ['visible', 'subtle', 'magnetic', 'rulers'], sets: Object.fromEntries(['visible', 'subtle', 'magnetic', 'rulers'].map((v) => [v, ref(small.map((s) => ({ ...s })))])) }),
    template: `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:16px">
        <div v-for="v in variants" :key="v" :data-test-id="'docs-snap-grid-variant-' + v">
          <p style="margin:0 0 6px;font-size:12px;color:var(--v-color-text-muted)">{{ v }}</p>
          <VSnapGrid :variant="v" :height="180" v-model:objects="sets[v].value" :aria-label="'Grade ' + v" />
        </div>
      </div>
    `,
  }),
}

export const Sizes: Story = {
  parameters: {
    docs: { description: { story: 'Densidade da grade: `fine` (8px), `medium` (24px, padrão) e `coarse` (48px). O passo também define o salto de Shift + setas.' } },
  },
  render: () => ({
    components: { VSnapGrid },
    setup: () => ({ sizes: ['fine', 'medium', 'coarse'], sets: Object.fromEntries(['fine', 'medium', 'coarse'].map((v) => [v, ref(small.map((s) => ({ ...s })))])) }),
    template: `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:16px">
        <div v-for="s in sizes" :key="s" :data-test-id="'docs-snap-grid-size-' + s">
          <p style="margin:0 0 6px;font-size:12px;color:var(--v-color-text-muted)">{{ s }}</p>
          <VSnapGrid :size="s" :height="180" v-model:objects="sets[s].value" :aria-label="'Densidade ' + s" />
        </div>
      </div>
    `,
  }),
}

export const States: Story = {
  parameters: {
    docs: { description: { story: 'Estados dos objetos: **padrão**, **hover** (contorno), **selecionado** (contorno sólido e 8 alças), **encaixando** (contorno tracejado e guias durante o arrasto) e **desativado** (tracejado e dessaturado, sem arrastar nem selecionar).' } },
  },
  render: () => ({
    components: { VSnapGrid },
    setup: () => ({
      objects: ref<VSnapGridObject[]>([
        { id: 'default', label: 'Padrão', x: 24, y: 48, w: 96, h: 72 },
        { id: 'hover', label: 'Hover', x: 144, y: 48, w: 96, h: 72 },
        { id: 'selected', label: 'Selecionado', x: 264, y: 48, w: 120, h: 72 },
        { id: 'disabled', label: 'Desativado', x: 408, y: 48, w: 120, h: 72, disabled: true },
      ]),
      selected: ref('selected'),
    }),
    template: `<VSnapGrid data-test-id="docs-snap-grid-states" v-model:objects="objects" v-model:selected="selected" :height="180" aria-label="Estados" />`,
  }),
}

export const Rulers: Story = {
  parameters: { docs: { description: { story: 'Variante **rulers**: réguas sincronizadas com a rolagem do canvas.' } } },
  args: { variant: 'rulers', objects: layers },
}

export const Disabled: Story = {
  parameters: { docs: { description: { story: '`disabled` trava o canvas inteiro.' } } },
  args: { disabled: true, objects: layers },
}
