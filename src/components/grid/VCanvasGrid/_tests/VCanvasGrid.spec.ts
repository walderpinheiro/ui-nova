/**
 * @vitest-environment jsdom
 */
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import VCanvasGrid from '../VCanvasGrid.vue'
import { clampZoom, mountVCanvasGrid, nextZoomStep, zoomAround } from '../mountVCanvasGrid'
import type { VCanvasGridObject } from '../VCanvasGrid.types'

const objects: VCanvasGridObject[] = [
  { id: 'a', label: 'A', x: 32, y: 32, w: 96, h: 64 },
  { id: 'b', label: 'B', x: 160, y: 64, w: 80, h: 80 },
  { id: 'c', label: 'C', x: 300, y: 64, w: 80, h: 80, disabled: true },
]

const viewport = (w: ReturnType<typeof mount>) => w.get('[role="application"]')

describe('VCanvasGrid helpers', () => {
  it('clamps and steps the zoom', () => {
    expect(clampZoom(10)).toBe(4)
    expect(clampZoom(0.1)).toBe(0.25)
    expect(nextZoomStep(1, 1)).toBe(1.25)
    expect(nextZoomStep(1, -1)).toBe(0.75)
    expect(nextZoomStep(4, 1)).toBe(4)
  })

  it('zooms around a screen point keeping the world point fixed', () => {
    const p = zoomAround({ x: 0, y: 0 }, 1, 2, 100, 50)
    expect(p).toEqual({ x: -100, y: -50 })
    expect(mountVCanvasGrid({ size: 'wide' }).gridSize).toBe(32)
    expect(mountVCanvasGrid({ variant: 'presentation' }).visualGrid).toBe(64)
  })
})

