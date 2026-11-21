import { computed, type Ref } from 'vue'
import type { DropdownMenuPlacement } from '../../navigation/VDropdownMenu/positionDropdownMenu'
import { useAnchoredOverlay } from '../../_shared/useAnchoredOverlay'

/**
 * Wrapper de compatibilidade sobre `useAnchoredOverlay` (assinatura e retorno preservados).
 * Scroll, resize e ResizeObserver agora são tratados pelo composable enquanto `open` é true,
 * então `bindListeners`/`unbindListeners` são no-ops mantidos só para os chamadores existentes.
 */
export function useOverlayPosition(
  triggerRef: Ref<HTMLElement | null>,
  panelRef: Ref<HTMLElement | null>,
  open: Ref<boolean>,
  preferredAlign: 'start' | 'end' = 'start',
  gap = 8,
  estimatePanelHeight = 320,
) {
  const anchored = useAnchoredOverlay(triggerRef, panelRef, open, {
    side: 'bottom',
    align: preferredAlign,
    gap,
    estimatedPanelHeight: estimatePanelHeight,
  })

  // Este wrapper só produz lados bottom/top e alinhamentos start/end.
  const placement = computed(() => anchored.placement.value as DropdownMenuPlacement)

  const bindListeners = () => {}
  const unbindListeners = () => {}

  return {
    placement,
    positionStyle: anchored.style,
    updatePosition: anchored.update,
    bindListeners,
    unbindListeners,
  }
}
