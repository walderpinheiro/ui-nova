import type { IconifyIcon } from '@iconify/types'
import checkIcon from '@iconify-icons/keyline-icons/check'
import chevronDownIcon from '@iconify-icons/keyline-icons/chevron-down'
import type { VThoughtLineProps } from './VThoughtLine.types'
import { V_MOTION_DEFAULT } from '../../../motion/types'

// Glifo do estado concluído. Enquanto pensa, o glifo é um VSpinner (atividade real, não enfeite).
export const V_THOUGHT_LINE_GLYPH_ICON: IconifyIcon = checkIcon
export const V_THOUGHT_LINE_CHEVRON_ICON: IconifyIcon = chevronDownIcon

export function mountVThoughtLine(props: VThoughtLineProps) {
  const steps = props.steps ?? []
  const duration = props.duration ?? 0

  return {
    label: props.label ?? 'Thinking',
    steps,
    duration,
    motion: props.motion ?? V_MOTION_DEFAULT,
    defaultExpanded: props.defaultExpanded ?? false,
    glyphIcon: V_THOUGHT_LINE_GLYPH_ICON,
    chevronIcon: V_THOUGHT_LINE_CHEVRON_ICON,
    isComplete: duration > 0,
  } as const
}
