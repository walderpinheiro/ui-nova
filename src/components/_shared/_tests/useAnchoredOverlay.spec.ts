/**
 * @vitest-environment jsdom
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, ref, type EffectScope } from 'vue'
import { useAnchoredOverlay } from '../useAnchoredOverlay'

function rectOf(top: number, left: number, width: number, height: number): DOMRect {
  return {
    top,
    left,
    width,
    height,
    bottom: top + height,
    right: left + width,
    x: left,
    y: top,
    toJSON: () => ({}),
  } as DOMRect
}

function makeEl(rect: DOMRect): HTMLElement {
  const el = document.createElement('div')
  el.getBoundingClientRect = () => rect
  return el
}

const waitFrames = () => new Promise((resolve) => setTimeout(resolve, 50))

describe('useAnchoredOverlay', () => {
  let scope: EffectScope
  let originalH: number
  let originalW: number

  beforeEach(() => {
    originalH = window.innerHeight
    originalW = window.innerWidth
    window.innerHeight = 768
    window.innerWidth = 1024
    scope = effectScope()
  })

  afterEach(() => {
    scope.stop()
    window.innerHeight = originalH
    window.innerWidth = originalW
    vi.restoreAllMocks()
  })

  it('flips to top when the trigger is near the bottom edge', async () => {
    const trigger = ref<HTMLElement | null>(makeEl(rectOf(740, 40, 120, 40)))
    const panel = ref<HTMLElement | null>(makeEl(rectOf(0, 0, 200, 200)))
    const open = ref(false)
    const api = scope.run(() => useAnchoredOverlay(trigger, panel, open))!

    open.value = true
    await nextTick()
    await api.update()

    expect(api.placement.value.startsWith('top')).toBe(true)
  })

  it('opens below and aligns to start with space available', async () => {
    const trigger = ref<HTMLElement | null>(makeEl(rectOf(100, 200, 120, 40)))
    const panel = ref<HTMLElement | null>(makeEl(rectOf(0, 0, 200, 120)))
    const open = ref(false)
    const api = scope.run(() => useAnchoredOverlay(trigger, panel, open, { gap: 4 }))!

    open.value = true
    await nextTick()
    await api.update()

    expect(api.placement.value).toBe('bottom-start')
    expect(parseFloat(api.style.value.top as string)).toBe(140 + 4)
    expect(parseFloat(api.style.value.left as string)).toBe(200)
  })

  it('recomputes on window scroll (capture) with a new trigger rect', async () => {
    let triggerRect = rectOf(100, 200, 120, 40)
    const trigger = ref<HTMLElement | null>(makeEl(triggerRect))
    const panel = ref<HTMLElement | null>(makeEl(rectOf(0, 0, 200, 120)))
    const open = ref(false)
    const api = scope.run(() => useAnchoredOverlay(trigger, panel, open, { gap: 4 }))!

    open.value = true
    await nextTick()
    await api.update()
    const before = parseFloat(api.style.value.top as string)

    triggerRect = rectOf(300, 200, 120, 40)
    trigger.value!.getBoundingClientRect = () => triggerRect
    window.dispatchEvent(new Event('scroll'))
    await waitFrames()

    expect(parseFloat(api.style.value.top as string)).not.toBe(before)
    expect(parseFloat(api.style.value.top as string)).toBe(340 + 4)
  })

  it('removes scroll/resize listeners after open becomes false', async () => {
    const trigger = ref<HTMLElement | null>(makeEl(rectOf(100, 200, 120, 40)))
    const panel = ref<HTMLElement | null>(makeEl(rectOf(0, 0, 200, 120)))
    const open = ref(false)
    scope.run(() => useAnchoredOverlay(trigger, panel, open))

    open.value = true
    await nextTick()

    const removeSpy = vi.spyOn(window, 'removeEventListener')
    open.value = false
    await nextTick()

    const removed = removeSpy.mock.calls.map((call) => call[0])
    expect(removed).toContain('scroll')
    expect(removed).toContain('resize')
  })

  it('matchTriggerWidth sets minWidth to the trigger width', async () => {
    const trigger = ref<HTMLElement | null>(makeEl(rectOf(100, 200, 120, 40)))
    const panel = ref<HTMLElement | null>(makeEl(rectOf(0, 0, 80, 120)))
    const open = ref(false)
    const api = scope.run(() => useAnchoredOverlay(trigger, panel, open, { matchTriggerWidth: true }))!

    open.value = true
    await nextTick()
    await api.update()

    expect(api.style.value.minWidth).toBe('120px')
  })

  it('accepts a getter for gap and recomputes when it changes while open', async () => {
    const trigger = ref<HTMLElement | null>(makeEl(rectOf(100, 200, 120, 40)))
    const panel = ref<HTMLElement | null>(makeEl(rectOf(0, 0, 200, 120)))
    const open = ref(false)
    const gap = ref(4)
    const api = scope.run(() => useAnchoredOverlay(trigger, panel, open, { gap: () => gap.value }))!

    open.value = true
    await nextTick()
    await waitFrames()
    expect(parseFloat(api.style.value.top as string)).toBe(140 + 4)

    gap.value = 16
    await waitFrames()
    expect(parseFloat(api.style.value.top as string)).toBe(140 + 16)
  })

  it('recomputes placement when a reactive side changes while open', async () => {
    // Trigger no meio da viewport: cabe acima e abaixo, então o lado preferido vale sem flip.
    const trigger = ref<HTMLElement | null>(makeEl(rectOf(400, 200, 120, 40)))
    const panel = ref<HTMLElement | null>(makeEl(rectOf(0, 0, 200, 120)))
    const open = ref(false)
    const side = ref<'bottom' | 'top'>('bottom')
    const api = scope.run(() => useAnchoredOverlay(trigger, panel, open, { side: () => side.value, gap: 4 }))!

    open.value = true
    await nextTick()
    await waitFrames()
    expect(api.placement.value).toBe('bottom-start')
    expect(parseFloat(api.style.value.top as string)).toBe(440 + 4)

    side.value = 'top'
    await waitFrames()
    expect(api.placement.value).toBe('top-start')
    expect(parseFloat(api.style.value.top as string)).toBe(400 - 120 - 4)
  })

  it('does not recompute reactive options while closed', async () => {
    const trigger = ref<HTMLElement | null>(makeEl(rectOf(100, 200, 120, 40)))
    const panel = ref<HTMLElement | null>(makeEl(rectOf(0, 0, 200, 120)))
    const open = ref(false)
    const gap = ref(4)
    const api = scope.run(() => useAnchoredOverlay(trigger, panel, open, { gap: () => gap.value }))!

    gap.value = 20
    await waitFrames()
    expect(api.style.value.top).toBe('0px')
  })
})
