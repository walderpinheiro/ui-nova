import { computed } from 'vue'
import type { VSpinnerProps } from './VSpinner.types'
import { mountVSpinner } from './mountVSpinner'

export function useVSpinner(props: VSpinnerProps) {
  const config = computed(() => mountVSpinner(props))

  const decorative = config.value.decorative

  const rootAttrs = computed(() => ({
    class: [
      'v-spinner',
      `v-spinner--${config.value.variant}`,
      `v-spinner--${config.value.size}`,
      `v-spinner--color-${config.value.color}`,
      { 'v-spinner--spinning': config.value.spinning },
    ],
    // Não decorativo: região viva anunciada. Decorativo: oculto, sem role.
    role: decorative ? undefined : ('status' as const),
    'aria-live': decorative ? undefined : ('polite' as const),
    'aria-hidden': decorative ? ('true' as const) : undefined,
    'aria-busy': config.value.loading || undefined,
    'aria-disabled': config.value.disabled || undefined,
    'aria-label': decorative ? undefined : props.ariaLabel || config.value.srLabel,
    'data-test-id': 'v-spinner',
    'data-variant': config.value.variant,
    'data-color': config.value.color,
    'data-size': config.value.size,
    'data-state': config.value.state,
  }))

  return { config, rootAttrs }
}
