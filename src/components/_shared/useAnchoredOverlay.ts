import {
  computed,
  getCurrentScope,
  nextTick,
  onScopeDispose,
  ref,
  toValue,
  watch,
  type ComputedRef,
  type CSSProperties,
  type MaybeRefOrGetter,
  type Ref,
} from 'vue'
import { isClient } from '../../composables/isClient'
import { computeDropdownMenuPosition } from '../navigation/VDropdownMenu/positionDropdownMenu'

export type OverlaySide = 'bottom' | 'top' | 'left' | 'right'
export type OverlayAlign = 'start' | 'center' | 'end'
export type OverlayPlacement = `${OverlaySide}-${OverlayAlign}`

export interface UseAnchoredOverlayOptions {
  /** Lado preferido do trigger. Default 'bottom'. */
  side?: OverlaySide
  /** Alinhamento no eixo transversal ao lado. Default 'start'. */
  align?: OverlayAlign
  /** Distância entre trigger e painel em px. Default 4. */
  gap?: number
  /** Margem mínima em relação à viewport em px. Default 8. */
  viewportPadding?: number
  /** Define minWidth do painel igual à largura do trigger (selects). */
  matchTriggerWidth?: boolean
  /** Troca de lado quando o preferido não cabe. Default true. */
  flip?: boolean
  /** Expõe --v-overlay-available-height com o espaço útil da viewport. Default true. */
  maxHeightToViewport?: boolean
  /** Altura usada quando o painel ainda não tem tamanho medível (0). Default 0. */
  estimatedPanelHeight?: number
}

/**
 * Cada opção aceita valor simples, ref ou getter. Valores reativos disparam recálculo da posição.
 * Chamadas com valores simples continuam válidas (ex.: `{ gap: 4 }`).
 */
export type ReactiveOverlayOptions = {
  [K in keyof UseAnchoredOverlayOptions]?: MaybeRefOrGetter<UseAnchoredOverlayOptions[K]>
}

export interface UseAnchoredOverlayReturn {
  placement: Ref<OverlayPlacement>
  style: ComputedRef<CSSProperties>
  update: () => Promise<void>
}

interface OverlayLayout {
  side: OverlaySide
  align: OverlayAlign
  top: number
  left: number
  triggerWidth: number
  availableHeight: number
}

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, max))

