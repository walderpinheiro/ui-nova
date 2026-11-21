import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import walletIcon from '@iconify-icons/keyline-icons/wallet'
import usersIcon from '@iconify-icons/keyline-icons/users'
import clockIcon from '@iconify-icons/keyline-icons/clock'
import sparklesIcon from '@iconify-icons/keyline-icons/sparkles'
import chartIcon from '@iconify-icons/keyline-icons/chart-bar'
import sendIcon from '@iconify-icons/keyline-icons/send'
import VBarChart from '../../data/VBarChart/VBarChart.vue'
import VAvatar from '../../images/VAvatar/VAvatar.vue'
import VCardGrid from '../VCardGrid/VCardGrid.vue'
import VWidgetCell from './VWidgetCell.vue'

const meta = {
  parameters: {
    docs: {
      description: {
        component:
          '`VWidgetCell` é a célula unitária do dashboard: envolve qualquer conteúdo (KPI, gráfico, lista, CTA) com cabeçalho (ícone, título, subtítulo, grip, menu … e fechar ×), área de conteúdo e rodapé (link e metadado). Use `variant` (`stat`, `chart`, `list`, `action`, `placeholder`), `size` (`small` 280×180, `medium` 320×220, `large` 360×280, `wide` 560×220) ou `stretch` dentro de grids, e os estados `selectable`/`v-model:selected`, `loading` e `disabled`.',
      },
    },
  },
  title: 'grid/VWidgetCell',
  component: VWidgetCell,
  tags: ['autodocs'],
  args: {
    title: 'Receita total',
    subtitle: 'Este mês',
    variant: 'stat',
    size: 'medium',
    value: 'R$ 24.780',
    delta: '+12%',
    deltaCaption: 'vs. mês passado',
    footerLabel: 'Ver detalhes',
    updatedLabel: 'Atualizado há 2 min',
    menu: true,
    selectable: false,
    loading: false,
    disabled: false,
  },
  argTypes: {
    variant: { control: 'select', options: ['stat', 'chart', 'list', 'action', 'placeholder'] },
    size: { control: 'select', options: ['small', 'medium', 'large', 'wide'] },
  },
} satisfies Meta<typeof VWidgetCell>

export default meta
type Story = StoryObj<typeof meta>

const sales = [
  { label: 'Seg', value: 32 },
  { label: 'Ter', value: 45 },
  { label: 'Qua', value: 38 },
  { label: 'Qui', value: 56 },
  { label: 'Sex', value: 61 },
  { label: 'Sáb', value: 40 },
  { label: 'Dom', value: 28 },
]

const products = [
  { label: 'VueUI Pro', value: 482 },
  { label: 'Nova Icons', value: 320 },
  { label: 'UI Templates', value: 287 },
]

export const Default: Story = {
  parameters: {
    docs: { description: { story: 'Célula **stat** com ícone, KPI, variação e rodapé. Use **Controls** para trocar `variant`, `size` e os estados.' } },
  },
  render: (args) => ({
    components: { VWidgetCell },
    setup: () => ({ args, walletIcon }),
    template: `<VWidgetCell v-bind="args" :icon="walletIcon" />`,
  }),
}

export const InContext: Story = {
  parameters: {
    docs: { description: { story: 'Quatro células num `VCardGrid` com `stretch`: receita (KPI + barras), usuários ativos, atividade recente (lista com avatares) e uma chamada para convidar a equipe com botão de fechar.' } },
  },
  render: () => ({
    components: { VWidgetCell, VBarChart, VAvatar, VCardGrid },
    setup: () => ({ walletIcon, usersIcon, clockIcon, sparklesIcon, sales, activity: [
      { who: 'Olivia Chen', initials: 'OC', what: 'Atualizou as configurações', when: '2 min' },
      { who: 'Marco Diaz', initials: 'MD', what: 'Adicionou um membro', when: '12 min' },
      { who: 'Priya Shah', initials: 'PS', what: 'Concluiu um marco', when: '1 h' },
    ] }),
    template: `
      <VCardGrid :min-card-width="260" :gap="4" aria-label="Dashboard">
        <VWidgetCell stretch size="small" title="Receita total" subtitle="Este mês" :icon="walletIcon" value="R$ 24.780" delta="+12%" menu>
          <VBarChart :data="sales" :height="56" aria-label="Receita por dia" />
        </VWidgetCell>
        <VWidgetCell stretch size="small" title="Usuários ativos" subtitle="Agora" :icon="usersIcon" value="2.419" delta="+8%" delta-caption="nas últimas 24 h" menu footer-label="Ver detalhes" />
        <VWidgetCell stretch size="small" variant="list" title="Atividade recente" :icon="clockIcon" menu>
          <ul style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px">
            <li v-for="a in activity" :key="a.who" style="display:flex;align-items:center;gap:8px;font-size:13px">
              <VAvatar :initials="a.initials" size="sm" :alt="a.who" />
              <span style="flex:1;min-width:0"><strong>{{ a.who }}</strong> <span style="color:var(--v-color-text-muted)">{{ a.what }}</span></span>
              <span style="color:var(--v-color-text-muted);font-size:12px">{{ a.when }}</span>
            </li>
          </ul>
        </VWidgetCell>
        <VWidgetCell stretch size="small" variant="action" title="Trabalhe em equipe" :icon="sparklesIcon" description="Convide a equipe e produza mais juntos." action-label="Convidar equipe" closable />
      </VCardGrid>
    `,
  }),
}

