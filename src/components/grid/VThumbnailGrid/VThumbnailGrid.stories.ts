import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import VButton from '../../form/VButton/VButton.vue'
import VThumbnailGrid from './VThumbnailGrid.vue'
import type { VThumbnailItem } from './VThumbnailGrid.types'

/** Arte local em SVG (sem rede): gradiente com montanhas, para as stories rodarem offline. */
function art(hue: number, shape: 'mountain' | 'sun' | 'wave' = 'mountain') {
  const a = `hsl(${hue} 70% 62%)`
  const b = `hsl(${(hue + 40) % 360} 65% 38%)`
  const fg =
    shape === 'mountain'
      ? '<path d="M0 150 L60 80 L95 115 L135 60 L200 150 Z" fill="rgba(255,255,255,0.55)"/>'
      : shape === 'sun'
        ? '<circle cx="140" cy="60" r="28" fill="rgba(255,255,255,0.7)"/><path d="M0 160 Q100 110 200 160 Z" fill="rgba(255,255,255,0.4)"/>'
        : '<path d="M0 120 Q50 95 100 120 T200 120 V200 H0 Z" fill="rgba(255,255,255,0.45)"/>'
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="200" height="200" fill="url(#g)"/>${fg}</svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

const media: VThumbnailItem[] = [
  { id: 'mountains', label: 'montanhas.jpg', meta: '2,4 MB · há 2 dias', src: art(210), alt: 'Montanhas ao amanhecer' },
  { id: 'beach', label: 'praia.jpg', meta: '1,8 MB · há 3 dias', src: art(190, 'wave'), alt: 'Praia com ondas' },
  { id: 'brand-guide', label: 'guia-da-marca.pdf', meta: '4,2 MB · há 5 dias', fileType: 'pdf' },
  { id: 'product-demo', label: 'demo-do-produto.mp4', meta: '12,4 MB · há 1 semana', src: art(280, 'sun'), kind: 'video', alt: 'Capa do vídeo de demonstração' },
  { id: 'plant', label: 'planta.jpg', meta: '1,1 MB · há 1 semana', src: art(120), alt: 'Planta em vaso' },
]

const files: VThumbnailItem[] = [
  { id: 'report', label: 'relatorio.pdf', meta: '4,2 MB' },
  { id: 'proposal', label: 'proposta.docx', meta: '820 KB' },
  { id: 'budget', label: 'orcamento.xlsx', meta: '1,3 MB' },
  { id: 'deck', label: 'apresentacao.pptx', meta: '9,8 MB' },
]

const meta = {
  parameters: {
    docs: {
      description: {
        component:
          '`VThumbnailGrid` é a grade responsiva de miniaturas para mídia, arquivos e galerias. Cada item traz pré-visualização (imagem com lazy-load e fade-in, capa de vídeo ou ícone do tipo de arquivo), rótulo e metadado. Use `size` (`sm` 64px, `md` 96px, `lg` 128px), `variant` (`gallery`, `files`, `selectable`, `compact`), `selection` + `v-model` para seleção simples ou múltipla e `actions` para as ações rápidas (ver, baixar, mais). Setas, Home e End navegam entre as miniaturas (roving tabindex); Enter ou Espaço abrem ou alternam a seleção.',
      },
    },
  },
  title: 'grid/VThumbnailGrid',
  component: VThumbnailGrid,
  tags: ['autodocs'],
  args: { items: media, size: 'md', variant: 'gallery', actions: true, ariaLabel: 'Biblioteca de mídia' },
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    variant: { control: 'select', options: ['gallery', 'files', 'selectable', 'compact'] },
    selection: { control: 'select', options: ['none', 'single', 'multiple'] },
  },
} satisfies Meta<typeof VThumbnailGrid>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: {
    docs: { description: { story: 'Biblioteca de mídia com imagens, um PDF e um vídeo. Passe o mouse (ou foque com Tab) para ver as ações rápidas.' } },
  },
  args: {},
}

export const InContext: Story = {
  parameters: {
    docs: { description: { story: 'Biblioteca de arquivos do projeto: filtros por tipo, botão de upload e seleção múltipla com contador.' } },
  },
  render: () => ({
    components: { VThumbnailGrid, VButton },
    setup: () => {
      const filter = ref<'all' | 'image' | 'video' | 'file'>('all')
      const selected = ref<string[]>([])
      const items = ref<VThumbnailItem[]>([...media])
      const filters = [
        { id: 'all', label: 'Todos' },
        { id: 'image', label: 'Imagens' },
        { id: 'video', label: 'Vídeos' },
        { id: 'file', label: 'Documentos' },
      ] as const
      const visible = () => items.value.filter((i) => filter.value === 'all' || (i.kind ?? (i.src ? 'image' : 'file')) === filter.value)
      let n = 1
      const upload = () => items.value.push({ id: 'novo-' + n, label: `novo-${n++}.jpg`, meta: 'enviando…', loading: true })
      return { filter, filters, selected, visible, upload }
    },
    template: `
      <div style="display:flex;flex-direction:column;gap:12px">
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
          <VButton v-for="f in filters" :key="f.id" size="sm" :variant="filter === f.id ? 'primary' : 'secondary'" :aria-pressed="String(filter === f.id)" @click="filter = f.id">{{ f.label }}</VButton>
          <span style="margin-left:auto;font-size:13px;color:var(--v-color-text-muted)">{{ selected.length }} selecionado(s)</span>
          <VButton size="sm" data-test-id="v-thumbnail-upload" aria-label="Enviar arquivo" @click="upload">+ Enviar</VButton>
        </div>
        <VThumbnailGrid :items="visible()" selection="multiple" v-model="selected" actions aria-label="Arquivos do projeto" />
      </div>
    `,
  }),
}

