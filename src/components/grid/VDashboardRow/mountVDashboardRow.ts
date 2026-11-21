import type { VDashboardRowGap, VDashboardRowJustify, VDashboardRowProps } from './VDashboardRow.types'

/** Gap de cada tamanho na escala de espaçamento (`--v-space-*`). */
export const DASHBOARD_ROW_GAP: Record<VDashboardRowGap, string> = {
  compact: 'var(--v-space-2)',
  medium: 'var(--v-space-4)',
  spacious: 'var(--v-space-6)',
}

const JUSTIFY: Record<VDashboardRowJustify, string> = {
  start: 'flex-start',
  center: 'center',
  end: 'flex-end',
  between: 'space-between',
  around: 'space-around',
  evenly: 'space-evenly',
}

export function mountVDashboardRow(props: VDashboardRowProps) {
  const variant = props.variant ?? 'standard'
  const gap: VDashboardRowGap = variant === 'dense' ? 'compact' : (props.gap ?? 'medium')
  const justify: VDashboardRowJustify = props.justify ?? (variant === 'split' ? 'between' : 'start')
  const wrap = Boolean(props.wrap) || variant === 'wrap'
  const state = props.disabled ? 'disabled' : props.dropTarget ? 'drag-target' : props.selected ? 'selected' : 'default'
  return {
    variant,
    gap,
    gapCss: DASHBOARD_ROW_GAP[gap],
    align: props.align ?? 'center',
    justify,
    justifyCss: JUSTIFY[justify],
    wrap,
    state,
  } as const
}
