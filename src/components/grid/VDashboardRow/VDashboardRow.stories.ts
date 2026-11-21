import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import usersIcon from '@iconify-icons/keyline-icons/users'
import arrowUpRightIcon from '@iconify-icons/keyline-icons/arrow-up-right'
import walletIcon from '@iconify-icons/keyline-icons/wallet'
import checkIcon from '@iconify-icons/keyline-icons/check'
import VButton from '../../form/VButton/VButton.vue'
import VStatCard from '../../data/VStatCard/VStatCard.vue'
import VDashboardRow from './VDashboardRow.vue'

const meta = {
  parameters: {
    docs: {
      description: {
        component:
          '`VDashboardRow` é o primitivo de fileira do dashboard: alinha, distribui e espaça filhos arbitrários (KPIs, filtros, ações) e quebra a linha em telas pequenas. Use `variant` (`standard`, `dense`, `split`, `wrap`), `gap` (`compact` 8px, `medium` 16px, `spacious` 24px), `title`/`subtitle` com o slot `actions` para cabeçalhos de seção, `divider` para o separador inferior e `selectable`/`dropTarget`/`disabled` para os estados interativos.',
      },
    },
  },
  title: 'grid/VDashboardRow',
  component: VDashboardRow,
  tags: ['autodocs'],
  args: { variant: 'split', gap: 'medium', title: 'Análise do produto', subtitle: 'Desempenho e engajamento dos últimos 30 dias.', wrap: true, divider: false },
  argTypes: {
    variant: { control: 'select', options: ['standard', 'dense', 'split', 'wrap'] },
    gap: { control: 'select', options: ['compact', 'medium', 'spacious'] },
    align: { control: 'select', options: ['start', 'center', 'end', 'stretch', 'baseline'] },
    justify: { control: 'select', options: ['start', 'center', 'end', 'between', 'around', 'evenly'] },
    as: { control: 'select', options: ['div', 'section'] },
  },
} satisfies Meta<typeof VDashboardRow>

export default meta
type Story = StoryObj<typeof meta>

const kpis = [
  { id: 'users', label: 'Usuários', value: '12.568', delta: '+12%', icon: usersIcon },
  { id: 'sessions', label: 'Sessões ativas', value: '4.320', delta: '+8%', icon: arrowUpRightIcon },
  { id: 'conversion', label: 'Conversão', value: '3,24%', delta: '+2%', icon: checkIcon },
  { id: 'revenue', label: 'Receita', value: 'R$ 28.430', delta: '+16%', icon: walletIcon },
]

const tile = 'flex:1 1 140px;min-height:56px;padding:12px 14px;border-radius:12px;border:1px solid var(--v-color-border);background:var(--v-color-surface);font-size:13px;color:var(--v-color-text)'

export const Default: Story = {
  parameters: {
    docs: { description: { story: 'Cabeçalho de seção no padrão **split**: título e subtítulo à esquerda, ações (`slot actions`) à direita. Com `wrap`, as ações descem para a linha de baixo quando falta espaço.' } },
  },
  render: (args) => ({
    components: { VDashboardRow, VButton },
    setup: () => ({ args }),
    template: `
      <VDashboardRow v-bind="args">
        <template #actions>
          <VButton size="sm" variant="secondary">Últimos 30 dias</VButton>
          <VButton size="sm" variant="secondary">Filtros</VButton>
          <VButton size="sm">Exportar</VButton>
        </template>
      </VDashboardRow>
    `,
  }),
}

export const InContext: Story = {
  parameters: {
    docs: { description: { story: 'Header típico de dashboard: uma fileira `split` com divisor e, abaixo, uma fileira `wrap` com quatro `VStatCard`. Em telas estreitas os KPIs quebram para novas linhas sem rolagem horizontal.' } },
  },
  render: () => ({
    components: { VDashboardRow, VButton, VStatCard },
    setup: () => ({ kpis }),
    template: `
      <div style="display:flex;flex-direction:column;gap:16px">
        <VDashboardRow as="section" variant="split" title="Análise do produto" subtitle="Desempenho e engajamento dos usuários." divider wrap>
          <template #actions>
            <VButton size="sm" variant="secondary">Filtros</VButton>
            <VButton size="sm">Exportar</VButton>
          </template>
        </VDashboardRow>
        <VDashboardRow variant="wrap" gap="medium" align="stretch" aria-label="Indicadores">
          <VStatCard v-for="k in kpis" :key="k.id" :data-test-id="'v-dashboard-row-item-' + k.id" style="flex:1 1 200px" :label="k.label" :value="k.value" :delta="k.delta" delta-caption="vs. período anterior" :icon="k.icon" size="sm" variant="outlined" />
        </VDashboardRow>
      </div>
    `,
  }),
}

