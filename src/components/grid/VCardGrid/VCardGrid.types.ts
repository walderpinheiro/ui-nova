import type { VGridCols } from '../shared/gridUtils'

export type VCardGridGap = number

export interface VCardGridProps {
  /** Número fixo de colunas, ou mapa por breakpoint ({ default, sm, md, lg, xl }). Ignorado quando `minCardWidth` é definido. */
  cols?: VGridCols
  /** Largura mínima de cada card (px). Ativa o modo auto-fill: o número de colunas se adapta à largura do container. */
  minCardWidth?: number
  gap?: VCardGridGap
  ariaLabel?: string
}
