/**
 * @vitest-environment jsdom
 */
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import VBarList from '../VBarList.vue'
import { mountVBarList } from '../mountVBarList'

const items = [
  { label: 'Missing documentation', value: 38 },
  { label: 'Incorrect part number', value: 21 },
  { label: 'Other', value: 11 },
]

describe('mountVBarList', () => {
  it('scales against the largest value and emphasizes it', () => {
    const { rows } = mountVBarList({ items, unit: '%' })
    expect(rows[0].percent).toBe(100)
    expect(rows[1].percent).toBeCloseTo(55.3, 1)
    expect(rows.map((row) => row.strong)).toEqual([true, false, false])
    expect(rows[2].text).toBe('11%')
  })

  it('honours an explicit max and emphasis modes', () => {
    expect(mountVBarList({ items, max: 76 }).rows[0].percent).toBe(50)
    expect(mountVBarList({ items, emphasis: 'none' }).rows.some((row) => row.strong)).toBe(false)
    expect(mountVBarList({ items, emphasis: 'all' }).rows.every((row) => row.strong)).toBe(true)
  })
})

describe('VBarList', () => {
  it('renders one meter per item with aria-value attributes', () => {
    const wrapper = mount(VBarList, { props: { items, unit: '%' } })
    const meters = wrapper.findAll('[role="meter"]')
    expect(meters).toHaveLength(3)
    expect(meters[0].attributes('aria-valuemin')).toBe('0')
    expect(meters[0].attributes('aria-valuemax')).toBe('38')
    expect(meters[0].attributes('aria-valuenow')).toBe('38')
    expect(meters[0].attributes('aria-valuetext')).toBe('38%')
    expect(meters[0].attributes('aria-label')).toBe('Missing documentation')
    expect(meters[1].attributes('aria-valuenow')).toBe('21')
    expect(wrapper.findAll('[data-test-id="v-bar-list-value"]')[1].text()).toBe('21%')
  })

  it('uses the explicit max as aria-valuemax', () => {
    const wrapper = mount(VBarList, { props: { items, max: 76 } })
    expect(wrapper.findAll('[role="meter"]')[0].attributes('aria-valuemax')).toBe('76')
  })

  it('does not expose the internal VProgress as a progressbar', () => {
    const wrapper = mount(VBarList, { props: { items, unit: '%' } })
    const bars = wrapper.findAll('[role="progressbar"]')
    expect(bars).toHaveLength(3)
    bars.forEach((bar) => expect(bar.element.closest('[aria-hidden="true"]')).not.toBeNull())
  })
})