export const Variants: Story = {
  parameters: {
    docs: { description: { story: 'As quatro variantes: **standard** (espaço uniforme), **dense** (gap compacto), **split** (conteúdo à esquerda e ações à direita) e **wrap** (quebra automática).' } },
  },
  render: () => ({
    components: { VDashboardRow, VButton },
    setup: () => ({ tile, variants: ['standard', 'dense', 'split', 'wrap'] }),
    template: `
      <div style="display:flex;flex-direction:column;gap:20px">
        <div v-for="v in variants" :key="v" :data-test-id="'docs-dashboard-row-variant-' + v">
          <p style="margin:0 0 6px;font-size:12px;color:var(--v-color-text-muted)">{{ v }}</p>
          <VDashboardRow :variant="v" :aria-label="'Fileira ' + v">
            <div v-for="n in (v === 'wrap' ? 6 : 4)" :key="n" :style="tile">Item {{ n }}</div>
            <template v-if="v === 'split'" #actions><VButton size="sm" variant="secondary">Ações</VButton></template>
          </VDashboardRow>
        </div>
      </div>
    `,
  }),
}

export const Sizes: Story = {
  parameters: {
    docs: { description: { story: 'Espaçamento predefinido entre itens: `compact` (8px), `medium` (16px, padrão) e `spacious` (24px), todos da escala `--v-space-*`.' } },
  },
  render: () => ({
    components: { VDashboardRow },
    setup: () => ({ tile, gaps: ['compact', 'medium', 'spacious'] }),
    template: `
      <div style="display:flex;flex-direction:column;gap:20px">
        <div v-for="g in gaps" :key="g" :data-test-id="'docs-dashboard-row-size-' + g">
          <p style="margin:0 0 6px;font-size:12px;color:var(--v-color-text-muted)">{{ g }}</p>
          <VDashboardRow :gap="g" :aria-label="'Gap ' + g">
            <div v-for="n in 4" :key="n" :style="tile">Item {{ n }}</div>
          </VDashboardRow>
        </div>
      </div>
    `,
  }),
}

export const States: Story = {
  parameters: {
    docs: { description: { story: 'Estados de fileiras interativas: **padrão**, **selecionada** (`selectable` + `v-model:selected`, alterna com clique, Enter ou Espaço), **alvo de largada** (`dropTarget`, indicador tracejado) e **desativada** (`disabled`). Passe o mouse sobre a primeira para ver o realce de hover.' } },
  },
  render: () => ({
    components: { VDashboardRow },
    setup: () => {
      const selected = ref(true)
      const hover = ref(false)
      return { tile, selected, hover }
    },
    template: `
      <div style="display:flex;flex-direction:column;gap:16px">
        <VDashboardRow data-test-id="docs-dashboard-row-state-default" selectable v-model:selected="hover" title="Padrão e hover" gap="compact">
          <div v-for="n in 3" :key="n" :style="tile">Item {{ n }}</div>
        </VDashboardRow>
        <VDashboardRow data-test-id="docs-dashboard-row-state-selected" selectable v-model:selected="selected" title="Selecionada" gap="compact">
          <div v-for="n in 3" :key="n" :style="tile">Item {{ n }}</div>
        </VDashboardRow>
        <VDashboardRow data-test-id="docs-dashboard-row-state-drag-target" drop-target title="Alvo de largada" gap="compact">
          <div v-for="n in 3" :key="n" :style="tile">Item {{ n }}</div>
        </VDashboardRow>
        <VDashboardRow data-test-id="docs-dashboard-row-state-disabled" disabled title="Desativada" gap="compact">
          <div v-for="n in 3" :key="n" :style="tile">Item {{ n }}</div>
        </VDashboardRow>
      </div>
    `,
  }),
}

export const Dense: Story = {
  parameters: { docs: { description: { story: 'Variante **dense**: força o gap `compact` para layouts apertados.' } } },
  args: { variant: 'dense', title: 'Filtros rápidos', subtitle: undefined },
}

export const WithDivider: Story = {
  parameters: { docs: { description: { story: 'Separador inferior opcional (`divider`) para marcar o fim do cabeçalho de seção.' } } },
  args: { divider: true },
}
