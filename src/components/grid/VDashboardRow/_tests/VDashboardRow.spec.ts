/**
 * @vitest-environment jsdom
 */
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import VDashboardRow from '../VDashboardRow.vue'
import { mountVDashboardRow } from '../mountVDashboardRow'

describe('VDashboardRow', () => {
  it('renders with stable test id and defaults (standard, medium, no wrap)', () => {
    const w = mount(VDashboardRow)
    const root = w.get('[data-test-id="v-dashboard-row"]')
    expect(root.attributes('data-variant')).toBe('standard')
    expect(root.attributes('data-gap')).toBe('medium')
    expect(root.attributes('data-wrap')).toBe('false')
    expect(root.attributes('style')).toContain('--v-dashboard-row-gap: var(--v-space-4)')
  })

  it('maps gap sizes to the spacing scale and dense forces compact', () => {
    expect(mountVDashboardRow({ gap: 'spacious' }).gapCss).toBe('var(--v-space-6)')
    expect(mountVDashboardRow({ variant: 'dense', gap: 'spacious' }).gap).toBe('compact')
  })

  it('split justifies between and wrap variant turns wrapping on', () => {
    expect(mountVDashboardRow({ variant: 'split' }).justifyCss).toBe('space-between')
    const w = mount(VDashboardRow, { props: { variant: 'wrap' } })
    expect(w.get('[data-test-id="v-dashboard-row"]').attributes('data-wrap')).toBe('true')
  })

  it('renders title, subtitle, items and actions slots', () => {
    const w = mount(VDashboardRow, {
      props: { title: 'Análise', subtitle: 'Últimos 30 dias' },
      slots: { default: '<div class="kpi">A</div>', actions: '<button>Exportar</button>' },
    })
    expect(w.get('[data-test-id="v-dashboard-row-title"]').text()).toBe('Análise')
    expect(w.get('[data-test-id="v-dashboard-row-subtitle"]').text()).toBe('Últimos 30 dias')
    expect(w.find('.v-dashboard-row__items .kpi').exists()).toBe(true)
    expect(w.get('[data-test-id="v-dashboard-row-actions"]').text()).toBe('Exportar')
  })

  it('as=section uses an h2 title as accessible name', () => {
    const w = mount(VDashboardRow, { props: { as: 'section', title: 'Seção' } })
    const root = w.get('section')
    const h2 = w.get('h2')
    expect(root.attributes('aria-labelledby')).toBe(h2.attributes('id'))
  })

  it('selectable toggles with click, Enter and Space and exposes aria-pressed', async () => {
    const w = mount(VDashboardRow, { props: { selectable: true, selected: false, ariaLabel: 'Linha' } })
    const root = w.get('[data-test-id="v-dashboard-row"]')
    expect(root.attributes('role')).toBe('button')
    expect(root.attributes('tabindex')).toBe('0')
    expect(root.attributes('aria-pressed')).toBe('false')
    await root.trigger('click')
    await root.trigger('keydown', { key: 'Enter' })
    await root.trigger('keydown', { key: ' ' })
    expect(w.emitted('update:selected')).toEqual([[true], [true], [true]])
  })

  it('clicks on inner controls do not toggle selection', async () => {
    const w = mount(VDashboardRow, { props: { selectable: true }, slots: { actions: '<button class="b">x</button>' } })
    await w.get('.b').trigger('click')
    expect(w.emitted('update:selected')).toBeUndefined()
  })

  it('disabled blocks interaction; drop target renders the indicator', async () => {
    const w = mount(VDashboardRow, { props: { selectable: true, disabled: true } })
    const root = w.get('[data-test-id="v-dashboard-row"]')
    expect(root.attributes('aria-disabled')).toBe('true')
    expect(root.attributes('data-state')).toBe('disabled')
    await root.trigger('click')
    expect(w.emitted('update:selected')).toBeUndefined()
    const d = mount(VDashboardRow, { props: { dropTarget: true } })
    expect(d.find('[data-test-id="v-dashboard-row-drop-target"]').exists()).toBe(true)
    expect(d.get('[data-test-id="v-dashboard-row"]').attributes('data-state')).toBe('drag-target')
  })
})
