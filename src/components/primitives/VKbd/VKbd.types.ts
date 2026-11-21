export type VKbdSize = 'sm' | 'md'

export interface VKbdProps {
  /** Tecla única, combo em string (`'Ctrl+K'`) ou lista (`['⌘', 'K']`). Usa o slot default quando vazio. */
  keys?: string | string[]
  size?: VKbdSize
  dataTestId?: string
}