export const Variants: Story = {
  parameters: {
    docs: { description: { story: 'As cinco variantes: **stat** (KPI e métrica), **chart** (mini gráfico no slot padrão), **list** (lista compacta via `items`), **action** (chamada com botão) e **placeholder** (estado vazio de builders; o tile inteiro é um botão que emite `add`).' } },
  },
  render: () => ({
    components: { VWidgetCell, VBarChart },
    setup: () => ({ walletIcon, chartIcon, sendIcon, sparklesIcon, sales, products }),
    template: `
      <div style="display:flex;flex-wrap:wrap;gap:16px">
        <VWidgetCell data-test-id="docs-widget-cell-variant-stat-card" size="small" title="Pedidos" :icon="walletIcon" value="1.284" delta="+12%" />
        <VWidgetCell data-test-id="docs-widget-cell-variant-chart-cell" size="small" variant="chart" title="Vendas" subtitle="Esta semana" :icon="chartIcon">
          <VBarChart :data="sales" :height="80" aria-label="Vendas por dia" />
        </VWidgetCell>
        <VWidgetCell data-test-id="docs-widget-cell-variant-list-cell" size="small" variant="list" title="Produtos mais vendidos" :icon="sparklesIcon" :items="products" />
        <VWidgetCell data-test-id="docs-widget-cell-variant-action-cell" size="small" variant="action" title="Compartilhar relatório" :icon="sendIcon" description="Envie este dashboard para a equipe." action-label="Compartilhar" />
        <VWidgetCell data-test-id="docs-widget-cell-variant-placeholder-cell" size="small" variant="placeholder" action-label="Adicionar widget" description="Escolha um widget para começar." />
      </div>
    `,
  }),
}

export const Sizes: Story = {
  parameters: {
    docs: { description: { story: 'Tamanhos de referência: `small` (280×180), `medium` (320×220, padrão), `large` (360×280) e `wide` (560×220). A largura nunca passa de 100% do container.' } },
  },
  render: () => ({
    components: { VWidgetCell },
    setup: () => ({ walletIcon, sizes: ['small', 'medium', 'large', 'wide'] }),
    template: `
      <div style="display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start">
        <VWidgetCell v-for="s in sizes" :key="s" :data-test-id="'docs-widget-cell-size-' + s" :size="s" :title="s" :icon="walletIcon" value="R$ 24.780" delta="+12%" />
      </div>
    `,
  }),
}

export const States: Story = {
  parameters: {
    docs: { description: { story: 'Estados: **padrão**, **hover** (elevação sutil), **foco** (anel no `:focus-within`), **selecionada** (`selectable` + `v-model:selected`; clique na superfície ou use o botão ✓ com `aria-pressed`), **carregando** (spinner, shimmer e `aria-busy`) e **desativada**.' } },
  },
  render: () => ({
    components: { VWidgetCell },
    setup: () => ({ walletIcon, selected: ref(true), other: ref(false) }),
    template: `
      <div style="display:flex;flex-wrap:wrap;gap:16px">
        <VWidgetCell data-test-id="docs-widget-cell-state-default" size="small" title="Padrão" :icon="walletIcon" value="1.284" />
        <VWidgetCell data-test-id="docs-widget-cell-state-hover" size="small" title="Selecionável" :icon="walletIcon" value="1.284" selectable v-model:selected="other" />
        <VWidgetCell data-test-id="docs-widget-cell-state-selected" size="small" title="Selecionada" :icon="walletIcon" value="1.284" selectable v-model:selected="selected" />
        <VWidgetCell data-test-id="docs-widget-cell-state-loading" size="small" title="Carregando" :icon="walletIcon" value="1.284" loading />
        <VWidgetCell data-test-id="docs-widget-cell-state-disabled" size="small" title="Desativada" :icon="walletIcon" value="1.284" disabled />
      </div>
    `,
  }),
}

export const Builder: Story = {
  parameters: {
    docs: { description: { story: 'Modo builder: `draggable` mostra o grip, `menu` o botão …, `closable` o ×. Fechar remove a célula da lista; o placeholder adiciona uma nova.' } },
  },
  render: () => ({
    components: { VWidgetCell },
    setup: () => {
      const cells = ref([{ id: 1, title: 'Receita' }, { id: 2, title: 'Pedidos' }])
      let next = 3
      const add = () => cells.value.push({ id: next, title: 'Widget ' + next++ })
      const remove = (id: number) => (cells.value = cells.value.filter((c) => c.id !== id))
      return { cells, add, remove, walletIcon }
    },
    template: `
      <div style="display:flex;flex-wrap:wrap;gap:16px">
        <VWidgetCell v-for="c in cells" :key="c.id" size="small" :title="c.title" :icon="walletIcon" value="R$ 9.120" draggable menu closable @close="remove(c.id)" />
        <VWidgetCell size="small" variant="placeholder" action-label="Adicionar widget" description="Escolha um widget para começar." @add="add" />
      </div>
    `,
  }),
}

export const ListCell: Story = {
  parameters: { docs: { description: { story: 'Variante **list** com `items`.' } } },
  args: { variant: 'list', title: 'Produtos mais vendidos', subtitle: undefined, items: products, value: undefined },
}

export const Loading: Story = {
  parameters: { docs: { description: { story: 'Estado **loading**: spinner e shimmer sobre o conteúdo, com `aria-busy`.' } } },
  args: { loading: true },
}
