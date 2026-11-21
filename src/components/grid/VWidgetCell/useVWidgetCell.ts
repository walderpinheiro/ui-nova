import { computed, useId } from 'vue'
import { mountVWidgetCell } from './mountVWidgetCell'
import type { VWidgetCellProps } from './VWidgetCell.types'

export function useVWidgetCell(props: VWidgetCellProps, onToggle: (selected: boolean) => void) {
  const config = computed(() => mountVWidgetCell(props))
  const titleId = `v-widget-cell-title-${useId()}`
  const canSelect = computed(() => Boolean(props.selectable) && !props.disabled && !props.loading)

  const rootAttrs = computed(() => {
    const c = config.value
    return {
      class: [
        'v-widget-cell',
        `v-widget-cell--${c.variant}`,
        `v-widget-cell--${c.size}`,
        {
          'v-widget-cell--stretch': props.stretch,
          'v-widget-cell--selectable': canSelect.value,
          'v-widget-cell--selected': props.selected,
          'v-widget-cell--loading': props.loading,
          'v-widget-cell--disabled': props.disabled,
        },
      ],
      'aria-labelledby': !props.ariaLabel && props.title ? titleId : undefined,
      'aria-label': props.ariaLabel ?? (props.title ? undefined : 'Widget'),
      'aria-busy': props.loading ? (true as const) : undefined,
      'aria-disabled': props.disabled ? (true as const) : undefined,
      'data-test-id': 'v-widget-cell',
      'data-variant': c.variant,
      'data-size': c.size,
      'data-state': c.state,
      style: {
        '--v-widget-cell-width': `${c.dims.width}px`,
        '--v-widget-cell-height': `${c.dims.height}px`,
      },
    }
  })

  function toggle() {
    if (!canSelect.value) return
    onToggle(!props.selected)
  }

  /** Clique na superfície (fora de controles) alterna a seleção. O teclado usa o botão de seleção. */
  function onSurfaceClick(event: MouseEvent) {
    const t = event.target as HTMLElement | null
    if (t?.closest?.('button, a, input, select, textarea, [tabindex]')) return
    toggle()
  }

  return { config, rootAttrs, titleId, canSelect, toggle, onSurfaceClick }
}
