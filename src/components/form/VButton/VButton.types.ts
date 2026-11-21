import type { VMotionLevel } from '../../../motion/types'

export type VButtonSize = 'sm' | 'md' | 'lg'
export type VButtonShape = 'default' | 'pill'
export type VButtonType = 'button' | 'submit' | 'reset'
export type VButtonVariant =
  | 'primary'
  | 'secondary'
  | 'ghost'
  | 'outline'
  | 'destructive'
  /** Dark solid CTA (light: neutral-900 + white text; dark inverts). */
  | 'inverse'
  | 'icon'
  | 'loading'
/** Semântica opcional aplicada sobre `primary`: `success` pinta o CTA com tokens `--v-color-success-*`. */
export type VButtonIntent = 'neutral' | 'success'
export type VButtonMicroInteraction = 'default' | 'fuse' | 'hold' | 'favorite'

export interface VButtonProps {
  disabled?: boolean
  loading?: boolean
  size?: VButtonSize
  /** `pill` is the fully rounded action used in dashboard headers. */
  shape?: VButtonShape
  variant?: VButtonVariant
  /** Só afeta `variant="primary"`. Default `neutral`. */
  intent?: VButtonIntent
  /** Native button behavior. Defaults to button to avoid accidental form submits. */
  type?: VButtonType
  ariaLabel?: string
  motion?: VMotionLevel
  /** Expressive micro-interaction pattern (Fuse, Hold, Pulse Heart). */
  microInteraction?: VButtonMicroInteraction
  /** Fuse Button: undo window in ms after action. */
  undoWindow?: number
  /** Hold Button: ms to hold before confirm. */
  holdDuration?: number
  /** Pulse Heart: displayed count. */
  favoriteCount?: number
}
