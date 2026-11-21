import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import usersIcon from '@iconify-icons/keyline-icons/users'
import arrowUpRightIcon from '@iconify-icons/keyline-icons/arrow-up-right'
import checkIcon from '@iconify-icons/keyline-icons/check'
import VStatCard from '../../data/VStatCard/VStatCard.vue'
import VBarList from '../../data/VBarList/VBarList.vue'
import VButton from '../../form/VButton/VButton.vue'
import VDashboardColumn from './VDashboardColumn.vue'

const meta = {
  parameters: {
    docs: {
      description: {
        component:
          '`VDashboardColumn` é o primitivo de coluna do dashboard: empilha widgets na vertical com cabeçalho opcional (ícone, título, grip e menu …). Use `variant` (`fixed`, `fluid`, `collapsible`, `sticky`), `size` (`narrow` 240px, `medium` 300px, `wide` 400px) ou `v-model:width`, `resizable` para a borda de redimensionamento (ponteiro ou setas), `v-model:collapsed` para o trilho recolhido e `droppable`/`dropTarget` para a zona de largada com o botão `+`.',
      },
    },
  },
  title: 'grid/VDashboardColumn',
  component: VDashboardColumn,
  tags: ['autodocs'],
  args: { title: 'Visão geral', variant: 'fixed', size: 'medium', menu: true, draggable: true, resizable: false, dropTarget: false, selected: false, disabled: false },
  argTypes: {
    variant: { control: 'select', options: ['fixed', 'fluid', 'collapsible', 'sticky'] },
    size: { control: 'select', options: ['narrow', 'medium', 'wide'] },
  },
} satisfies Meta<typeof VDashboardColumn>

export default meta
type Story = StoryObj<typeof meta>

const pages = [
  { label: '/dashboard', value: 42 },
  { label: '/produtos', value: 28 },
  { label: '/docs', value: 18 },
]

export const Default: Story = {
  parameters: {
    docs: { description: { story: 'Coluna `fixed` de 300px com cabeçalho (grip, título e menu …) e dois widgets empilhados. Use **Controls** para trocar `variant`, `size` e os estados.' } },
  },
  render: (args) => ({
    components: { VDashboardColumn, VStatCard },
    setup: () => ({ args, usersIcon, arrowUpRightIcon }),
    template: `
      <VDashboardColumn v-bind="args">
        <VStatCard label="Usuários" value="12.486" delta="+12%" delta-caption="vs. mês passado" :icon="usersIcon" size="sm" variant="elevated" />
        <VStatCard label="Sessões" value="8.421" delta="+8%" delta-caption="vs. mês passado" :icon="arrowUpRightIcon" size="sm" variant="elevated" />
      </VDashboardColumn>
    `,
  }),
}

export const InContext: Story = {
  parameters: {
    docs: { description: { story: 'Dashboard real com três colunas lado a lado (Visão geral, Engajamento e Conversões). As colunas `fluid` dividem o espaço; em telas estreitas a linha quebra e cada coluna ocupa a largura toda.' } },
  },
  render: () => ({
    components: { VDashboardColumn, VStatCard, VBarList, VButton },
    setup: () => ({ usersIcon, arrowUpRightIcon, checkIcon, pages }),
    template: `
      <div style="display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start">
        <VDashboardColumn variant="fluid" title="Visão geral" draggable menu style="min-width:240px">
          <VStatCard label="Usuários" value="12.486" delta="+12%" :icon="usersIcon" size="sm" variant="elevated" />
          <VStatCard label="Sessões" value="8.421" delta="+8%" :icon="arrowUpRightIcon" size="sm" variant="elevated" />
        </VDashboardColumn>
        <VDashboardColumn variant="fluid" title="Engajamento" draggable menu style="min-width:240px">
          <VStatCard label="Ativos por dia" value="4.329" delta="+16%" :icon="usersIcon" size="sm" variant="elevated" />
          <VBarList :items="pages" aria-label="Páginas mais vistas" />
        </VDashboardColumn>
        <VDashboardColumn variant="fluid" title="Conversões" draggable menu style="min-width:240px">
          <VStatCard label="Conversão" value="3,6%" delta="+0,8%" :icon="checkIcon" size="sm" variant="elevated" />
          <VStatCard label="Cadastros" value="892" delta="+20%" :icon="usersIcon" size="sm" variant="elevated" />
        </VDashboardColumn>
      </div>
    `,
  }),
}

const block = 'height:72px;border-radius:10px;background:var(--v-color-surface);border:1px solid var(--v-color-border)'

