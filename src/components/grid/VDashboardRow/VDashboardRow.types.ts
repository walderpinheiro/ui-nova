export type VDashboardRowVariant = 'standard' | 'dense' | 'split' | 'wrap'
export type VDashboardRowGap = 'compact' | 'medium' | 'spacious'
export type VDashboardRowAlign = 'start' | 'center' | 'end' | 'stretch' | 'baseline'
export type VDashboardRowJustify = 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly'
export type VDashboardRowTag = 'div' | 'section'

export interface VDashboardRowProps {
  /** Layout: `standard` (espaço uniforme), `dense` (gap compacto), `split` (conteúdo à esquerda, ações à direita) ou `wrap` (quebra em telas pequenas). */
  variant?: VDashboardRowVariant
  /** Espaço entre os itens: `compact` 8px, `medium` 16px, `spacious` 24px. `dense` força `compact`. */
  gap?: VDashboardRowGap
  /** Alinhamento vertical dos itens (`align-items`). */
  align?: VDashboardRowAlign
  /** Distribuição horizontal (`justify-content`). Default `between` em `split`, `start` nos demais. */
  justify?: VDashboardRowJustify
  /** Força a quebra de linha. `variant="wrap"` já liga a quebra. */
  wrap?: boolean
  /** Exibe o separador inferior opcional. */
  divider?: boolean
  /** Título da fileira (vira heading quando `as="section"`). */
  title?: string
  /** Subtítulo exibido sob o título. */
  subtitle?: string
  /** Elemento raiz. `section` usa o título como nome acessível. */
  as?: VDashboardRowTag
  /** Torna a fileira selecionável (foco, Enter/Espaço e clique alternam `selected`). */
  selectable?: boolean
  /** Estado selecionado (`v-model:selected`). */
  selected?: boolean
  /** Mostra o indicador tracejado de largada (drag target). */
  dropTarget?: boolean
  /** Desativa hover, seleção e interação. */
  disabled?: boolean
  /** Nome acessível quando não há título. */
  ariaLabel?: string
}

export interface VDashboardRowEmits {
  'update:selected': [selected: boolean]
}
