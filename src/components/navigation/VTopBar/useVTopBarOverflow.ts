import { nextTick, onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue'
import { vPrefersReducedMotion } from '../../../motion/tokens'

function readOverflow(el: HTMLElement) {
  return {
    start: el.scrollLeft > 1,
    end: el.scrollLeft + el.clientWidth < el.scrollWidth - 1,
  }
}

/**
 * Overflow da nav e do conteúdo da top bar, e revelação da pílula ativa.
 * Na montagem a pílula já aparece no lugar; ao trocar de item o scroll desliza
 * até ela (sem suavizar em reduced-motion ou onde scrollBy não existe).
 */
export function useVTopBarOverflow(activeItem: Ref<string | undefined>) {
  const navRef = ref<HTMLElement | null>(null)
  const contentRef = ref<HTMLElement | null>(null)
  const overflowStart = ref(false)
  const overflowEnd = ref(false)
  const contentOverflowStart = ref(false)
  const contentOverflowEnd = ref(false)
  let resizeObserver: ResizeObserver | null = null

  function updateOverflow() {
    const nav = navRef.value
    if (nav) {
      const edge = readOverflow(nav)
      overflowStart.value = edge.start
      overflowEnd.value = edge.end
    }
    const content = contentRef.value
    if (content) {
      const edge = readOverflow(content)
      contentOverflowStart.value = edge.start
      contentOverflowEnd.value = edge.end
    }
  }

  function revealActive(smooth = false) {
    const el = navRef.value
    const active = el?.querySelector<HTMLElement>('[aria-current="page"]')
    if (!el || !active) return
    const box = el.getBoundingClientRect()
    const pill = active.getBoundingClientRect()
    const pad = 24
    let delta = 0
    if (pill.left < box.left + pad) delta = pill.left - box.left - pad
    else if (pill.right > box.right - pad) delta = pill.right - box.right + pad
    if (delta !== 0) {
      if (smooth && !vPrefersReducedMotion() && typeof el.scrollBy === 'function') {
        el.scrollBy({ left: delta, behavior: 'smooth' })
      } else {
        el.scrollLeft += delta
      }
    }
    updateOverflow()
  }

  onMounted(() => {
    revealActive()
    updateOverflow()
    if (typeof ResizeObserver !== 'undefined' && (navRef.value || contentRef.value)) {
      let first = true
      resizeObserver = new ResizeObserver(() => {
        if (first) {
          first = false
          revealActive()
        }
        updateOverflow()
      })
      if (navRef.value) resizeObserver.observe(navRef.value)
      if (contentRef.value) resizeObserver.observe(contentRef.value)
    }
  })

  onBeforeUnmount(() => resizeObserver?.disconnect())

  watch(activeItem, () => nextTick(() => revealActive(true)))

  return {
    navRef,
    contentRef,
    overflowStart,
    overflowEnd,
    contentOverflowStart,
    contentOverflowEnd,
    updateOverflow,
  }
}
