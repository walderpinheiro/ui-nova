import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { userEvent, within } from 'storybook/test'
import VTooltip from './VTooltip.vue'
import VButton from '../../form/VButton/VButton.vue'

// Abre o tooltip do primeiro trigger para que o print mostre o balão visível.
const hoverFirstTrigger = async ({ canvasElement }: { canvasElement: HTMLElement }) => {
  await userEvent.hover(within(canvasElement).getAllByRole('button')[0])
}

const meta = {
  title: 'feedback/VTooltip',
  component: VTooltip,
  args: {
    content: 'This is a helpful tooltip',
    size: 'md',
    variant: 'default',
    placement: 'top',
  },
} satisfies Meta<typeof VTooltip>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Padrão**. Estado padrão do componente; use a aba **Controls** para experimentar as props ao vivo.' } },
  },
  render: (args) => ({
    components: { VTooltip, VButton },
    setup: () => ({ args }),
    template: `
      <VTooltip v-bind="args">
        <VButton variant="secondary">Hover me</VButton>
      </VTooltip>
    `,
  }),
}

export const Placements: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Placements**.' } },
  },
  render: () => ({
    components: { VTooltip, VButton },
    template: `
      <div style="display:grid;gap:24px;place-items:center;padding:80px;">
        <VTooltip content="Top tooltip" placement="top"><VButton variant="secondary" size="sm">Top</VButton></VTooltip>
        <div style="display:flex;gap:48px;align-items:center;">
          <VTooltip content="Left tooltip" placement="left"><VButton variant="secondary" size="sm">Left</VButton></VTooltip>
          <VTooltip content="Right tooltip" placement="right"><VButton variant="secondary" size="sm">Right</VButton></VTooltip>
        </div>
        <VTooltip content="Bottom tooltip" placement="bottom"><VButton variant="secondary" size="sm">Bottom</VButton></VTooltip>
      </div>
    `,
  }),
}

export const Variants: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Variantes**.' } },
  },
  render: () => ({
    components: { VTooltip, VButton },
    template: `
      <div style="display:flex;flex-wrap:wrap;gap:16px;padding:48px;">
        <VTooltip content="Supports text only." variant="default"><VButton variant="secondary" size="sm" aria-label="Ajuda">?</VButton></VTooltip>
        <VTooltip content="With an icon" variant="with-icon"><VButton variant="secondary" size="sm" aria-label="Ajuda">?</VButton></VTooltip>
        <VTooltip content="Success saved!" variant="success"><VButton variant="secondary" size="sm" aria-label="Ajuda">?</VButton></VTooltip>
        <VTooltip content="Action unavailable" variant="error"><VButton variant="secondary" size="sm" aria-label="Ajuda">?</VButton></VTooltip>
        <VTooltip content="Pro tip!" variant="brand"><VButton variant="secondary" size="sm" aria-label="Ajuda">?</VButton></VTooltip>
        <VTooltip content="Light tooltip" variant="light"><VButton variant="secondary" size="sm" aria-label="Ajuda">?</VButton></VTooltip>
      </div>
    `,
  }),
}

export const NoArrow: Story = {
  parameters: { docs: { description: { story: 'Variação **Sem Arrow**. Props: `showArrow=false`, `content="Sem seta"`.' } } },
  args: { showArrow: false, content: 'Sem seta' },
  render: (args) => ({
    components: { VTooltip, VButton },
    setup: () => ({ args }),
    template: `
      <div style="padding:64px;">
        <VTooltip v-bind="args">
          <VButton variant="secondary">Sem seta</VButton>
        </VTooltip>
      </div>
    `,
  }),
  play: hoverFirstTrigger,
}

export const HideDelay: Story = {
  parameters: { docs: { description: { story: 'Variação **Hide Delay**. Props: `hideDelay=800`, `content="Some após 800ms"`.' } } },
  args: { hideDelay: 800, content: 'Some após 800ms' },
  render: (args) => ({
    components: { VTooltip, VButton },
    setup: () => ({ args }),
    template: `
      <div style="padding:64px;">
        <VTooltip v-bind="args">
          <VButton variant="secondary">Hide delay</VButton>
        </VTooltip>
      </div>
    `,
  }),
  play: hoverFirstTrigger,
}

export const WarmGroup: Story = {
  parameters: { docs: { description: { story: 'Variação **Warm grupo**. Props: `warmGroup="toolbar"`, `content="Grupo aquecido"`.' } } },
  args: { warmGroup: 'toolbar', content: 'Grupo aquecido' },
  render: (args) => ({
    components: { VTooltip, VButton },
    setup: () => ({ args }),
    template: `
      <div style="display:flex;gap:16px;padding:64px;">
        <VTooltip v-bind="args">
          <VButton variant="secondary">Ação 1</VButton>
        </VTooltip>
        <VTooltip v-bind="args">
          <VButton variant="secondary">Ação 2</VButton>
        </VTooltip>
      </div>
    `,
  }),
  play: hoverFirstTrigger,
}

export const Disabled: Story = {
  parameters: { docs: { description: { story: 'Variação **Desabilitado**. Props: `disabled=true`, `content="Desabilitado"`. O trigger responde ao hover, mas o tooltip não aparece.' } } },
  args: { disabled: true, content: 'Desabilitado' },
  render: (args) => ({
    components: { VTooltip, VButton },
    setup: () => ({ args }),
    template: `
      <div style="padding:64px;">
        <VTooltip v-bind="args">
          <VButton variant="secondary">Desabilitado</VButton>
        </VTooltip>
      </div>
    `,
  }),
  play: hoverFirstTrigger,
}
