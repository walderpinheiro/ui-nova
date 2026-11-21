import type { IconifyIcon } from '@iconify/types'
import gripIcon from '@iconify-icons/keyline-icons/grip-vertical'
import moreIcon from '@iconify-icons/keyline-icons/more-horizontal'
import chevronLeftIcon from '@iconify-icons/keyline-icons/chevron-left'
import chevronRightIcon from '@iconify-icons/keyline-icons/chevron-right'
import plusIcon from '@iconify-icons/keyline-icons/plus'
import type { VDashboardColumnProps, VDashboardColumnSize } from './VDashboardColumn.types'

export const DASHBOARD_COLUMN_UI_ICONS = {
  grip: gripIcon,
  more: moreIcon,
  collapse: chevronLeftIcon,
  expand: chevronRightIcon,
  add: plusIcon,
} satisfies Record<string, IconifyIcon>

/** Larguras predefinidas (px). */
export const DASHBOARD_COLUMN_WIDTHS: Record<VDashboardColumnSize, number> = {
  narrow: 240,
  medium: 300,
  wide: 400,
}

export const DASHBOARD_COLUMN_RESIZE_STEP = 16

export function clampColumnWidth(width: number, min = 200, max = 560) {
  return Math.round(Math.min(Math.max(width, min), max))
}

export function mountVDashboardColumn(props: VDashboardColumnProps) {
  const variant = props.variant ?? 'fixed'
  const size = props.size ?? 'medium'
  const minWidth = props.minWidth ?? 200
  const maxWidth = props.maxWidth ?? 560
  const width = clampColumnWidth(props.width ?? DASHBOARD_COLUMN_WIDTHS[size], minWidth, maxWidth)
  const collapsed = variant === 'collapsible' && Boolean(props.collapsed)
  const state = props.disabled
    ? 'disabled'
    : collapsed
      ? 'collapsed'
      : props.dropTarget
        ? 'drop-target'
        : props.selected
          ? 'selected'
          : 'default'
  return { variant, size, width, minWidth, maxWidth, collapsed, state } as const
}
