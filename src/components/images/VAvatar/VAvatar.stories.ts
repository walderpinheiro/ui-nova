import type { Meta, StoryObj } from '@storybook/vue3-vite'
import VAvatar from './VAvatar.vue'
import VGroupAvatar from './VGroupAvatar.vue'

const meta = {
  parameters: {
    docs: { description: { component: 'Representar pessoas, times ou entidades: ajuda a reconhecer "quem é quem", mostra presença (online/busy) e dá toque humano ao produto. Hero: "PRIMARY ACTION — Show people, teams, and presence. Avatars bring your product to life." Três atributos: **Recognizable** (pessoas, times e marcas), **Flexible** (imagens, iniciais e ícones), **Expressive** (estados de presença e uso contextual). Anotação: "Real people.' } },
  },
  title: 'images/VAvatar',
  component: VAvatar,
  tags: ['autodocs'],
  args: { size: 'md', shape: 'circle' },
} satisfies Meta<typeof VAvatar>

export default meta
type Story = StoryObj<typeof meta>

const sampleSrc = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=128&h=128&fit=crop'

export const Default: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Padrão**. Estado padrão do componente; use a aba **Controls** para experimentar as props ao vivo. Props: `alt="Marina Costa"`, `status="online"`.' } },
  },
  args: { src: sampleSrc, alt: 'Marina Costa', status: 'online' },
}

export const Hero: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Hero**.' } },
  },
  render: () => ({
    components: { VAvatar, VGroupAvatar },
    template: `
      <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">
        <VAvatar :src="src" alt="Marina Costa" status="online" />
        <VGroupAvatar :members="group" :max="2" />
        <VAvatar :src="src" alt="Rafael Souza" status="busy" />
        <VAvatar initials="MC" alt="Marina Costa" />
      </div>
    `,
    setup() {
      return {
        src: sampleSrc,
        group: [
          { src: sampleSrc, alt: 'Rafael Souza' },
          { src: sampleSrc, alt: 'Lívia Prado' },
          { src: sampleSrc, alt: 'Tiago Nunes' },
          { src: sampleSrc, alt: 'Bruna Alves' },
          { src: sampleSrc, alt: 'Diego Lima' },
        ],
      }
    },
  }),
}

export const Variants: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Variantes**.' } },
  },
  render: () => ({
    components: { VAvatar, VGroupAvatar },
    template: `
      <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">
        <VAvatar :src="src" alt="Photo" />
        <VAvatar initials="MC" alt="Marina Costa" />
        <VAvatar alt="Icon fallback" />
        <VGroupAvatar :members="group" :max="2" />
        <VGroupAvatar :members="team" :max="3" />
        <VAvatar :src="src" alt="Pro" badge="pro" />
        <VAvatar :src="src" alt="Square" shape="square" />
      </div>
    `,
    setup() {
      return {
        src: sampleSrc,
        group: [{ src: sampleSrc }, { src: sampleSrc }, { initials: 'TN' }, { initials: 'BA' }, { initials: 'DL' }],
        team: [{ initials: 'RS' }, { initials: 'LP' }, { initials: 'TN' }],
      }
    },
  }),
}

export const Sizes: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Tamanhos**.' } },
  },
  render: () => ({
    components: { VAvatar },
    template: `
      <div style="display:flex;gap:12px;align-items:center">
        <VAvatar :src="src" alt="XS" size="xs" status="online" />
        <VAvatar :src="src" alt="SM" size="sm" status="online" />
        <VAvatar :src="src" alt="MD" size="md" status="online" />
        <VAvatar :src="src" alt="LG" size="lg" status="online" />
        <VAvatar :src="src" alt="XL" size="xl" status="online" />
      </div>
    `,
    setup: () => ({ src: sampleSrc }),
  }),
}

export const States: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Estados**.' } },
  },
  render: () => ({
    components: { VAvatar },
    template: `
      <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">
        <VAvatar :src="src" alt="Default" />
        <VAvatar :src="src" alt="Selectable" selectable />
        <VAvatar :src="src" alt="Selected" selectable selected />
        <VAvatar :src="src" alt="Online" status="online" />
        <VAvatar :src="src" alt="Busy" status="busy" />
        <VAvatar alt="Loading" loading />
        <VAvatar initials="MC" alt="Fallback" />
      </div>
    `,
    setup: () => ({ src: sampleSrc }),
  }),
}

export const Selectable: Story = { parameters: { docs: { description: { story: 'Variação **Selectable**. Props: `initials="AC"`, `selectable=true`, `selected=true`.' } } }, args: { initials: 'AC', selectable: true, selected: true } }

export const Loading: Story = { parameters: { docs: { description: { story: 'Variação **Carregando**. Props: `initials="AC"`, `loading=true`.' } } }, args: { initials: 'AC', loading: true } }

export const Overflow: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Overflow**. Contador "+N" em pílula (`border-radius: var(--v-radius-pill)`), com largura mínima do avatar e padding horizontal para acomodar números longos como "+128". Props: `members` com 130 itens, `max=2` (exibe "+128").' } },
  },
  render: () => ({
    components: { VGroupAvatar },
    template: `
      <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">
        <VGroupAvatar :members="many" :max="2" />
        <VGroupAvatar :members="few" :max="2" />
      </div>
    `,
    setup: () => ({
      many: Array.from({ length: 130 }, (_, i) => ({ initials: String(i % 26) })),
      few: [{ initials: 'RS' }, { initials: 'LP' }, { initials: 'TN' }],
    }),
  }),
}

export const Decorative: Story = { parameters: { docs: { description: { story: 'Variação **Decorative**. Props: `initials="AC"`, `decorative=true`.' } } }, args: { initials: 'AC', decorative: true } }
