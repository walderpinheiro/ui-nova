import type { IconifyIcon } from '@iconify/types'
import gripIcon from '@iconify-icons/keyline-icons/grip-vertical'
import moreIcon from '@iconify-icons/keyline-icons/more-horizontal'
import xIcon from '@iconify-icons/keyline-icons/x'
import plusIcon from '@iconify-icons/keyline-icons/plus'
import checkIcon from '@iconify-icons/keyline-icons/check'
import arrowRightIcon from '@iconify-icons/keyline-icons/arrow-right'
import arrowUpRightIcon from '@iconify-icons/keyline-icons/arrow-up-right'
import arrowDownRightIcon from '@iconify-icons/keyline-icons/arrow-down-right'
import type { VWidgetCellProps, VWidgetCellSize, VWidgetCellTrend } from './VWidgetCell.types'

export const WIDGET_CELL_UI_ICONS = {
  grip: gripIcon,
  more: moreIcon,
  close: xIcon,
  add: plusIcon,
  check: checkIcon,
  arrow: arrowRightIcon,
  up: arrowUpRightIcon,
  down: arrowDownRightIcon,
} satisfies Record<string, IconifyIcon>

/** Dimensões de referência (px) de cada tamanho. */
export const WIDGET_CELL_SIZES: Record<VWidgetCellSize, { width: number; height: number }> = {
  small: { width: 280, height: 180 },
  medium: { width: 320, height: 220 },
  large: { width: 360, height: 280 },
  wide: { width: 560, height: 220 },
}

export function resolveWidgetTrend(delta: string | number | undefined, trend?: VWidgetCellTrend): VWidgetCellTrend {
  if (trend) return trend
  if (delta === undefined || delta === '') return 'neutral'
  const s = String(delta).trim()
  if (s.startsWith('-') || s.startsWith('−')) return 'down'
  if (s === '0' || s === '0%') return 'neutral'
  return 'up'
}

export function mountVWidgetCell(props: VWidgetCellProps) {
  const variant = props.variant ?? 'stat'
  const size = props.size ?? 'medium'
  const dims = WIDGET_CELL_SIZES[size]
  const state = props.disabled ? 'disabled' : props.loading ? 'loading' : props.selected ? 'selected' : 'default'
  return {
    variant,
    size,
    dims,
    state,
    trend: resolveWidgetTrend(props.delta, props.trend),
  } as const
}
