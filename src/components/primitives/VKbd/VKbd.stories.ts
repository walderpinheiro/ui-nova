import type { Meta, StoryObj } from '@storybook/vue3-vite'
import VKbd from './VKbd.vue'

const meta = {
  title: 'primitives/VKbd',
  component: VKbd,
  args: { keys: 'Ctrl+K', size: 'sm' },
  argTypes: {
    keys: { control: 'text' },
    size: { control: 'select', options: ['sm', 'md'] },
  },
} satisfies Meta<typeof VKbd>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Padrão**. Uma tecla única ou um combo em string com `+`.' } },
  },
  render: (args) => ({
    components: { VKbd },
    setup: () => ({ args }),
    template: '<VKbd v-bind="args" />',
  }),
}

export const Combo: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Combo**. Aceita string (`Ctrl+K`) ou lista (`["⌘", "K"]`).' } },
  },
  render: () => ({
    components: { VKbd },
    template: `
      <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap">
        <VKbd keys="Ctrl+K" />
        <VKbd :keys="['⌘', 'K']" />
        <VKbd keys="Shift+Alt+P" />
      </div>
    `,
  }),
}

export const Sizes: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Tamanhos**. `sm` = 20px, `md` = 24px.' } },
  },
  render: () => ({
    components: { VKbd },
    template: `
      <div style="display:flex;align-items:center;gap:16px">
        <VKbd keys="Ctrl+K" size="sm" />
        <VKbd keys="Ctrl+K" size="md" />
      </div>
    `,
  }),
}

export const InContext: Story = {
  parameters: {
    docs: { description: { story: 'Variação **No contexto**. Uso inline dentro de um texto.' } },
  },
  render: () => ({
    components: { VKbd },
    template: `
      <p style="font-size:14px;line-height:1.6;color:var(--v-color-text);max-width:420px;margin:0">
        Pressione <VKbd keys="Ctrl+K" /> para abrir a busca, ou <VKbd keys="Esc" /> para fechar.
      </p>
    `,
  }),
}