describe('VCanvasGrid', () => {
  it('renders the canvas application with controls and minimap', () => {
    const w = mount(VCanvasGrid, { props: { objects, ariaLabel: 'Quadro' } })
    expect(w.get('[data-test-id="v-canvasgrid"]').attributes('data-size')).toBe('16')
    const vp = viewport(w)
    expect(vp.attributes('aria-label')).toBe('Quadro')
    expect(vp.attributes('tabindex')).toBe('0')
    expect(vp.attributes('aria-describedby')).toBeTruthy()
    expect(w.get('[data-test-id="v-canvasgrid-zoom-label"]').text()).toBe('100%')
    expect(w.findAll('.v-canvas-grid__minimap-item')).toHaveLength(3)
  })

  it('zoom buttons step and emit update:zoom; label resets to 100%', async () => {
    const w = mount(VCanvasGrid, { props: { objects } })
    await w.get('[data-test-id="v-canvasgrid-zoom-in"]').trigger('click')
    expect(w.emitted('update:zoom')![0]).toEqual([1.25])
    expect(w.get('[data-test-id="v-canvasgrid-zoom-label"]').text()).toBe('125%')
    await w.get('[data-test-id="v-canvasgrid-zoom-label"]').trigger('click')
    expect(w.emitted('update:zoom')![1]).toEqual([1])
    await w.get('[data-test-id="v-canvasgrid-zoom-out"]').trigger('click')
    expect(w.emitted('update:zoom')![2]).toEqual([0.75])
  })

  it('keyboard: Ctrl+= / Ctrl+- zoom and arrows pan the view', async () => {
    const w = mount(VCanvasGrid, { props: { objects } })
    const vp = viewport(w)
    await vp.trigger('keydown', { key: '=', ctrlKey: true })
    expect(w.emitted('update:zoom')![0]).toEqual([1.25])
    await vp.trigger('keydown', { key: '-', ctrlKey: true })
    expect(w.emitted('update:zoom')![1]).toEqual([1])
    await vp.trigger('keydown', { key: 'ArrowRight' })
    const pans = w.emitted('update:pan')!
    expect(pans[pans.length - 1]).toEqual([{ x: -40, y: 0 }])
  })

  it('Ctrl + wheel zooms, plain wheel does not', async () => {
    const w = mount(VCanvasGrid, { props: { objects } })
    const fire = (init: WheelEventInit) => viewport(w).element.dispatchEvent(new WheelEvent('wheel', { bubbles: true, cancelable: true, ...init }))
    fire({ deltaY: 100 })
    expect(w.emitted('update:zoom')).toBeUndefined()
    fire({ deltaY: -100, ctrlKey: true })
    expect((w.emitted('update:zoom')![0]![0] as number) > 1).toBe(true)
  })

  it('pan mode toggles with aria-pressed and dragging the background pans', async () => {
    const w = mount(VCanvasGrid, { props: { objects } })
    const pan = w.get('[data-test-id="v-canvasgrid-pan"]')
    expect(pan.attributes('aria-pressed')).toBe('false')
    await pan.trigger('click')
    expect(w.get('[data-test-id="v-canvasgrid-pan"]').attributes('aria-pressed')).toBe('true')
    const vp = viewport(w)
    await vp.trigger('pointerdown', { button: 0, clientX: 10, clientY: 10, pointerId: 1 })
    await vp.trigger('pointermove', { clientX: 60, clientY: 30, pointerId: 1 })
    await vp.trigger('pointerup', { pointerId: 1 })
    const pans = w.emitted('update:pan')!
    expect(pans[pans.length - 1]).toEqual([{ x: 50, y: 20 }])
  })

  it('selecting shows the selection box and the floating toolbar', async () => {
    const w = mount(VCanvasGrid, { props: { objects } })
    await w.get('[data-test-id="v-canvasgrid-object-a"]').trigger('keydown', { key: 'Enter' })
    expect(w.emitted('update:selected')).toEqual([['a']])
    await w.setProps({ selected: 'a' })
    expect(w.find('[data-test-id="v-canvasgrid-selection"]').exists()).toBe(true)
    expect(w.findAll('.v-canvas-grid__handle')).toHaveLength(8)
    expect(w.get('[data-test-id="v-canvasgrid-toolbar"]').attributes('role')).toBe('toolbar')
  })

  it('toolbar duplicates, deletes and comments', async () => {
    const w = mount(VCanvasGrid, { props: { objects, selected: 'a' } })
    await w.get('[data-test-id="v-canvasgrid-toolbar-duplicate"]').trigger('click')
    const dup = w.emitted('update:objects')![0]![0] as VCanvasGridObject[]
    expect(dup).toHaveLength(4)
    expect(dup[3]).toMatchObject({ id: 'a-2', x: 48, y: 48 })
    await w.get('[data-test-id="v-canvasgrid-toolbar-delete"]').trigger('click')
    expect((w.emitted('update:objects')![1]![0] as VCanvasGridObject[]).map((o) => o.id)).toEqual(['b', 'c'])
    await w.get('[data-test-id="v-canvasgrid-toolbar-comment"]').trigger('click')
    expect(w.emitted('comment')).toEqual([[{ id: 'a' }]])
  })

  it('dragging an object accounts for the zoom and snaps to the grid', async () => {
    const w = mount(VCanvasGrid, { props: { objects, zoom: 2, snap: true } })
    const a = w.get('[data-test-id="v-canvasgrid-object-a"]')
    await a.trigger('pointerdown', { button: 0, clientX: 0, clientY: 0, pointerId: 1 })
    await a.trigger('pointermove', { clientX: 34, clientY: 0, pointerId: 1 })
    await a.trigger('pointerup', { pointerId: 1 })
    const changed = w.emitted('change')![0]![0] as { object: VCanvasGridObject; kind: string }
    expect(changed.kind).toBe('move')
    expect(changed.object.x).toBe(48)
  })

  it('Delete removes the selected object; disabled canvas ignores input', async () => {
    const w = mount(VCanvasGrid, { props: { objects, selected: 'b' } })
    await w.get('[data-test-id="v-canvasgrid-object-b"]').trigger('keydown', { key: 'Delete' })
    expect((w.emitted('update:objects')![0]![0] as VCanvasGridObject[]).map((o) => o.id)).toEqual(['a', 'c'])
    const d = mount(VCanvasGrid, { props: { objects, disabled: true } })
    expect(viewport(d).attributes('tabindex')).toBe('-1')
    await viewport(d).trigger('keydown', { key: 'ArrowLeft' })
    expect(d.emitted('update:pan')).toBeUndefined()
  })
})
