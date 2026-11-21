export type VSpinnerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type VSpinnerVariant = 'circular' | 'dots' | 'ring' | 'inline' | 'lattice'
export type VSpinnerColor = 'default' | 'primary'

export interface VSpinnerProps {
  /** Visual style of the indicator. */
  variant?: VSpinnerVariant
  /** Indicator color treatment. */
  color?: VSpinnerColor
  /** Uses `currentColor` so the spinner follows the surrounding text (buttons, items). */
  inheritColor?: boolean
  /** Diameter of the spinner. */
  size?: VSpinnerSize
  /**
   * Visible loading text. Quando vazio (`""`), o texto acessível do fallback
   * ("Loading") continua sendo anunciado via `role="status"`.
   */
  label?: string
  /**
   * `true` quando o contexto já anuncia o carregamento (ex.: texto visível ou
   * `aria-busy` no container). Oculta o spinner da árvore de acessibilidade
   * (`aria-hidden="true"`, sem `role`). Default `false`.
   */
  decorative?: boolean
  /** Optional override for the accessible name. */
  ariaLabel?: string
  /** Freezes animation and marks the control unavailable. */
  disabled?: boolean
  /** Exposes a busy state for async contexts. */
  loading?: boolean
  /** Pauses animation while keeping the indicator visible. */
  paused?: boolean
  /** Lattice Loader: grid dimension (3 or 4). */
  latticeSize?: 3 | 4
  /** Lattice Loader: status verb beside the grid. */
  verb?: string
  /** Lattice Loader: resolved state. */
  resolved?: 'success' | 'error' | null
}
