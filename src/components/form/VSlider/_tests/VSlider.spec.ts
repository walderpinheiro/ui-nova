/**
 * @vitest-environment jsdom
 */
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import VSlider from '../VSlider.vue'

describe('VSlider', () => {
  it('renders and exposes stable test ids', () => {
    const w = mount(VSlider)
    expect(w.find('[data-test-id="v-slider"]').exists()).toBe(true)
    expect(w.find('[data-test-id="v-slider-track"]').exists()).toBe(true)
    expect(w.find('[data-test-id="v-slider-fill"]').exists()).toBe(true)
    expect(w.find('[data-test-id="v-slider-thumb"]').exists()).toBe(true)
  })

  it('defaults to md size and single variant', () => {
    const w = mount(VSlider)
    const root = w.get('[data-test-id="v-slider"]')
    expect(root.attributes('data-size')).toBe('md')
    expect(root.attributes('data-variant')).toBe('single')
    expect(root.attributes('data-orientation')).toBe('horizontal')
  })

  it('shows formatted value label', () => {
    const w = mount(VSlider, { props: { modelValue: 40 } })
    expect(w.get('[data-test-id="v-slider-value"]').text()).toBe('40')
  })

  it('supports v-model updates via keyboard', async () => {
    const w = mount(VSlider, {
      props: {
        modelValue: 40,
        'onUpdate:modelValue': (v: number | [number, number]) => {
          if (typeof v === 'number') w.setProps({ modelValue: v })
        },
      },
    })
    const thumb = w.get('[data-test-id="v-slider-thumb"]')
    await thumb.trigger('keydown', { key: 'ArrowRight' })
    const updates = w.emitted('update:modelValue') ?? []
    expect(updates[updates.length - 1]).toEqual([41])
    expect(w.emitted('change')?.length).toBeGreaterThan(0)
  })

  it('supports range slider with two thumbs', () => {
    const w = mount(VSlider, { props: { range: true, modelValue: [20, 80] } })
    expect(w.find('[data-test-id="v-slider-thumb-min"]').exists()).toBe(true)
    expect(w.find('[data-test-id="v-slider-thumb-max"]').exists()).toBe(true)
    expect(w.get('[data-test-id="v-slider-value"]').text()).toBe('20 – 80')
    expect(w.get('[data-test-id="v-slider"]').attributes('data-variant')).toBe('range')
  })

  it('renders marks when provided', () => {
    const w = mount(VSlider, { props: { modelValue: 50, marks: [0, 25, 50, 75, 100] } })
    expect(w.find('[data-test-id="v-slider-mark-50"]').exists()).toBe(true)
    expect(w.get('[data-test-id="v-slider"]').attributes('data-variant')).toBe('marks')
  })

  it('supports vertical orientation', () => {
    const w = mount(VSlider, { props: { orientation: 'vertical', modelValue: 75 } })
    const root = w.get('[data-test-id="v-slider"]')
    expect(root.attributes('data-orientation')).toBe('vertical')
    expect(root.attributes('data-variant')).toBe('vertical')
    expect(root.classes()).toContain('v-slider--vertical')
  })

  it('applies disabled state', () => {
    const w = mount(VSlider, { props: { disabled: true, modelValue: 30 } })
    const root = w.get('[data-test-id="v-slider"]')
    expect(root.attributes('data-state')).toBe('disabled')
    expect(root.attributes('data-variant')).toBe('disabled')
    expect(root.classes()).toContain('v-slider--disabled')
  })

  it('exposes slider aria attributes on thumb', () => {
    const w = mount(VSlider, { props: { modelValue: 50, ariaLabel: 'Brightness' } })
    const thumb = w.get('[data-test-id="v-slider-thumb"]')
    expect(thumb.attributes('role')).toBe('slider')
    expect(thumb.attributes('aria-valuenow')).toBe('50')
    expect(thumb.attributes('aria-label')).toBe('Brightness')
    expect(thumb.attributes('aria-orientation')).toBe('horizontal')
  })

  it('supports Home and End keyboard shortcuts', async () => {
    const w = mount(VSlider, {
      props: {
        modelValue: 40,
        min: 0,
        max: 100,
        'onUpdate:modelValue': (v: number | [number, number]) => {
          if (typeof v === 'number') w.setProps({ modelValue: v })
        },
      },
    })
    const thumb = w.get('[data-test-id="v-slider-thumb"]')
    await thumb.trigger('keydown', { key: 'Home' })
    let updates = w.emitted('update:modelValue') ?? []
    expect(updates[updates.length - 1]).toEqual([0])
    await thumb.trigger('keydown', { key: 'End' })
    updates = w.emitted('update:modelValue') ?? []
    expect(updates[updates.length - 1]).toEqual([100])
  })

  it('applies size classes', () => {
    const w = mount(VSlider, { props: { size: 'lg' } })
    expect(w.get('[data-test-id="v-slider"]').classes()).toContain('v-slider--lg')
    expect(w.get('[data-test-id="v-slider"]').attributes('data-size')).toBe('lg')
  })

  it('applies trackBackground inline on the track', () => {
    const w = mount(VSlider, { props: { trackBackground: 'linear-gradient(90deg, red, blue)' } })
    expect(w.get('[data-test-id="v-slider-track"]').attributes('style')).toContain('linear-gradient(90deg, red, blue)')
  })

  it('keeps the neutral track when trackBackground is not set', () => {
    const w = mount(VSlider)
    expect(w.get('[data-test-id="v-slider-track"]').attributes('style')).toBeUndefined()
  })

  it('positions the tooltip anchor on the thumb instead of the track start', async () => {
    const w = mount(VSlider, {
      attachTo: document.body,
      props: { modelValue: 68, showTooltip: true },
    })
    const anchor = w.get('.v-slider__thumb-anchor')
    expect(anchor.attributes('style')).toContain('left: 68%')
    expect(w.get('[data-test-id="v-slider-thumb"]').attributes('style') ?? '').not.toContain('left:')

    await w.get('[data-test-id="v-slider-thumb"]').trigger('focus')
    await w.vm.$nextTick()
    const tip = document.querySelector('[data-test-id="tooltip-default"]') as HTMLElement | null
    expect(tip).toBeTruthy()
    expect(tip?.textContent).toContain('68')
    w.unmount()
  })

  it('moves range tooltip anchors with both thumbs', () => {
    const w = mount(VSlider, { props: { range: true, modelValue: [20, 80] } })
    const anchors = w.findAll('.v-slider__thumb-anchor')
    expect(anchors).toHaveLength(2)
    expect(anchors[0].attributes('style')).toContain('left: 20%')
    expect(anchors[1].attributes('style')).toContain('left: 80%')
  })
})
