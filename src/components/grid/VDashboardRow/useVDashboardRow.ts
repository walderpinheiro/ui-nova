import { computed, useId } from 'vue'
import { mountVDashboardRow } from './mountVDashboardRow'
import type { VDashboardRowProps } from './VDashboardRow.types'

export function useVDashboardRow(props: VDashboardRowProps, onToggle: (selected: boolean) => void) {
  const config = computed(() => mountVDashboardRow(props))
  const titleId = `v-dashboard-row-title-${useId()}`
  const interactive = computed(() => Boolean(props.selectable) && !props.disabled)

  const rootAttrs = computed(() => {
    const c = config.value
    const isSection = props.as === 'section'
    return {
      class: [
        'v-dashboard-row',
        `v-dashboard-row--${c.variant}`,
        {
          'v-dashboard-row--divider': props.divider,
          'v-dashboard-row--selectable': interactive.value,
          'v-dashboard-row--selected': props.selected,
          'v-dashboard-row--drop-target': props.dropTarget,
          'v-dashboard-row--disabled': props.disabled,
        },
      ],
      'data-test-id': 'v-dashboard-row',
      'data-variant': c.variant,
      'data-gap': c.gap,
      'data-wrap': String(c.wrap),
      'data-state': c.state,
      role: interactive.value ? 'button' : isSection ? undefined : props.ariaLabel ? 'group' : undefined,
      tabindex: interactive.value ? 0 : undefined,
      'aria-pressed': interactive.value ? String(Boolean(props.selected)) : undefined,
      'aria-disabled': props.disabled ? (true as const) : undefined,
      'aria-label': props.ariaLabel,
      'aria-labelledby': !props.ariaLabel && props.title && (isSection || interactive.value) ? titleId : undefined,
      style: {
        '--v-dashboard-row-gap': c.gapCss,
        '--v-dashboard-row-align': c.align,
        '--v-dashboard-row-justify': c.justifyCss,
      },
    }
  })

  function toggle() {
    if (!interactive.value) return
    onToggle(!props.selected)
  }

  function onKeydown(event: KeyboardEvent) {
    if (!interactive.value || event.target !== event.currentTarget) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      toggle()
    }
  }

  function onClick(event: MouseEvent) {
    // cliques em controles internos (botões, links, campos) não alternam a seleção da fileira
    const t = event.target as HTMLElement | null
    const control = t?.closest?.('button, a, input, select, textarea')
    if (control && control !== event.currentTarget) return
    toggle()
  }

  return { config, rootAttrs, titleId, onKeydown, onClick }
}
