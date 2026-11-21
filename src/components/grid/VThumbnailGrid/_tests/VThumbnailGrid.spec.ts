/**
 * @vitest-environment jsdom
 */
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import VThumbnailGrid from '../VThumbnailGrid.vue'
import { nextThumbnailIndex, resolveFileVisual, resolveThumbnailSelection } from '../mountVThumbnailGrid'
import type { VThumbnailItem } from '../VThumbnailGrid.types'

const items: VThumbnailItem[] = [
  { id: 'a', label: 'a.jpg', meta: '1 MB', src: 'data:image/gif;base64,R0lGODlhAQABAAAAACw=', alt: 'A' },
  { id: 'b', label: 'b.pdf', meta: '2 MB' },
  { id: 'c', label: 'c.mp4', src: 'data:image/gif;base64,R0lGODlhAQABAAAAACw=', kind: 'video' },
  { id: 'd', label: 'd.jpg', disabled: true },
]

describe('VThumbnailGrid', () => {
  it('renders a labelled list of listitems with defaults', () => {
    const w = mount(VThumbnailGrid, { props: { items, ariaLabel: 'Mídia' } })
    const root = w.get('[data-test-id="v-thumbnail-grid"]')
    expect(root.attributes('data-size')).toBe('md')
    expect(root.attributes('style')).toContain('--v-thumbnail-size: 96px')
    const list = w.get('[role="list"]')
    expect(list.attributes('aria-label')).toBe('Mídia')
    expect(list.findAll(':scope > [role="listitem"]')).toHaveLength(4)
    expect(w.findAll('[data-test-id="v-thumbnail-label"]')[0]!.text()).toBe('a.jpg')
  })

  it('renders image with lazy loading, video play badge and file icon', () => {
    const w = mount(VThumbnailGrid, { props: { items } })
    const img = w.get('img')
    expect(img.attributes('loading')).toBe('lazy')
    expect(img.attributes('alt')).toBe('A')
    expect(w.get('[data-test-id="v-thumbnail-c"]').find('.v-thumbnail__play').exists()).toBe(true)
    expect(w.get('[data-test-id="v-thumbnail-b"]').find('.v-thumbnail__ext').text()).toBe('PDF')
    expect(resolveFileVisual({ id: 'x', label: 'x.xlsx' }).tone).toBe('success')
  })

  it('roving tabindex: only one tile is tabbable, disabled is skipped', () => {
    const w = mount(VThumbnailGrid, { props: { items } })
    const btns = w.findAll('[data-test-id="v-thumbnail"]')
    expect(btns.map((b) => b.attributes('tabindex'))).toEqual(['0', '-1', '-1', '-1'])
    expect(btns[3]!.attributes('disabled')).toBeDefined()
    expect(nextThumbnailIndex(0, 'ArrowRight', 4, 2)).toBe(1)
    expect(nextThumbnailIndex(0, 'ArrowDown', 4, 2)).toBe(2)
    expect(nextThumbnailIndex(2, 'ArrowRight', 4, 2, (i) => i === 3)).toBe(2)
    expect(nextThumbnailIndex(2, 'End', 4, 2, (i) => i === 3)).toBe(2)
    expect(nextThumbnailIndex(2, 'Home', 4, 2)).toBe(0)
  })

  it('arrow keys move focus between tiles', async () => {
    const w = mount(VThumbnailGrid, { props: { items }, attachTo: document.body })
    const btns = w.findAll('[data-test-id="v-thumbnail"]')
    await btns[0]!.trigger('keydown', { key: 'ArrowRight' })
    expect(document.activeElement).toBe(btns[1]!.element)
    expect(btns[1]!.attributes('tabindex')).toBe('0')
    w.unmount()
  })

  it('without selection, activation emits open', async () => {
    const w = mount(VThumbnailGrid, { props: { items } })
    await w.findAll('[data-test-id="v-thumbnail"]')[1]!.trigger('click')
    expect(w.emitted('open')![0]![0]).toMatchObject({ id: 'b' })
    expect(w.findAll('[data-test-id="v-thumbnail"]')[0]!.attributes('aria-pressed')).toBeUndefined()
  })

  it('multiple selection toggles ids with aria-pressed and announces', async () => {
    const w = mount(VThumbnailGrid, { props: { items, selection: 'multiple', modelValue: ['a'] } })
    const btns = w.findAll('[data-test-id="v-thumbnail"]')
    expect(btns[0]!.attributes('aria-pressed')).toBe('true')
    expect(w.get('[data-test-id="v-thumbnail-a"]').find('[data-test-id="v-thumbnail-selection"]').exists()).toBe(true)
    await btns[1]!.trigger('click')
    await btns[0]!.trigger('click')
    expect(w.emitted('update:modelValue')).toEqual([[['a', 'b']], [[]]])
    expect(w.get('[data-test-id="v-thumbnail-grid-live"]').text()).toContain('desmarcado')
  })

  it('single selection replaces the selection; selectable variant defaults to multiple', async () => {
    const w = mount(VThumbnailGrid, { props: { items, selection: 'single', modelValue: ['a'] } })
    await w.findAll('[data-test-id="v-thumbnail"]')[1]!.trigger('click')
    expect(w.emitted('update:modelValue')).toEqual([[['b']]])
    expect(resolveThumbnailSelection({ variant: 'selectable' })).toBe('multiple')
  })

  it('overlay actions are labelled siblings of the tile button and emit action', async () => {
    const w = mount(VThumbnailGrid, { props: { items, actions: true } })
    const tile = w.get('[data-test-id="v-thumbnail-a"]')
    expect(tile.find('[data-test-id="v-thumbnail"] [data-test-id="v-thumbnail-overlay"]').exists()).toBe(false)
    const view = tile.get('[data-test-id="v-thumbnail-action-view"]')
    expect(view.attributes('aria-label')).toBe('Visualizar a.jpg')
    await view.trigger('click')
    expect(w.emitted('action')![0]![0]).toMatchObject({ action: 'view', item: { id: 'a' } })
    expect(w.get('[data-test-id="v-thumbnail-d"]').find('[data-test-id="v-thumbnail-overlay"]').exists()).toBe(false)
  })

  it('loading tiles are busy and disabled; empty state shows the label', () => {
    const w = mount(VThumbnailGrid, { props: { items: [{ id: 'l', label: 'l.jpg', loading: true }] } })
    expect(w.get('[data-test-id="v-thumbnail-l"]').attributes('aria-busy')).toBe('true')
    expect(w.get('[data-test-id="v-thumbnail"]').attributes('disabled')).toBeDefined()
    const e = mount(VThumbnailGrid, { props: { items: [], emptyLabel: 'Vazio' } })
    expect(e.get('[data-test-id="v-thumbnail-grid-empty"]').text()).toBe('Vazio')
    expect(e.find('[role="list"]').exists()).toBe(false)
  })
})
