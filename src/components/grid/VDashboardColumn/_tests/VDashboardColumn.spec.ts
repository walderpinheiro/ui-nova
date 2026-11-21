/**
 * @vitest-environment jsdom
 */
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import VDashboardColumn from '../VDashboardColumn.vue'
import { clampColumnWidth, mountVDashboardColumn } from '../mountVDashboardColumn'

const root = (w: ReturnType<typeof mount>) => w.get('[data-test-id="v-dashboard-column"]')

describe('VDashboardColumn', () => {
  it('renders a labelled region with defaults (fixed, medium 300px)', () => {
    const w = mount(VDashboardColumn, { props: { title: 'Visão geral' } })
    const r = root(w)
    expect(r.attributes('role')).toBe('region')
    expect(r.attributes('aria-labelledby')).toBe(w.get('[data-test-id="v-dashboard-column-title"]').attributes('id'))
    expect(r.attributes('data-variant')).toBe('fixed')
    expect(r.attributes('data-size')).toBe('medium')
    expect(r.attributes('style')).toContain('--v-dashboard-column-width: 300px')
  })

  it('maps sizes and clamps widths', () => {
    expect(mountVDashboardColumn({ size: 'narrow' }).width).toBe(240)
    expect(mountVDashboardColumn({ size: 'wide' }).width).toBe(400)
    expect(mountVDashboardColumn({ width: 900 }).width).toBe(560)
    expect(clampColumnWidth(10, 200, 400)).toBe(200)
  })

  it('fluid variant drops the fixed width', () => {
    const w = mount(VDashboardColumn, { props: { variant: 'fluid' } })
    expect(root(w).attributes('style')).toContain('--v-dashboard-column-width: auto')
  })

  it('renders stacked widgets in the default slot', () => {
    const w = mount(VDashboardColumn, { slots: { default: '<div class="w">A</div><div class="w">B</div>' } })
    expect(w.findAll('[data-test-id="v-dashboard-column-stack"] .w')).toHaveLength(2)
  })

  it('collapsible toggles with aria-expanded and emits update:collapsed', async () => {
    const w = mount(VDashboardColumn, { props: { variant: 'collapsible', title: 'Equipe' } })
    const btn = w.get('[data-test-id="v-dashboard-column-collapse"]')
    expect(btn.attributes('aria-expanded')).toBe('true')
    await btn.trigger('click')
    expect(w.emitted('update:collapsed')).toEqual([[true]])
    await w.setProps({ collapsed: true })
    expect(root(w).attributes('data-state')).toBe('collapsed')
    expect(w.get('[data-test-id="v-dashboard-column-collapse"]').attributes('aria-expanded')).toBe('false')
    expect(w.get('[data-test-id="v-dashboard-column-live"]').text()).toBe('Coluna recolhida')
  })

  it('collapsed is ignored outside the collapsible variant', () => {
    const w = mount(VDashboardColumn, { props: { collapsed: true } })
    expect(root(w).attributes('data-state')).toBe('default')
  })

  it('resize handle is a keyboard-operable separator', async () => {
    const w = mount(VDashboardColumn, { props: { resizable: true, width: 300, title: 'Col' } })
    const h = w.get('[data-test-id="v-dashboard-column-resize-handle"]')
    expect(h.attributes('role')).toBe('separator')
    expect(h.attributes('aria-valuenow')).toBe('300')
    await h.trigger('keydown', { key: 'ArrowRight' })
    await h.trigger('keydown', { key: 'ArrowLeft', shiftKey: true })
    await h.trigger('keydown', { key: 'End' })
    expect(w.emitted('update:width')).toEqual([[316], [252], [560]])
  })

  it('drop target shows the drop zone and add button emits add', async () => {
    const w = mount(VDashboardColumn, { props: { dropTarget: true } })
    expect(w.find('[data-test-id="v-dashboard-column-drop-zone"]').exists()).toBe(true)
    await w.get('[data-test-id="v-dashboard-column-add"]').trigger('click')
    expect(w.emitted('add')).toHaveLength(1)
  })

  it('droppable reveals the zone on dragenter and emits drop', async () => {
    const w = mount(VDashboardColumn, { props: { droppable: true, title: 'Equipe' } })
    expect(w.find('[data-test-id="v-dashboard-column-drop-zone"]').exists()).toBe(false)
    await root(w).trigger('dragenter')
    expect(w.find('[data-test-id="v-dashboard-column-drop-zone"]').exists()).toBe(true)
    await root(w).trigger('drop')
    expect(w.emitted('drop')).toHaveLength(1)
    expect(w.find('[data-test-id="v-dashboard-column-drop-zone"]').exists()).toBe(false)
    expect(w.get('[data-test-id="v-dashboard-column-live"]').text()).toContain('Equipe')
  })

  it('menu emits and disabled marks the region', async () => {
    const w = mount(VDashboardColumn, { props: { menu: true, title: 'X' } })
    await w.get('[data-test-id="v-dashboard-column-menu"]').trigger('click')
    expect(w.emitted('menu')).toHaveLength(1)
    const d = mount(VDashboardColumn, { props: { disabled: true } })
    expect(root(d).attributes('aria-disabled')).toBe('true')
    expect(root(d).attributes('data-state')).toBe('disabled')
  })
})
