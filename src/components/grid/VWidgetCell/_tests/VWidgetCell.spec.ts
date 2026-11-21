/**
 * @vitest-environment jsdom
 */
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import VWidgetCell from '../VWidgetCell.vue'
import { mountVWidgetCell, resolveWidgetTrend } from '../mountVWidgetCell'

const root = (w: ReturnType<typeof mount>) => w.get('[data-test-id="v-widget-cell"]')

describe('VWidgetCell', () => {
  it('renders an article labelled by its title with defaults (stat, medium)', () => {
    const w = mount(VWidgetCell, { props: { title: 'Receita', subtitle: 'Este mês' } })
    const r = root(w)
    expect(r.element.tagName).toBe('ARTICLE')
    expect(r.attributes('aria-labelledby')).toBe(w.get('[data-test-id="v-widget-cell-title"]').attributes('id'))
    expect(r.attributes('data-variant')).toBe('stat')
    expect(r.attributes('data-size')).toBe('medium')
    expect(r.attributes('style')).toContain('--v-widget-cell-width: 320px')
    expect(w.get('[data-test-id="v-widget-cell-subtitle"]').text()).toBe('Este mês')
  })

  it('maps sizes and infers trend from the delta sign', () => {
    expect(mountVWidgetCell({ size: 'wide' }).dims).toEqual({ width: 560, height: 220 })
    expect(resolveWidgetTrend('+12%')).toBe('up')
    expect(resolveWidgetTrend('-3')).toBe('down')
    expect(resolveWidgetTrend('0%')).toBe('neutral')
    expect(resolveWidgetTrend('+1', 'down')).toBe('down')
  })

  it('stat renders value and delta', () => {
    const w = mount(VWidgetCell, { props: { title: 'T', value: '1.284', delta: '-4%' } })
    expect(w.get('[data-test-id="v-widget-cell-value"]').text()).toBe('1.284')
    expect(w.get('[data-test-id="v-widget-cell-delta"]').attributes('data-trend')).toBe('down')
  })

  it('list renders items in order', () => {
    const w = mount(VWidgetCell, { props: { variant: 'list', items: [{ label: 'A', value: 3 }, { label: 'B' }] } })
    const li = w.findAll('[data-test-id="v-widget-cell-list"] li')
    expect(li).toHaveLength(2)
    expect(li[0]!.text()).toContain('A')
  })

  it('action and placeholder emit their events', async () => {
    const a = mount(VWidgetCell, { props: { variant: 'action', title: 'Share', actionLabel: 'Compartilhar' } })
    await a.get('[data-test-id="v-widget-cell-cta"]').trigger('click')
    expect(a.emitted('action')).toHaveLength(1)
    const p = mount(VWidgetCell, { props: { variant: 'placeholder', actionLabel: 'Adicionar widget' } })
    expect(p.find('[data-test-id="v-widget-cell-header"]').exists()).toBe(false)
    await p.get('[data-test-id="v-widget-cell-add"]').trigger('click')
    expect(p.emitted('add')).toHaveLength(1)
  })

  it('menu, close and footer controls are labelled and emit', async () => {
    const w = mount(VWidgetCell, { props: { title: 'Receita', menu: true, closable: true, footerLabel: 'Ver detalhes', updatedLabel: 'há 2 min' } })
    const menu = w.get('[data-test-id="v-widget-cell-menu"]')
    expect(menu.attributes('aria-label')).toBe('Mais ações de Receita')
    await menu.trigger('click')
    await w.get('[data-test-id="v-widget-cell-close"]').trigger('click')
    await w.get('[data-test-id="v-widget-cell-footer-link"]').trigger('click')
    expect(w.emitted('menu')).toHaveLength(1)
    expect(w.emitted('close')).toHaveLength(1)
    expect(w.emitted('footer')).toHaveLength(1)
    expect(w.get('[data-test-id="v-widget-cell-updated"]').text()).toBe('há 2 min')
  })

  it('footer with href renders a real link', () => {
    const w = mount(VWidgetCell, { props: { footerLabel: 'Ver', footerHref: '/x' } })
    expect(w.get('a[data-test-id="v-widget-cell-footer-link"]').attributes('href')).toBe('/x')
  })

  it('selectable toggles from the surface and from the pressed button', async () => {
    const w = mount(VWidgetCell, { props: { title: 'T', selectable: true, selected: false } })
    const btn = w.get('[data-test-id="v-widget-cell-select"]')
    expect(btn.attributes('aria-pressed')).toBe('false')
    await root(w).trigger('click')
    await btn.trigger('click')
    expect(w.emitted('update:selected')).toEqual([[true], [true]])
  })

  it('loading sets aria-busy and shows the spinner; disabled blocks selection', async () => {
    const w = mount(VWidgetCell, { props: { title: 'T', loading: true } })
    expect(root(w).attributes('aria-busy')).toBe('true')
    expect(w.find('[data-test-id="v-widget-cell-loading"]').exists()).toBe(true)
    const d = mount(VWidgetCell, { props: { title: 'T', selectable: true, disabled: true } })
    await root(d).trigger('click')
    expect(d.emitted('update:selected')).toBeUndefined()
    expect(root(d).attributes('data-state')).toBe('disabled')
  })
})