function computeLayout(
  trigger: DOMRect,
  panel: DOMRect,
  side: OverlaySide,
  align: OverlayAlign,
  gap: number,
  pad: number,
  flip: boolean,
  vw: number,
  vh: number,
): Omit<OverlayLayout, 'triggerWidth'> {
  const { width: w, height: h } = panel

  if (side === 'bottom' || side === 'top') {
    // Caminho do dropdown: reutiliza a regra de posicionamento já validada do VDropdownMenu.
    if (side === 'bottom' && flip && align !== 'center') {
      const result = computeDropdownMenuPosition(trigger, panel, align, gap, pad, vh, vw)
      const resolvedSide: OverlaySide = result.placement.startsWith('top') ? 'top' : 'bottom'
      const resolvedAlign: OverlayAlign = result.placement.endsWith('end') ? 'end' : 'start'
      const space =
        resolvedSide === 'bottom' ? vh - trigger.bottom - gap - pad : trigger.top - gap - pad
      return {
        side: resolvedSide,
        align: resolvedAlign,
        top: result.top,
        left: result.left,
        availableHeight: Math.max(0, space),
      }
    }

    const fitsBelow = vh - trigger.bottom - pad >= h + gap
    const fitsAbove = trigger.top - pad >= h + gap
    let resolvedSide = side
    if (flip) {
      if (side === 'bottom' && !fitsBelow && fitsAbove) resolvedSide = 'top'
      if (side === 'top' && !fitsAbove && fitsBelow) resolvedSide = 'bottom'
    }
    const rawTop = resolvedSide === 'bottom' ? trigger.bottom + gap : trigger.top - h - gap
    const rawLeft =
      align === 'end'
        ? trigger.right - w
        : align === 'center'
          ? trigger.left + (trigger.width - w) / 2
          : trigger.left
    const space = resolvedSide === 'bottom' ? vh - trigger.bottom - gap - pad : trigger.top - gap - pad
    return {
      side: resolvedSide,
      align,
      top: clamp(rawTop, pad, Math.max(pad, vh - h - pad)),
      left: clamp(rawLeft, pad, Math.max(pad, vw - w - pad)),
      availableHeight: Math.max(0, space),
    }
  }

  // Laterais: simétrico ao caminho vertical, com alinhamento no eixo Y.
  const fitsLeft = trigger.left - pad >= w + gap
  const fitsRight = vw - trigger.right - pad >= w + gap
  let resolvedSide = side
  if (flip) {
    if (side === 'left' && !fitsLeft && fitsRight) resolvedSide = 'right'
    if (side === 'right' && !fitsRight && fitsLeft) resolvedSide = 'left'
  }
  const rawLeft = resolvedSide === 'left' ? trigger.left - w - gap : trigger.right + gap
  const rawTop =
    align === 'end'
      ? trigger.bottom - h
      : align === 'center'
        ? trigger.top + (trigger.height - h) / 2
        : trigger.top
  return {
    side: resolvedSide,
    align,
    top: clamp(rawTop, pad, Math.max(pad, vh - h - pad)),
    left: clamp(rawLeft, pad, Math.max(pad, vw - w - pad)),
    availableHeight: Math.max(0, vh - pad * 2),
  }
}

function transformOriginFor(side: OverlaySide, align: OverlayAlign): string {
  const along = align === 'start' ? 'start' : align === 'end' ? 'end' : 'center'
  if (side === 'bottom' || side === 'top') {
    const y = side === 'bottom' ? 'top' : 'bottom'
    const x = along === 'start' ? 'left' : along === 'end' ? 'right' : 'center'
    return `${x} ${y}`
  }
  const x = side === 'left' ? 'right' : 'left'
  const y = along === 'start' ? 'top' : along === 'end' ? 'bottom' : 'center'
  return `${x} ${y}`
}

/**
 * Posiciona um painel `position: fixed` ancorado a um trigger.
 * Faz flip de lado quando não cabe, reavalia em scroll (captura, inclui containers),
 * resize e ResizeObserver do trigger/painel, e só mantém listeners enquanto `open` for true.
 * Não fecha nada: click-fora e Esc continuam responsabilidade do componente.
 */
