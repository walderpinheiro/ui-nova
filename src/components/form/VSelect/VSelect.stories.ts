import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import VSelect from './VSelect.vue'
import { DEFAULT_VSELECT_OPTIONS } from './mountVSelect'

const meta = {
  title: 'form/VSelect',
  component: VSelect,
  args: {
    size: 'md',
    label: 'Product',
    placeholder: 'Choose a category',
    options: DEFAULT_VSELECT_OPTIONS,
  },
  decorators: [
    () => ({
      template:
        '<div style="width:100%;max-width:420px;padding:8px;overflow:visible;box-sizing:border-box;"><story /></div>',
    }),
  ],
} satisfies Meta<typeof VSelect>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Padrão**. Estado padrão do componente; use a aba **Controls** para experimentar as props ao vivo. Props: `modelValue="product"`, `label="Product"`.' } },
  },
  args: {
    modelValue: 'product',
    label: 'Product',
  },
}

export const WithIcon: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Com ícone**. Props: `label="Category"`, `placeholder="All categories"`, `leadingIcon="layers"`.' } },
  },
  args: {
    label: 'Category',
    placeholder: 'All categories',
    leadingIcon: 'layers',
  },
}

export const Sizes: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Tamanhos**.' } },
  },
  render: () => ({
    components: { VSelect },
    template: `
      <div style="display:flex;flex-direction:column;gap:16px;max-width:420px">
        <VSelect size="sm" label="Small" model-value="product" />
        <VSelect size="md" label="Medium" model-value="product" />
        <VSelect size="lg" label="Large" model-value="product" />
      </div>
    `,
  }),
}

export const Error: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Erro**. Props: `label="Product"`, `modelValue="product"`, `errorMessage="Please choose a valid optio…"`.' } },
  },
  args: {
    label: 'Product',
    modelValue: 'product',
    errorMessage: 'Please choose a valid option.',
  },
}

export const Disabled: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Desabilitado**. Props: `label="Product"`, `modelValue="product"`, `disabled=true`.' } },
  },
  args: {
    label: 'Product',
    modelValue: 'product',
    disabled: true,
  },
}

export const Open: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Aberto**. Interativo: o estado é mantido na própria story (`v-model`). Inclui interação automatizada (`play`).' } },
  },
  render: () => ({
    components: { VSelect },
    setup() {
      const value = ref('product')
      const open = ref(true)
      return { value, open, options: DEFAULT_VSELECT_OPTIONS }
    },
    template: `
      <VSelect
        v-model="value"
        label="Product"
        :options="options"
        @open-change="open = $event"
      />
    `,
  }),
  play: async ({ canvasElement }) => {
    const trigger = canvasElement.querySelector('[data-test-id="v-select-trigger"]') as HTMLButtonElement | null
    trigger?.click()
  },
}

export const Clearable: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Variação **Limpável**. Interativo: permite selecionar e limpar a seleção com o botão de limpeza (`clearable`).',
      },
    },
  },
  render: () => ({
    components: { VSelect },
    setup() {
      const value = ref('product')
      return { value, options: DEFAULT_VSELECT_OPTIONS }
    },
    template: `
      <VSelect
        v-model="value"
        label="Product"
        :options="options"
        clearable
      />
    `,
  }),
}

// Painel é teleportado e posicionado com position: fixed: não pode ser cortado por ancestral com overflow hidden.
export const InsideOverflowHidden: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Variação **Dentro de container com overflow hidden**. O container tem 160px de altura e `overflow: hidden`; o painel aberto deve aparecer inteiro, fora do container. Interativo (`play` abre o painel).',
      },
    },
  },
  render: () => ({
    components: { VSelect },
    setup() {
      const value = ref('product')
      return { value, options: DEFAULT_VSELECT_OPTIONS }
    },
    template: `
      <div data-test-id="overflow-hidden-container" style="height:160px;overflow:hidden;padding:8px;border:1px dashed var(--v-color-border);border-radius:8px;box-sizing:border-box;">
        <VSelect v-model="value" label="Product" :options="options" />
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const trigger = canvasElement.querySelector('[data-test-id="v-select-trigger"]') as HTMLButtonElement | null
    trigger?.click()
  },
}

// Sem espaço abaixo do trigger na viewport: o painel deve abrir para cima (flip).
export const NearViewportBottom: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Variação **Perto da borda inferior**. O campo fica no fim de uma área de 100vh; sem espaço abaixo, o painel inverte para cima (`data-placement="top-start"`). Interativo (`play` abre o painel).',
      },
    },
  },
  render: () => ({
    components: { VSelect },
    setup() {
      const value = ref('product')
      return { value, options: DEFAULT_VSELECT_OPTIONS }
    },
    template: `
      <div data-test-id="near-bottom-container" style="height:100vh;display:flex;flex-direction:column;justify-content:flex-end;">
        <VSelect v-model="value" label="Product" :options="options" />
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const trigger = canvasElement.querySelector('[data-test-id="v-select-trigger"]') as HTMLButtonElement | null
    trigger?.click()
  },
}

// Container com scroll: o painel acompanha o trigger ao rolar (reposicionado pelo composable).
export const InScrollContainer: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Variação **Em container com scroll**. O campo fica no meio de uma área rolável de 200px. Ao abrir e rolar o container, o painel acompanha o trigger. Interativo (`play` abre o painel).',
      },
    },
  },
  render: () => ({
    components: { VSelect },
    setup() {
      const value = ref('product')
      return { value, options: DEFAULT_VSELECT_OPTIONS }
    },
    template: `
      <div data-test-id="scroll-container" style="height:200px;overflow:auto;padding:8px;box-sizing:border-box;border:1px solid var(--v-color-border);border-radius:8px;">
        <div style="height:240px;"></div>
        <VSelect v-model="value" label="Product" :options="options" />
        <div style="height:240px;"></div>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const trigger = canvasElement.querySelector('[data-test-id="v-select-trigger"]') as HTMLButtonElement | null
    trigger?.click()
  },
}
