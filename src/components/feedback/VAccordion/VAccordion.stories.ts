import { ref } from 'vue'
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import VAccordion from './VAccordion.vue'
import VAccordionItem from './VAccordionItem.vue'
import settingsIcon from '@iconify-icons/keyline-icons/settings'
import usersIcon from '@iconify-icons/keyline-icons/users'
import VButton from '../../form/VButton/VButton.vue'
import { VIcon } from '../../primitives/VIcon'

const meta = {
  title: 'feedback/VAccordion',
  component: VAccordion,
  subcomponents: { VAccordionItem },
  args: { size: 'md', variant: 'default', multiple: false, attached: false, disabled: false },
  argTypes: {
    attached: {
      control: 'boolean',
      description: 'Modo empilhado: remove o espaçamento entre itens e compartilha uma borda de 1px. O padrão é `false` (espaçado).',
    },
    disabled: {
      control: 'boolean',
      description: 'Desabilita todos os itens do grupo.',
    },
  },
} satisfies Meta<typeof VAccordion>

export default meta
type Story = StoryObj<typeof meta>

const faqItems = [
  {
    id: 'what-is',
    title: 'What is VueUI Nova?',
    body: 'VueUI Nova is a modern UI library for Vue 3, designed for speed and clarity.',
  },
  {
    id: 'pricing',
    title: 'How does pricing work?',
    body: 'VueUI Nova is open source and free for personal use. We also offer a Pro plan with advanced components, team collaboration, and priority support.',
  },
  {
    id: 'commercial',
    title: 'Can I use it in commercial projects?',
    body: 'Yes. Use VueUI Nova in commercial projects under the project license.',
  },
  {
    id: 'help',
    title: 'Where can I get help?',
    body: 'Read the documentation or open an issue in the project repository.',
  },
] as const

function renderFaq(args: Record<string, unknown>, initialOpen: string | string[] | null = null) {
  return {
    components: { VAccordion, VAccordionItem, VButton },
    setup() {
      const open = ref<string | string[] | null>(initialOpen)
      return { args, open, faqItems }
    },
    template: `
      <VAccordion v-bind="args" v-model="open" aria-label="Frequently asked questions">
        <VAccordionItem v-for="item in faqItems" :key="item.id" :id="item.id" :title="item.title">
          <p>{{ item.body }}</p>
          <div v-if="item.id === 'pricing'" class="v-accordion__actions">
            <VButton size="sm" data-test-id="accordion-button-learn-more">Learn more ›</VButton>
            <VButton size="sm" variant="outline" data-test-id="accordion-button-view-pricing">View pricing</VButton>
          </div>
        </VAccordionItem>
      </VAccordion>
    `,
  }
}

export const Default: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Padrão**. Estado padrão do componente; use a aba **Controls** para experimentar as props ao vivo.' } },
  },
  render: (args) => renderFaq(args, 'pricing'),
}

export const Variants: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Variantes**. Slots usados: `#icon`.' } },
  },
  render: (args) => ({
    components: { VAccordion, VAccordionItem, VIcon },
    setup: () => ({ args, settingsIcon, usersIcon }),
    template: `
      <div class="grid gap-6">
        <VAccordion v-bind="args" variant="default" aria-label="Default variant">
          <VAccordionItem id="general" title="General">General settings</VAccordionItem>
          <VAccordionItem id="account" title="Account">Account settings</VAccordionItem>
        </VAccordion>
        <VAccordion v-bind="args" variant="divided" aria-label="Divided variant">
          <VAccordionItem id="profile" title="Profile">Profile details</VAccordionItem>
          <VAccordionItem id="notifications" title="Notifications">Notification preferences</VAccordionItem>
        </VAccordion>
        <VAccordion v-bind="args" variant="bordered" aria-label="Bordered variant">
          <VAccordionItem id="appearance" title="Appearance">Appearance settings</VAccordionItem>
          <VAccordionItem id="integrations" title="Integrations">Integration settings</VAccordionItem>
        </VAccordion>
        <VAccordion v-bind="args" variant="leading-icon" aria-label="Leading icon variant">
          <VAccordionItem id="settings" title="Settings"><template #icon><VIcon :icon="settingsIcon" size="sm" /></template>Manage settings</VAccordionItem>
          <VAccordionItem id="members" title="Members"><template #icon><VIcon :icon="usersIcon" size="sm" /></template>Manage members</VAccordionItem>
        </VAccordion>
      </div>
    `,
  }),
}

export const Sizes: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Tamanhos**.' } },
  },
  render: (args) => ({
    components: { VAccordion, VAccordionItem },
    setup: () => ({ args }),
    template: `
      <div class="grid gap-4">
        <VAccordion v-bind="args" size="sm" aria-label="Small accordion"><VAccordionItem title="Small">Compact density</VAccordionItem></VAccordion>
        <VAccordion v-bind="args" size="md" aria-label="Medium accordion"><VAccordionItem title="Medium (default)">Default density</VAccordionItem></VAccordion>
        <VAccordion v-bind="args" size="lg" aria-label="Large accordion"><VAccordionItem title="Large">Spacious density</VAccordionItem></VAccordion>
      </div>
    `,
  }),
}

