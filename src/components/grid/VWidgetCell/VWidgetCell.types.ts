import type { IconifyIcon } from '@iconify/types'

export type VWidgetCellVariant = 'stat' | 'chart' | 'list' | 'action' | 'placeholder'
export type VWidgetCellSize = 'small' | 'medium' | 'large' | 'wide'
export type VWidgetCellTrend = 'up' | 'down' | 'neutral'

export interface VWidgetCellListItem {
  label: string
  value?: string | number
}

export interface VWidgetCellProps {
  /** Título do cabeçalho (nome acessível da célula). */
  title?: string
  /** Subtítulo sob o título (ex.: "Este mês"). */
  subtitle?: string
  /** Ícone do cabeçalho, num tile tingido. */
  icon?: IconifyIcon
  /** Conteúdo: `stat` (KPI), `chart` (mini gráfico no slot), `list` (lista compacta), `action` (CTA) ou `placeholder` (estado vazio de builders). */
  variant?: VWidgetCellVariant
  /** Tamanho de referência: `small` 280×180, `medium` 320×220, `large` 360×280, `wide` 560×220. */
  size?: VWidgetCellSize
  /** Ocupa toda a largura da célula do grid em vez da largura de referência. */
  stretch?: boolean
  /** Valor do KPI (`variant="stat"`). */
  value?: string | number
  /** Variação do KPI, ex.: `+12%`. A tendência é inferida do sinal quando `trend` é omitido. */
  delta?: string | number
  trend?: VWidgetCellTrend
  /** Texto após a variação (ex.: "vs. mês passado"). */
  deltaCaption?: string
  /** Itens da lista (`variant="list"`). */
  items?: VWidgetCellListItem[]
  /** Descrição da chamada (`variant="action"` e `placeholder`). */
  description?: string
  /** Rótulo do botão de ação (`action`) ou do tile de adicionar (`placeholder`). */
  actionLabel?: string
  /** Texto do link do rodapé (ex.: "Ver detalhes"). */
  footerLabel?: string
  /** Destino do link do rodapé. Sem `href`, o link vira botão e emite `footer`. */
  footerHref?: string
  /** Metadado do rodapé (ex.: "Atualizado há 2 min"). */
  updatedLabel?: string
  /** Mostra o grip de arrastar (para builders). */
  draggable?: boolean
  /** Mostra o botão de mais ações (…). */
  menu?: boolean
  /** Mostra o botão de fechar (×). */
  closable?: boolean
  /** Permite selecionar a célula (clique na superfície ou botão de seleção com `aria-pressed`). */
  selectable?: boolean
  /** Estado selecionado (`v-model:selected`). */
  selected?: boolean
  /** Carregando novos dados: spinner sobre um véu e `aria-busy`. */
  loading?: boolean
  /** Desativa a célula. */
  disabled?: boolean
  /** Nome acessível quando não há título. */
  ariaLabel?: string
}

export interface VWidgetCellEmits {
  'update:selected': [selected: boolean]
  /** Botão de mais ações (…). */
  menu: [event: MouseEvent]
  /** Botão de fechar (×). */
  close: []
  /** Botão de ação (`variant="action"`). */
  action: []
  /** Tile de adicionar (`variant="placeholder"`). */
  add: []
  /** Link do rodapé sem `footerHref`. */
  footer: []
}