export const Variants: Story = {
  parameters: {
    docs: { description: { story: '**gallery** (fotos), **files** (ícones coloridos por tipo: PDF, DOC, XLS, PPT), **selectable** (seleção múltipla com anel e ✓) e **compact** (grade densa; a legenda fica só para leitores de tela).' } },
  },
  render: () => ({
    components: { VThumbnailGrid },
    setup: () => ({ media, files, picked: ref(['mountains']) }),
    template: `
      <div style="display:flex;flex-direction:column;gap:24px">
        <div data-test-id="docs-thumbnail-grid-variant-gallery"><p style="margin:0 0 8px;font-size:12px;color:var(--v-color-text-muted)">gallery</p><VThumbnailGrid :items="media.filter(m => m.src).slice(0, 4)" aria-label="Galeria" /></div>
        <div data-test-id="docs-thumbnail-grid-variant-files"><p style="margin:0 0 8px;font-size:12px;color:var(--v-color-text-muted)">files</p><VThumbnailGrid variant="files" :items="files" aria-label="Arquivos" /></div>
        <div data-test-id="docs-thumbnail-grid-variant-selectable"><p style="margin:0 0 8px;font-size:12px;color:var(--v-color-text-muted)">selectable</p><VThumbnailGrid variant="selectable" v-model="picked" :items="media.filter(m => m.src).slice(0, 4)" aria-label="Seleção" /></div>
        <div data-test-id="docs-thumbnail-grid-variant-compact"><p style="margin:0 0 8px;font-size:12px;color:var(--v-color-text-muted)">compact</p><VThumbnailGrid variant="compact" size="sm" :items="media.filter(m => m.src)" aria-label="Compacta" /></div>
      </div>
    `,
  }),
}

export const Sizes: Story = {
  parameters: {
    docs: { description: { story: 'Tamanhos: `sm` (64px), `md` (96px, padrão) e `lg` (128px). A coluna cresce para preencher a linha e nunca passa da largura do container.' } },
  },
  render: () => ({
    components: { VThumbnailGrid },
    setup: () => ({ items: media.slice(0, 3), sizes: ['sm', 'md', 'lg'] }),
    template: `
      <div style="display:flex;flex-direction:column;gap:24px">
        <div v-for="s in sizes" :key="s" :data-test-id="'docs-thumbnail-grid-size-' + s">
          <p style="margin:0 0 8px;font-size:12px;color:var(--v-color-text-muted)">{{ s }}</p>
          <VThumbnailGrid :size="s" :items="items" :aria-label="'Tamanho ' + s" />
        </div>
      </div>
    `,
  }),
}

export const States: Story = {
  parameters: {
    docs: { description: { story: 'Estados por item: **padrão**, **hover** com ações rápidas, **selecionado** (anel, ✓ e `aria-pressed`), **carregando** (esqueleto com shimmer e `aria-busy`) e **desativado**.' } },
  },
  render: () => ({
    components: { VThumbnailGrid },
    setup: () => ({
      items: [
        { id: 'default', label: 'padrao.jpg', meta: '2,4 MB', src: art(210), alt: 'Montanhas' },
        { id: 'hover', label: 'hover.jpg', meta: 'passe o mouse', src: art(160, 'wave'), alt: 'Ondas' },
        { id: 'selected', label: 'selecionado.jpg', meta: '1,8 MB', src: art(30, 'sun'), alt: 'Pôr do sol' },
        { id: 'loading', label: 'carregando.jpg', meta: 'enviando…', loading: true },
        { id: 'disabled', label: 'desativado.jpg', meta: 'indisponível', src: art(260), alt: 'Montanhas roxas', disabled: true },
      ] as VThumbnailItem[],
      sel: ref(['selected']),
    }),
    template: `<VThumbnailGrid data-test-id="docs-thumbnail-grid-states" :items="items" selection="multiple" v-model="sel" actions aria-label="Estados" />`,
  }),
}

export const SingleSelection: Story = {
  parameters: { docs: { description: { story: 'Seleção **simples** (`selection="single"`): escolher outra miniatura troca a seleção.' } } },
  args: { selection: 'single', modelValue: ['beach'], actions: false },
}

export const Files: Story = {
  parameters: { docs: { description: { story: 'Variante **files** com ícone e cor por extensão.' } } },
  args: { variant: 'files', items: files, actions: false },
}

export const Empty: Story = {
  parameters: { docs: { description: { story: 'Sem itens: mostra `emptyLabel` (ou o slot `empty`).' } } },
  args: { items: [], emptyLabel: 'Nenhum arquivo nesta pasta.' },
}
