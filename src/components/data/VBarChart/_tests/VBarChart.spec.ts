/**
 * @vitest-environment jsdom
 */
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import VBarChart from '../VBarChart.vue'
import { mountVBarChart } from '../mountVBarChart'

const data = [
  { label: 'Jul', value: 40 },
  { label: 'Aug', value: 60 },
  { label: 'Sep', value: 80, display: '$84.6K' },
]

describe('mountVBarChart', () => {
  it('defaults the active bar to the last one', () => {
    const config = mountVBarChart({ data })
    expect(config.active).toBe(2)
    expect(config.bars[2].valueVisible).toBe(true)
    expect(config.bars[0].valueVisible).toBe(false)
    expect(config.bars[2].percent).toBe(100)
  })

  it('supports showing every value or none', () => {
    expect(mountVBarChart({ data, showValue: 'all' }).bars.every((bar) => bar.valueVisible)).toBe(true)
    expect(mountVBarChart({ data, active: -1 }).bars.some((bar) => bar.active)).toBe(false)
  })
})

describe('VBarChart', () => {
  it('emits update:active when an interactive bar is clicked', async () => {
    const wrapper = mount(VBarChart, { props: { data, interactive: true } })
    await wrapper.findAll('button.v-bar-chart__bar')[0].trigger('click')
    expect(wrapper.emitted('update:active')?.[0]).toEqual([0])
    expect(wrapper.emitted('select')?.[0]?.[1]).toBe(0)
  })

  it('is a single labelled image when static', () => {
    const wrapper = mount(VBarChart, { props: { data } })
    expect(wrapper.find('button').exists()).toBe(false)
    expect(wrapper.get('[data-test-id="v-bar-chart"]').attributes('aria-label')).toContain('Sep: $84.6K')
  })

  it('draws the threshold line and marks only the flagged bar', () => {
    const wrapper = mount(VBarChart, {
      props: { data: [...data, { label: 'Oct', value: 100, tone: 'danger' as const }], threshold: 50, thresholdLabel: 'Meta 50' },
    })
    expect(wrapper.get('[data-test-id="v-bar-chart-threshold"]').text()).toBe('Meta 50')
    expect(wrapper.attributes('style')).toContain('--v-bar-chart-threshold: 0.5')
    expect(wrapper.findAll('.v-bar-chart__column--danger')).toHaveLength(1)
  })

  it('grows the automatic scale to include a threshold above every bar', () => {
    const largest = Math.max(...data.map((d) => d.value))
    const config = mountVBarChart({ data, threshold: largest * 2 })
    expect(config.max).toBe(largest * 2)
    expect(config.threshold).toBe(1)
    expect(Math.max(...config.bars.map((bar) => bar.percent))).toBeCloseTo(50)
    const wrapper = mount(VBarChart, { props: { data, threshold: largest * 2, thresholdLabel: 'Meta' } })
    expect(wrapper.get('[data-test-id="v-bar-chart-threshold"]').text()).toBe('Meta')
  })

  it('omits the threshold line only when an explicit max is below it, or when there is none', () => {
    expect(mountVBarChart({ data, max: 100, threshold: 500 }).threshold).toBeNull()
    expect(mountVBarChart({ data, max: 100, threshold: 500 }).max).toBe(100)
    expect(mount(VBarChart, { props: { data } }).find('[data-test-id="v-bar-chart-threshold"]').exists()).toBe(false)
  })
})
