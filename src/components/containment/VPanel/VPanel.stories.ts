import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import VPanel from './VPanel.vue'
import VButton from '../../form/VButton/VButton.vue'

const meta = {
  title: 'containment/VPanel',
  component: VPanel,
  args: { size: 'md', variant: 'default' },
  argTypes: {
    variant: { control: 'select', options: ['default', 'bordered', 'elevated', 'filled'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof VPanel>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Padrão**. Estado padrão do componente; use a aba **Controls** para experimentar as props ao vivo. Props: `title="Billing contact"`, `description="Invoices are sent to this …"`.' } },
  },
  args: { title: 'Billing contact', description: 'Invoices are sent to this address.' },
  render: (args) => ({
    components: { VPanel, VButton },
    setup: () => ({ args }),
    template: `<VPanel v-bind="args"><p>Marta Reyes, 12 Canal Street, Leeds LS1 4AB.</p></VPanel>`,
  }),
}

export const Bordered: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Bordered**. Props: `variant="bordered"`, `title="Billing contact"`, `description="Hairline border, no shadow."`.' } },
  },
  args: { variant: 'bordered', title: 'Billing contact', description: 'Hairline border, no shadow.' },
  render: (args) => ({
    components: { VPanel, VButton },
    setup: () => ({ args }),
    template: `<VPanel v-bind="args"><p>Marta Reyes, 12 Canal Street, Leeds LS1 4AB.</p></VPanel>`,
  }),
}

export const Elevated: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Elevated**. Props: `variant="elevated"`, `title="Billing contact"`, `description="Border plus a resting shad…"`.' } },
  },
  args: { variant: 'elevated', title: 'Billing contact', description: 'Border plus a resting shadow.' },
  render: (args) => ({
    components: { VPanel, VButton },
    setup: () => ({ args }),
    template: `<VPanel v-bind="args"><p>Marta Reyes, 12 Canal Street, Leeds LS1 4AB.</p></VPanel>`,
  }),
}

export const Filled: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Preenchido**. Props: `variant="filled"`, `title="Billing contact"`, `description="Muted background, no borde…"`.' } },
  },
  args: { variant: 'filled', title: 'Billing contact', description: 'Muted background, no border.' },
  render: (args) => ({
    components: { VPanel, VButton },
    setup: () => ({ args }),
    template: `<VPanel v-bind="args"><p>Marta Reyes, 12 Canal Street, Leeds LS1 4AB.</p></VPanel>`,
  }),
}

export const Sizes: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Tamanhos**.' } },
  },
  render: () => ({
    components: { VPanel, VButton },
    template: `
      <div style="display:flex;gap:16px;align-items:flex-start">
        <VPanel size="sm" title="Small"><p>Padding 8, for sidebars.</p></VPanel>
        <VPanel size="md" title="Medium"><p>Padding 16, the default.</p></VPanel>
        <VPanel size="lg" title="Large"><p>Padding 24, for long forms.</p></VPanel>
      </div>`,
  }),
}

export const WithActions: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Com ações**. Props: `title="Billing contact"`, `description="Invoices are sent to this …"`. Slots usados: `#actions`, `#footer`.' } },
  },
  args: { title: 'Billing contact', description: 'Invoices are sent to this address.' },
  render: (args) => ({
    components: { VPanel, VButton },
    setup: () => ({ args }),
    template: `
      <VPanel v-bind="args">
        <template #actions><VButton variant="ghost" size="sm" aria-label="Mais ações">•••</VButton></template>
        <p>Marta Reyes, 12 Canal Street, Leeds LS1 4AB.</p>
        <template #footer><VButton variant="secondary">Cancel</VButton><VButton variant="primary">Save changes</VButton></template>
      </VPanel>`,
  }),
}

export const Interactive: Story = { parameters: { docs: { description: { story: 'Variação **Interativo**. Props: `interactive=true`, `title="Open billing settings"`.' } } }, args: { interactive: true, title: 'Open billing settings' } }

export const HeadingLevel3: Story = { parameters: { docs: { description: { story: 'Variação **Heading Level3**. Props: `headingLevel="3"`, `title="Painel com h3"`, `description="Use `headingLevel` para man…"`.' } } }, args: { headingLevel: '3', title: 'Painel com h3', description: 'Use `headingLevel` para manter a hierarquia de títulos da página.' } }

export const ControlledOpen: Story = {
  parameters: { docs: { description: { story: 'Visibilidade controlada com `v-model:open`.' } } },
  render: (args) => ({
    components: { VPanel, VButton },
    setup() {
      const open = ref(true)
      return { args, open }
    },
    template: '<div style="display:grid;gap:12px"><VPanel v-bind="args" v-model:open="open" title="Painel controlado">Conteúdo</VPanel><VButton variant="outline" @click="open = !open">Alternar (open = {{ open }})</VButton></div>',
  }),
}