export const States: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Estados**.' } },
  },
  render: (args) => ({
    components: { VAccordion, VAccordionItem },
    setup: () => ({ args }),
    template: `
      <div class="grid gap-3">
        <VAccordion v-bind="args" aria-label="Collapsed"><VAccordionItem id="collapsed" title="Collapsed">Content</VAccordionItem></VAccordion>
        <VAccordion v-bind="args" model-value="expanded" aria-label="Expanded"><VAccordionItem id="expanded" title="Expanded">Content</VAccordionItem></VAccordion>
      </div>
    `,
  }),
}

export const Multiple: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Múltiplo**.' } },
  },
  render: (args) => renderFaq({ ...args, multiple: true }, ['pricing', 'help']),
}

export const Attached: Story = {
  args: { attached: true },
  parameters: {
    docs: { description: { story: 'Variação **Attached**. Itens coladas com uma única linha de 1px entre elas; cantos arredondados apenas nas pontas.' } },
  },
  render: (args) => renderFaq(args, 'pricing'),
}

export const AttachedSizes: Story = {
  args: { attached: true },
  parameters: {
    docs: { description: { story: 'Variação **Attached · Tamanhos**. O modo empilhado mantém a mesma densidade de `sm`, `md` e `lg`.' } },
  },
  render: (args) => ({
    components: { VAccordion, VAccordionItem },
    setup: () => ({ args }),
    template: `
      <div class="grid gap-4">
        <VAccordion v-bind="args" size="sm" aria-label="Small attached accordion"><VAccordionItem id="a-sm-1" title="Small one">Compact density</VAccordionItem><VAccordionItem id="a-sm-2" title="Small two">Compact density</VAccordionItem></VAccordion>
        <VAccordion v-bind="args" size="md" aria-label="Medium attached accordion"><VAccordionItem id="a-md-1" title="Medium one">Default density</VAccordionItem><VAccordionItem id="a-md-2" title="Medium two">Default density</VAccordionItem></VAccordion>
        <VAccordion v-bind="args" size="lg" aria-label="Large attached accordion"><VAccordionItem id="a-lg-1" title="Large one">Spacious density</VAccordionItem><VAccordionItem id="a-lg-2" title="Large two">Spacious density</VAccordionItem></VAccordion>
      </div>
    `,
  }),
}

export const AttachedMultiple: Story = {
  args: { attached: true },
  parameters: {
    docs: { description: { story: 'Variação **Attached · Múltiplo**. Vários itens podem permanecer abertos dentro do bloco empilhado.' } },
  },
  render: (args) => renderFaq({ ...args, multiple: true }, ['pricing', 'help']),
}

export const AttachedWithVariants: Story = {
  args: { attached: true },
  parameters: {
    docs: { description: { story: 'Variação **Attached · Variantes**. O modo empilhado combinado com cada variante visual.' } },
  },
  render: (args) => ({
    components: { VAccordion, VAccordionItem, VIcon },
    setup: () => ({ args, settingsIcon, usersIcon }),
    template: `
      <div class="grid gap-6">
        <VAccordion v-bind="args" variant="default" aria-label="Default attached variant">
          <VAccordionItem id="att-general" title="General">General settings</VAccordionItem>
          <VAccordionItem id="att-account" title="Account">Account settings</VAccordionItem>
        </VAccordion>
        <VAccordion v-bind="args" variant="divided" aria-label="Divided attached variant">
          <VAccordionItem id="att-profile" title="Profile">Profile details</VAccordionItem>
          <VAccordionItem id="att-notifications" title="Notifications">Notification preferences</VAccordionItem>
        </VAccordion>
        <VAccordion v-bind="args" variant="bordered" aria-label="Bordered attached variant">
          <VAccordionItem id="att-appearance" title="Appearance">Appearance settings</VAccordionItem>
          <VAccordionItem id="att-integrations" title="Integrations">Integration settings</VAccordionItem>
        </VAccordion>
        <VAccordion v-bind="args" variant="leading-icon" aria-label="Leading icon attached variant">
          <VAccordionItem id="att-settings" title="Settings"><template #icon><VIcon :icon="settingsIcon" size="sm" /></template>Manage settings</VAccordionItem>
          <VAccordionItem id="att-members" title="Members"><template #icon><VIcon :icon="usersIcon" size="sm" /></template>Manage members</VAccordionItem>
        </VAccordion>
      </div>
    `,
  }),
}

export const AttachedDark: Story = {
  args: { attached: true },
  globals: { theme: 'dark' },
  parameters: {
    docs: { description: { story: 'Variação **Attached · Escuro**. Mesmo modo empilhado com `data-theme="dark"` aplicado via global `theme`.' } },
  },
  render: (args) => renderFaq(args, 'pricing'),
}

export const Disabled: Story = {
  args: { disabled: true },
  parameters: {
    docs: { description: { story: 'Variação **Desabilitado**. Todos os gatilhos do grupo ficam inativos (`aria-disabled`).' } },
  },
  render: (args) => renderFaq(args, 'pricing'),
}
