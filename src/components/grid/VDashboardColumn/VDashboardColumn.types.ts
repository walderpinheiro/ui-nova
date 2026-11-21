import type { IconifyIcon } from '@iconify/types'

export type VDashboardColumnVariant = 'fixed' | 'fluid' | 'collapsible' | 'sticky'
export type VDashboardColumnSize = 'narrow' | 'medium' | 'wide'

export interface VDashboardColumnProps {
  /** Título do cabeçalho da coluna (também é o nome acessível da região). */
  title?: string
  /** Ícone opcional antes do título. */
  icon?: IconifyIcon
  /** Comportamento: `fixed` (largura em px), `fluid` (preenche o espaço), `collapsible` (vira um trilho) ou `sticky` (fica visível na rolagem). */
  variant?: VDashboardColumnVariant
  /** Largura predefinida: `narrow` 240px, `medium` 300px, `wide` 400px. */
  size?: VDashboardColumnSize
  /** Largura em px (`v-model:width`). Sobrepõe `size`; atualizada ao redimensionar. */
  width?: number
  /** Largura mínima ao redimensionar (px). */
  minWidth?: number
  /** Largura máxima ao redimensionar (px). */
  maxWidth?: number
  /** Mostra a borda de redimensionamento (ponteiro e setas do teclado). */
  resizable?: boolean
  /** Estado recolhido (`v-model:collapsed`). Só tem efeito com `variant="collapsible"`. */
  collapsed?: boolean
  /** Distância do topo (px) quando `variant="sticky"`. */
  stickyTop?: number
  /** Mostra o grip de arrastar no cabeçalho (para builders). */
  draggable?: boolean
  /** Mostra o botão de mais ações (…) no cabeçalho. */
  menu?: boolean
  /** Aceita widgets arrastados (HTML5 drag and drop) e revela a zona de largada. */
  droppable?: boolean
  /** Força a zona de largada visível (pré-visualização de inserção). */
  dropTarget?: boolean
  /** Texto da zona de largada. */
  dropLabel?: string
  /** Rótulo do botão de adicionar na zona de largada. Vazio esconde o botão. */
  addLabel?: string
  /** Estado selecionado (anel de destaque). */
  selected?: boolean
  /** Desativa interação. */
  disabled?: boolean
  /** Nome acessível quando não há título. */
  ariaLabel?: string
}

export interface VDashboardColumnEmits {
  'update:collapsed': [collapsed: boolean]
  'update:width': [width: number]
  /** Um item foi solto na coluna. */
  drop: [event: DragEvent]
  /** O botão de adicionar da zona de largada foi acionado. */
  add: []
  /** O botão de mais ações (…) foi acionado. */
  menu: [event: MouseEvent]
}
