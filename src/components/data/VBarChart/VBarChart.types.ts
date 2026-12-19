export type VBarChartVariant = 'pill' | 'solid'
/** `primary` fits plain surfaces; `inverse` draws translucent white bars for colored backgrounds. */
export type VBarChartTone = 'primary' | 'neutral' | 'inverse'
/** Status de uma barra isolada (anomalia). */
export type VBarChartDatumTone = 'danger' | 'warning'
export type VBarChartValueMode = 'active' | 'all' | 'none'

export interface VBarChartDatum {
  label: string
  value: number
  /** Formatted value for the tooltip/label (e.g. "$84.6K"). */
  display?: string
  /** Marca a barra como fora do esperado; a cor de status aparece só nela. */
  tone?: VBarChartDatumTone
}

export interface VBarChartProps {
  data?: VBarChartDatum[]
  /** Index of the emphasized bar (`v-model:active`). Defaults to the last bar; `-1` emphasizes none. */
  active?: number
  /** Plot height in px (labels excluded). */
  height?: number
  variant?: VBarChartVariant
  tone?: VBarChartTone
  /** Which bars show their value above them. */
  showValue?: VBarChartValueMode
  showLabels?: boolean
  /** Bars become buttons that set `active` on click/focus. */
  interactive?: boolean
  max?: number
  /**
   * Valor de referência (meta, limite): desenha uma linha tracejada nessa altura.
   * Sem `max`, a escala cresce para incluir o limite. Com `max` menor que o limite, a linha não é desenhada.
   */
  threshold?: number
  /** Texto curto na ponta da linha de referência (ex.: "Meta 80"). */
  thresholdLabel?: string
  ariaLabel?: string
  dataTestId?: string
}

export type VBarChartEmits = {
  'update:active': [index: number]
  select: [datum: VBarChartDatum, index: number]
}
