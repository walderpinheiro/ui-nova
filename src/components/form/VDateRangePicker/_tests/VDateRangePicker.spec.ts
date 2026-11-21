/**
 * @vitest-environment jsdom
 */
import { afterEach, describe, expect, it } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import VDateRangePicker from '../VDateRangePicker.vue'

// O painel é teleportado para o body: consultas do popover usam document.body.
const panelIn = (selector: string) => document.body.querySelector(selector)

const mounted: VueWrapper[] = []
const mountPicker = (...args: Parameters<typeof mount>) => {
  const w = mount(...args)
  mounted.push(w as VueWrapper)
  return w
}

afterEach(() => {
  while (mounted.length) mounted.pop()?.unmount()
  document.body.innerHTML = ''
})

describe('VDateRangePicker', () => {
  it('renders root and field test ids', () => {
    const w = mountPicker(VDateRangePicker, { attachTo: document.body })
    expect(w.get('[data-test-id="v-date-range-picker"]').attributes('data-size')).toBe('md')
    expect(w.find('[data-test-id="v-date-range-picker-input"]').exists()).toBe(true)
    expect(w.find('[data-test-id="v-date-range-picker-leading-icon"]').exists()).toBe(true)
  })

  it('shows clear when range has value', () => {
    const w = mountPicker(VDateRangePicker, {
      props: { modelValue: { start: new Date(2024, 3, 1), end: new Date(2024, 3, 30) } },
      attachTo: document.body,
    })
    expect(w.find('[data-test-id="v-date-range-picker-clear"]').exists()).toBe(true)
  })

  it('emits open-change when the trigger is toggled', async () => {
    const w = mountPicker(VDateRangePicker, { attachTo: document.body })
    await w.get('[data-test-id="v-date-range-picker-input"]').trigger('click')
    expect(w.emitted('open-change')?.[0]).toEqual([true])
  })

  it('trigger is a focusable VButton with aria-haspopup', () => {
    const w = mountPicker(VDateRangePicker, { attachTo: document.body })
    const trigger = w.get('[data-test-id="v-date-range-picker-input"]')
    expect(trigger.element.tagName).toBe('BUTTON')
    expect(trigger.attributes('aria-haspopup')).toBe('dialog')
    expect(trigger.attributes('aria-expanded')).toBe('false')
  })

  it('teleports the popover to body when open', async () => {
    const w = mountPicker(VDateRangePicker, { attachTo: document.body })
    await w.get('[data-test-id="v-date-range-picker-input"]').trigger('click')
    const panel = panelIn('[data-test-id="v-date-range-picker-popover"]')
    expect(panel).not.toBeNull()
    expect(document.body.contains(panel)).toBe(true)
    expect(w.element.contains(panel)).toBe(false)
    expect(w.find('[data-test-id="v-date-range-picker-popover"]').exists()).toBe(false)
  })

  it('does not close when clicking inside the teleported popover', async () => {
    const w = mountPicker(VDateRangePicker, { attachTo: document.body })
    await w.get('[data-test-id="v-date-range-picker-input"]').trigger('click')
    const panel = panelIn('[data-test-id="v-date-range-picker-popover"]') as HTMLElement
    panel.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    expect(w.emitted('open-change')?.at(-1)).toEqual([true])
  })

  it('cancels and closes when pressing outside the trigger and the popover', async () => {
    const w = mountPicker(VDateRangePicker, { attachTo: document.body })
    await w.get('[data-test-id="v-date-range-picker-input"]').trigger('click')
    document.body.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    expect(w.emitted('cancel')).toBeTruthy()
    expect(w.emitted('open-change')?.at(-1)).toEqual([false])
  })

  it('renders preset buttons in presets variant when open', async () => {
    const w = mountPicker(VDateRangePicker, {
      props: { variant: 'presets' },
      attachTo: document.body,
    })
    await w.get('[data-test-id="v-date-range-picker-input"]').trigger('click')
    await w.vm.$nextTick()
    expect(panelIn('[data-test-id="v-date-range-picker-preset-30d"]')).toBeTruthy()
  })

  it('uses VIcon for chevron', () => {
    const w = mountPicker(VDateRangePicker, { attachTo: document.body })
    expect(w.find('[data-test-id="v-icon"]').exists()).toBe(true)
  })
})