export const Variants: Story = {
  parameters: {
    docs: { description: { story: '**fixed** (largura em px), **fluid** (preenche o espaço), **collapsible** (recolhe para um trilho pelo botão do cabeçalho, com `aria-expanded`) e **sticky** (fica visível na rolagem, com topo destacado).' } },
  },
  render: () => ({
    components: { VDashboardColumn },
    setup: () => ({ block, collapsed: ref(false) }),
    template: `
      <div style="display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start">
        <VDashboardColumn data-test-id="docs-dashboard-column-variant-fixed" variant="fixed" size="narrow" title="Fixa"><div :style="block" /><div :style="block" /></VDashboardColumn>
        <VDashboardColumn data-test-id="docs-dashboard-column-variant-fluid" variant="fluid" title="Fluida" style="min-width:220px"><div :style="block" /><div :style="block" /></VDashboardColumn>
        <VDashboardColumn data-test-id="docs-dashboard-column-variant-collapsible" variant="collapsible" size="narrow" title="Recolhível" v-model:collapsed="collapsed"><div :style="block" /><div :style="block" /></VDashboardColumn>
        <VDashboardColumn data-test-id="docs-dashboard-column-variant-sticky" variant="sticky" size="narrow" title="Fixa no topo"><div :style="block" /><div :style="block" /></VDashboardColumn>
      </div>
    `,
  }),
}

export const Sizes: Story = {
  parameters: {
    docs: { description: { story: 'Larguras predefinidas: `narrow` (240px), `medium` (300px, padrão) e `wide` (400px). Em containers menores a coluna nunca passa de 100% da largura.' } },
  },
  render: () => ({
    components: { VDashboardColumn },
    setup: () => ({ block, sizes: ['narrow', 'medium', 'wide'] }),
    template: `
      <div style="display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start">
        <VDashboardColumn v-for="s in sizes" :key="s" :data-test-id="'docs-dashboard-column-size-' + s" :size="s" :title="s"><div :style="block" /></VDashboardColumn>
      </div>
    `,
  }),
}

export const States: Story = {
  parameters: {
    docs: { description: { story: 'Estados: **padrão**, **zona de largada** (`dropTarget`, com botão `+`), **selecionada**, **redimensionável** (foque a borda direita e use as setas; Shift acelera, Home/End vão aos limites), **recolhida** e **desativada**.' } },
  },
  render: () => ({
    components: { VDashboardColumn },
    setup: () => ({ block, width: ref(260) }),
    template: `
      <div style="display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start">
        <VDashboardColumn data-test-id="docs-dashboard-column-state-default" size="narrow" title="Padrão"><div :style="block" /></VDashboardColumn>
        <VDashboardColumn data-test-id="docs-dashboard-column-state-drop" size="narrow" title="Zona de largada" drop-target><div :style="block" /></VDashboardColumn>
        <VDashboardColumn data-test-id="docs-dashboard-column-state-selected" size="narrow" title="Selecionada" selected><div :style="block" /></VDashboardColumn>
        <VDashboardColumn data-test-id="docs-dashboard-column-state-resizing" v-model:width="width" :min-width="200" :max-width="360" resizable :title="'Largura ' + width + 'px'"><div :style="block" /></VDashboardColumn>
        <VDashboardColumn data-test-id="docs-dashboard-column-state-collapsed" variant="collapsible" collapsed title="Recolhida"><div :style="block" /></VDashboardColumn>
        <VDashboardColumn data-test-id="docs-dashboard-column-state-disabled" size="narrow" title="Desativada" disabled><div :style="block" /></VDashboardColumn>
      </div>
    `,
  }),
}

export const DragAndDrop: Story = {
  parameters: {
    docs: { description: { story: 'Com `droppable`, arrastar um elemento (HTML5 drag and drop) sobre a coluna revela a zona de largada; ao soltar, a coluna emite `drop` e anuncia a inserção num `aria-live`. Aqui o widget arrastado é movido entre as colunas.' } },
  },
  render: () => ({
    components: { VDashboardColumn },
    setup: () => {
      const cols = ref<Record<string, string[]>>({ a: ['Receita', 'Pedidos'], b: ['Retenção'] })
      let dragging: { from: string; item: string } | null = null
      const start = (from: string, item: string, e: DragEvent) => {
        dragging = { from, item }
        e.dataTransfer?.setData('text/plain', item)
      }
      const drop = (to: string) => {
        if (!dragging || dragging.from === to) return
        cols.value[dragging.from] = cols.value[dragging.from]!.filter((i) => i !== dragging!.item)
        cols.value[to] = [...cols.value[to]!, dragging.item]
        dragging = null
      }
      return { cols, start, drop, block }
    },
    template: `
      <div style="display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start">
        <VDashboardColumn v-for="(items, key) in cols" :key="key" droppable size="narrow" :title="key === 'a' ? 'Financeiro' : 'Clientes'" :add-label="''" @drop="drop(key)">
          <div v-for="i in items" :key="i" draggable="true" @dragstart="start(key, i, $event)" style="padding:14px;border-radius:10px;border:1px solid var(--v-color-border);background:var(--v-color-surface);cursor:grab">{{ i }}</div>
        </VDashboardColumn>
      </div>
    `,
  }),
}

export const Wide: Story = {
  parameters: { docs: { description: { story: 'Tamanho **wide** (400px).' } } },
  args: { size: 'wide' },
}

export const Collapsible: Story = {
  parameters: { docs: { description: { story: 'Variante **collapsible**: o botão do cabeçalho alterna o trilho recolhido (`v-model:collapsed`).' } } },
  args: { variant: 'collapsible' },
}
