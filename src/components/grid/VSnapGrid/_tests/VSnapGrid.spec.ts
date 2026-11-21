/**
 * @vitest-environment jsdom
 */
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import VSnapGrid from '../VSnapGrid.vue'
import { mountVSnapGrid, rulerTicks } from '../mountVSnapGrid'
import { boundsOf, snapMove, snapResize, snapValue } from '../../shared/snapUtils'
import type { VSnapGridObject } from '../VSnapGrid.types'

const objects: VSnapGridObject[] = [
  { id: 'a', label: 'A', x: 24, y: 24, w: 48, h: 48 },
  { id: 'b', label: 'B', x: 120, y: 24, w: 48, h: 48 },
  { id: 'c', label: 'C', x: 200, y: 100, w: 48, h: 48, disabled: true },
]

describe('snapUtils', () => {
  it('snaps values to the grid', () => {
    expect(snapValue(37, 24)).toBe(48)
    expect(snapValue(35, 24)).toBe(24)
  })

  it('object guides win over the grid within the threshold', () => {
    const r = snapMove({ x: 118, y: 50, w: 48, h: 48 }, [{ x: 120, y: 200, w: 48, h: 48 }], { gridSize: 24, snapToGrid: true, snapToObjects: true, threshold: 6 })
    expect(r.x).toBe(120)
    expect(r.guides.v).toContain(120)
    expect(r.y).toBe(48)
  })

  it('without snapping keeps raw (rounded) positions', () => {
    const r = snapMove({ x: 13.4, y: 7.6, w: 10, h: 10 }, [], { gridSize: 24, snapToGrid: false, snapToObjects: false, threshold: 6 })
    expect([r.x, r.y]).toEqual([13, 8])
  })

  it('resizes from a handle snapping moved edges and keeping a minimum size', () => {
    expect(snapResize({ x: 0, y: 0, w: 48, h: 48 }, [1, 1], { x: 30, y: 10 }, { gridSize: 24, snapToGrid: true })).toEqual({ x: 0, y: 0, w: 72, h: 48 })
    expect(snapResize({ x: 0, y: 0, w: 48, h: 48 }, [-1, 0], { x: 100, y: 0 }, { gridSize: 24, snapToGrid: true }).w).toBe(8)
    expect(boundsOf(objects)).toEqual({ x: 24, y: 24, w: 224, h: 124 })
  })
})

describe('VSnapGrid', () => {
  it('renders with defaults (medium 24px, visible) and a labelled canvas region', () => {
    const w = mount(VSnapGrid, { props: { objects } })
    const root = w.get('[data-test-id="v-snap-grid"]')
    expect(root.attributes('data-size')).toBe('24')
    expect(root.attributes('data-style')).toBe('visible')
    expect(w.get('[data-test-id="v-snap-grid-canvas"]').attributes('role')).toBe('region')
    expect(mountVSnapGrid({ size: 'coarse' }).gridSize).toBe(48)
    expect(mountVSnapGrid({ size: 'fine', gridSize: 10 }).gridSize).toBe(10)
  })

  it('objects are positioned, labelled with their coordinates and focusable', () => {
    const w = mount(VSnapGrid, { props: { objects } })
    const a = w.get('[data-test-id="v-snap-grid-object-a"]')
    expect(a.attributes('style')).toContain('translate(24px, 24px)')
    expect(a.attributes('aria-label')).toBe('A, x 24, y 24')
    expect(a.attributes('tabindex')).toBe('0')
    expect(w.get('[data-test-id="v-snap-grid-object-c"]').attributes('tabindex')).toBe('-1')
  })

  it('rulers render with the rulers variant', () => {
    const w = mount(VSnapGrid, { props: { objects, variant: 'rulers' } })
    expect(w.find('[data-test-id="v-snap-grid-ruler-h"]').exists()).toBe(true)
    expect(w.find('[data-test-id="v-snap-grid-ruler-v"]').exists()).toBe(true)
    expect(rulerTicks(200, 24)).toEqual([0, 100, 200])
  })

  it('Enter selects; selected object shows the 8 handles', async () => {
    const w = mount(VSnapGrid, { props: { objects } })
    await w.get('[data-test-id="v-snap-grid-object-a"]').trigger('keydown', { key: 'Enter' })
    expect(w.emitted('update:selected')).toEqual([['a']])
    await w.setProps({ selected: 'a' })
    expect(w.findAll('[data-test-id^="v-snap-grid-handle-"]')).toHaveLength(8)
    expect(w.get('[data-test-id="v-snap-grid-object-a"]').attributes('aria-pressed')).toBe('true')
  })

  it('arrow keys nudge by 1px and Shift+arrow by one grid step', async () => {
    const w = mount(VSnapGrid, { props: { objects } })
    const a = w.get('[data-test-id="v-snap-grid-object-a"]')
    await a.trigger('keydown', { key: 'ArrowRight' })
    await a.trigger('keydown', { key: 'ArrowDown', shiftKey: true })
    expect(w.emitted('move')).toEqual([[{ id: 'a', x: 25, y: 24 }], [{ id: 'a', x: 24, y: 48 }]])
    expect((w.emitted('update:objects')![0]![0] as VSnapGridObject[])[0]).toMatchObject({ x: 25 })
    expect(w.get('[data-test-id="v-snap-grid-live"]').text()).toContain('x 24, y 48')
  })

  it('pointer drag snaps to the grid and commits on release', async () => {
    const w = mount(VSnapGrid, { props: { objects, snapToObjects: false } })
    const a = w.get('[data-test-id="v-snap-grid-object-a"]')
    await a.trigger('pointerdown', { button: 0, clientX: 0, clientY: 0, pointerId: 1 })
    await a.trigger('pointermove', { clientX: 30, clientY: 3, pointerId: 1 })
    expect(w.find('[data-test-id="v-snap-grid-snap-tooltip"]').text()).toBe('x: 48 y: 24')
    await a.trigger('pointerup', { pointerId: 1 })
    expect(w.emitted('move')).toEqual([[{ id: 'a', x: 48, y: 24 }]])
    expect(w.emitted('update:selected')).toEqual([['a']])
  })

  it('disabled objects and a disabled canvas ignore interaction', async () => {
    const w = mount(VSnapGrid, { props: { objects } })
    await w.get('[data-test-id="v-snap-grid-object-c"]').trigger('keydown', { key: 'ArrowRight' })
    expect(w.emitted('move')).toBeUndefined()
    const d = mount(VSnapGrid, { props: { objects, disabled: true } })
    await d.get('[data-test-id="v-snap-grid-object-a"]').trigger('pointerdown', { button: 0 })
    expect(d.emitted('update:selected')).toBeUndefined()
  })
})