export function useAnchoredOverlay(
  triggerRef: Ref<HTMLElement | null>,
  panelRef: Ref<HTMLElement | null>,
  open: Ref<boolean>,
  options: ReactiveOverlayOptions = {},
): UseAnchoredOverlayReturn {
  // Resolve cada opção na leitura: valores reativos entram no computed e disparam o watch abaixo.
  const resolved = computed(() => {
    const opts = options as Record<keyof UseAnchoredOverlayOptions, unknown>
    return {
      side: (toValue(opts.side as MaybeRefOrGetter<OverlaySide | undefined>) ?? 'bottom') as OverlaySide,
      align: (toValue(opts.align as MaybeRefOrGetter<OverlayAlign | undefined>) ?? 'start') as OverlayAlign,
      gap: toValue(opts.gap as MaybeRefOrGetter<number | undefined>) ?? 4,
      pad: toValue(opts.viewportPadding as MaybeRefOrGetter<number | undefined>) ?? 8,
      flip: toValue(opts.flip as MaybeRefOrGetter<boolean | undefined>) ?? true,
      matchTriggerWidth:
        toValue(opts.matchTriggerWidth as MaybeRefOrGetter<boolean | undefined>) ?? false,
      maxHeightToViewport:
        toValue(opts.maxHeightToViewport as MaybeRefOrGetter<boolean | undefined>) ?? true,
      estimatedPanelHeight:
        toValue(opts.estimatedPanelHeight as MaybeRefOrGetter<number | undefined>) ?? 0,
    }
  })

  const initial = resolved.value
  const layout = ref<OverlayLayout>({
    side: initial.side,
    align: initial.align,
    top: 0,
    left: 0,
    triggerWidth: 0,
    availableHeight: 0,
  })
  const placement = computed<OverlayPlacement>(() => `${layout.value.side}-${layout.value.align}`)

  const style = computed<CSSProperties>(() => {
    const current = layout.value
    const o = resolved.value
    const result: CSSProperties = {
      position: 'fixed',
      top: `${current.top}px`,
      left: `${current.left}px`,
      zIndex: 'var(--v-overlay-z-index)',
      transformOrigin: transformOriginFor(current.side, current.align),
    }
    if (o.matchTriggerWidth) result.minWidth = `${current.triggerWidth}px`
    if (o.maxHeightToViewport) result['--v-overlay-available-height'] = `${current.availableHeight}px`
    return result
  })

  const compute = () => {
    const trigger = triggerRef.value
    if (!trigger) return
    const o = resolved.value
    const triggerRect = trigger.getBoundingClientRect()
    const measured = panelRef.value?.getBoundingClientRect()
    const panelWidth = measured?.width ?? 0
    const panelHeight =
      measured && measured.height > 0 ? measured.height : o.estimatedPanelHeight
    const panelRect = new DOMRect(0, 0, panelWidth, panelHeight)
    const vw = window.innerWidth
    const vh = window.innerHeight

    layout.value = {
      ...computeLayout(triggerRect, panelRect, o.side, o.align, o.gap, o.pad, o.flip, vw, vh),
      triggerWidth: triggerRect.width,
    }
  }

  const update = async () => {
    await nextTick()
    compute()
  }

  // Coalesce de eventos de scroll/resize em um frame.
  let frame: ReturnType<typeof requestAnimationFrame> | null = null
  const schedule = () => {
    if (frame !== null) return
    if (typeof requestAnimationFrame === 'function') {
      frame = requestAnimationFrame(() => {
        frame = null
        compute()
      })
    } else {
      frame = setTimeout(() => {
        frame = null
        compute()
      }, 16) as unknown as ReturnType<typeof requestAnimationFrame>
    }
  }
  const cancelScheduled = () => {
    if (frame === null) return
    if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(frame as number)
    else clearTimeout(frame as unknown as ReturnType<typeof setTimeout>)
    frame = null
  }

  let observer: ResizeObserver | null = null
  const observeTargets = () => {
    if (!observer) return
    if (triggerRef.value) observer.observe(triggerRef.value)
    if (panelRef.value) observer.observe(panelRef.value)
  }

  const onScrollOrResize = () => schedule()

  const start = () => {
    if (!isClient) return
    window.addEventListener('scroll', onScrollOrResize, { capture: true, passive: true })
    window.addEventListener('resize', onScrollOrResize, { passive: true })
    if (typeof ResizeObserver !== 'undefined' && !observer) {
      observer = new ResizeObserver(() => schedule())
    }
    void update().then(observeTargets)
  }

  const stop = () => {
    if (!isClient) return
    window.removeEventListener('scroll', onScrollOrResize, { capture: true })
    window.removeEventListener('resize', onScrollOrResize)
    cancelScheduled()
    if (observer) {
      observer.disconnect()
      observer = null
    }
  }

  watch(
    open,
    (isOpen) => {
      if (isOpen) start()
      else stop()
    },
    { immediate: true },
  )

  // Opções reativas (side, gap, etc.) mudaram: recalcula a posição se o painel estiver aberto.
  watch(resolved, () => {
    if (open.value) void update()
  })

  if (getCurrentScope()) onScopeDispose(stop)

  return { placement, style, update }
}
