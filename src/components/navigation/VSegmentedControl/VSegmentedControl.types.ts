import type { VMotionLevel } from '../../../motion/types'

export interface VSegmentedControlOption {
  value: string
  label?: string
  icon?: string
  /** Contagem discreta depois do rótulo (ex.: itens na aba). */
  count?: number | string
  disabled?: boolean
  ariaLabel?: string
}

export type VSegmentedControlSize = 'sm' | 'md' | 'lg'
export type VSegmentedControlVariant = 'default' | 'pill'
/** `primary`: indicador na cor de marca. `neutral`: pílula clara sobre trilho cinza. */
export type VSegmentedControlTone = 'primary' | 'neutral'

export interface VSegmentedControlProps {
  modelValue?: string
  options?: VSegmentedControlOption[]
  disabled?: boolean
  /** Stretch to the container width with equally sized segments. */
  fullWidth?: boolean
  size?: VSegmentedControlSize
  variant?: VSegmentedControlVariant
  tone?: VSegmentedControlTone
  ariaLabel?: string
  motion?: VMotionLevel
}
