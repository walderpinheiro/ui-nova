/**
 * @vitest-environment jsdom
 */
import { afterEach, describe, expect, it } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import VDatePicker from '../VDatePicker.vue'
import { VButton } from '../../VButton'

// O painel é teleportado para o body: consultas do calendário usam document.body.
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

describe('VDatePicker', () => {
  it('uses VButton for trigger, nav, footer and presets', async () => {
    const w = mountPicker(VDatePicker, { props: { variant: 'with-preset' }, attachTo: document.body })
    expect(w.findComponent(VButton).exists()).toBe(true)
    expect(w.findAllComponents(VButton).some((c) => c.attributes('data-test-id') === 'datepicker-trigger')).toBe(true)
    await w.get('[data-test-id="datepicker-trigger"]').trigger('click')
    expect(panelIn('[data-test-id="datepicker-month-prev"]')).not.toBeNull()
    const ids = Array.from(document.body.querySelectorAll('[data-test-id]')).map((el) =>
      el.getAttribute('data-test-id'),
    )
    expect(ids).toEqual(expect.arrayContaining([
      'datepicker-month-prev',
      'datepicker-month-next',
      'datepicker-today-button',
      'datepicker-clear-action',
      'datepicker-done-button',
    ]))
  })

  it('renders input field test ids', () => {
    const w = mountPicker(VDatePicker, { attachTo: document.body })
    expect(w.find('[data-test-id="datepicker-input"]').exists()).toBe(true)
    expect(w.find('[data-test-id="datepicker-trigger"]').exists()).toBe(true)
  })

  it('shows leading icon for with-icon variant', () => {
    const w = mountPicker(VDatePicker, { props: { variant: 'with-icon' }, attachTo: document.body })
    expect(w.find('[data-test-id="datepicker-leading-icon"]').exists()).toBe(true)
    expect(w.find('[data-test-id="v-icon"]').exists()).toBe(true)
  })

  it('opens calendar on trigger click and teleports the panel to body', async () => {
    const w = mountPicker(VDatePicker, { attachTo: document.body })
    await w.get('[data-test-id="datepicker-trigger"]').trigger('click')
    expect(w.emitted('open-change')?.[0]).toEqual([true])
    const panel = panelIn('[data-test-id="datepicker-calendar"]')
    expect(panel).not.toBeNull()
    expect(document.body.contains(panel)).toBe(true)
    expect(w.element.contains(panel)).toBe(false)
    expect(w.find('[data-test-id="datepicker-calendar"]').exists()).toBe(false)
  })

  it('does not close when clicking inside the teleported panel', async () => {
    const w = mountPicker(VDatePicker, { attachTo: document.body })
    await w.get('[data-test-id="datepicker-trigger"]').trigger('click')
    const panel = panelIn('[data-test-id="datepicker-calendar"]') as HTMLElement
    panel.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    expect(w.emitted('open-change')?.at(-1)).toEqual([true])
  })

  it('closes when pressing outside the trigger and the teleported panel', async () => {
    const w = mountPicker(VDatePicker, { attachTo: document.body })
    await w.get('[data-test-id="datepicker-trigger"]').trigger('click')
    document.body.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    expect(w.emitted('open-change')?.at(-1)).toEqual([false])
  })

  it('shows clear button when value exists', () => {
    const w = mountPicker(VDatePicker, {
      props: { modelValue: new Date(2026, 0, 17), clearable: true },
      attachTo: document.body,
    })
    expect(w.find('[data-test-id="datepicker-clear-button"]').exists()).toBe(true)
  })

  it('emits cleared value', async () => {
    const w = mountPicker(VDatePicker, {
      props: {
        modelValue: new Date(2026, 0, 17),
        'onUpdate:modelValue': (v: Date | null) => w.setProps({ modelValue: v }),
      },
      attachTo: document.body,
    })
    await w.get('[data-test-id="datepicker-clear-button"]').trigger('click')
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual([null])
  })
})
