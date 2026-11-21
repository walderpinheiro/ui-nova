/**
 * @vitest-environment jsdom
 */
import { describe, expect, it } from 'vitest'
import { effectScope, nextTick, ref } from 'vue'
import { useOverlayPosition } from '../useOverlayPosition'

function makeEl(top: number, left: number, width: number, height: number): HTMLElement {
  const el = document.createElement('div')
  el.getBoundingClientRect = () =>
    ({
      top,
      left,
      width,
      height,
      bottom: top + height,
      right: left + width,
      x: left,
      y: top,
      toJSON: () => ({}),
    }) as DOMRect
  return el
}

describe('useOverlayPosition', () => {
  it('fills positionStyle while open and keeps the legacy return shape', async () => {
    const scope = effectScope()
    const trigger = ref<HTMLElement | null>(makeEl(100, 200, 120, 40))
    const panel = ref<HTMLElement | null>(makeEl(0, 0, 200, 120))
    const open = ref(false)

    const api = scope.run(() => useOverlayPosition(trigger, panel, open))!
    expect(Object.keys(api).sort()).toEqual(
      ['bindListeners', 'placement', 'positionStyle', 'unbindListeners', 'updatePosition'].sort(),
    )

    open.value = true
    await nextTick()
    await api.updatePosition()

    expect(Object.keys(api.positionStyle.value).length).toBeGreaterThan(0)
    expect(api.positionStyle.value.position).toBe('fixed')
    expect(api.placement.value).toBe('bottom-start')
    scope.stop()
  })
})
