import { computed, ref } from 'vue'
import { usePointerDrag } from '../../../composables/usePointerDrag'
import type { VToastProps } from './VToast.types'

export function useVToastMotion(
  props: VToastProps,
  dismiss: () => void,
) {
  const rootRef = ref<HTMLElement | null>(null)
  const isExpressive = computed(() => props.motion === 'expressive' && !props.disabled)

  // Depois de um arraste que dispensa, o toast segue no sentido do gesto até sumir (px). 0 = parado.
  const flung = ref(0)

  const drag = usePointerDrag(rootRef, {
    axis: 'y',
    rubberBand: true,
    min: 0,
    max: 0,
    onCommit: (offset, velocity) => {
      // Um quarto da própria altura já decide (o arraste tem resistência, então é um gesto claro).
      const height = rootRef.value?.offsetHeight ?? 0
      const commit = Math.max(12, height * 0.25)
      if (drag.snapFromVelocity(offset, velocity) || offset > commit) {
        // Sai mantendo o sentido e o ritmo do gesto, em vez de voltar e sumir no lugar.
        flung.value = Math.max(0, offset) + Math.max(24, Math.min(96, Math.abs(velocity) * 160))
        dismiss()
      }
      drag.reset()
    },
  })

  const rootStyle = computed(() => {
    if (!isExpressive.value) return undefined
    if (flung.value) {
      return {
        transform: `translateY(${flung.value}px)`,
        opacity: '0',
      }
    }
    if (!drag.offset.value) return undefined
    return {
      transform: `translateY(${Math.max(0, drag.offset.value)}px)`,
      transition: drag.dragging.value ? 'none' : undefined,
    }
  })

  const onPointerDown = (event: PointerEvent) => {
    if (!isExpressive.value) return
    drag.onPointerDown(event)
  }

  const onPointerMove = (event: PointerEvent) => {
    if (!isExpressive.value || !drag.dragging.value) return
    drag.onPointerMove(event)
  }

  const onPointerUp = (event: PointerEvent) => {
    if (!isExpressive.value || !drag.dragging.value) return
    drag.onPointerUp(event)
  }

  return {
    isExpressive,
    rootRef,
    rootStyle,
    onPointerDown,
    onPointerMove,
    onPointerUp,
  }
}
