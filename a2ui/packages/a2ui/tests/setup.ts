// APIs de navegador que o jsdom não traz e que componentes da lib usam ao montar (no ambiente node do SSR, nada).
if (typeof window !== 'undefined') {
  const g = globalThis as any
  g.matchMedia ??= (q: string) => ({ matches: false, media: q, onchange: null, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent: () => false })
  window.matchMedia = g.matchMedia
  class RO {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  g.ResizeObserver ??= RO
  g.IntersectionObserver ??= class extends RO {
    takeRecords() {
      return []
    }
  }
  g.requestAnimationFrame ??= (cb: FrameRequestCallback) => setTimeout(() => cb(performance.now()), 0) as unknown as number
  g.cancelAnimationFrame ??= (id: number) => clearTimeout(id)
  if (!(Element.prototype as any).scrollIntoView) (Element.prototype as any).scrollIntoView = () => {}
  if (!(HTMLElement.prototype as any).showPopover) (HTMLElement.prototype as any).showPopover = () => {}

}

// nenhum teste pode terminar com erro de render do Vue engolido
import { afterEach, expect } from 'vitest'
import { VUE_ERRORS } from './helpers'
afterEach(() => {
  const errs = VUE_ERRORS.splice(0)
  expect(errs.map((e) => String((e as Error)?.stack ?? e).split('\n').slice(0, 3).join(' | '))).toEqual([])
})
