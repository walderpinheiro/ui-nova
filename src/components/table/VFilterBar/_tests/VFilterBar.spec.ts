// @vitest-environment jsdom

import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { VDateRangePicker } from '../../../form/VDateRangePicker'
import VFilterBar from '../VFilterBar.vue'
import { mountVFilterBar } from '../mountVFilterBar'

const chips = [
  { id: 'design', label: 'Design' },
  { id: 'priority', label: 'High Priority' },
  { id: 'owner', label: 'Alex Chen' },
]

const selects = [
  {
    id: 'status',
    label: 'Status',
    value: 'all',
    options: [{ label: 'All', value: 'all' }, { label: 'Active', value: 'active' }],
  },
]

describe('VFilterBar mount helpers', () => {
  it('builds results label and sticky variant', () => {
    expect(mountVFilterBar({ resultsCount: 243, totalCount: 1284 }).resultsLabel).toContain('243 of 1,284')
    expect(mountVFilterBar({ variant: 'sticky' }).sticky).toBe(true)
  })
})

describe('VFilterBar', () => {
  it('renders search, chips and results count', () => {
    const wrapper = mount(VFilterBar, {
      props: {
        chips,
        selects,
        resultsCount: 243,
        totalCount: 1284,
        activeCount: 3,
        variant: 'advanced',
      },
    })
    expect(wrapper.find('[data-test-id="filter-bar"]').exists()).toBe(true)
    expect(wrapper.find('[data-test-id="filter-bar-search"]').exists()).toBe(true)
    expect(wrapper.find('[data-test-id="filter-bar-chip--design"]').exists()).toBe(true)
    expect(wrapper.get('[data-test-id="filter-bar-results-count"]').text()).toContain('243 of 1,284')
    expect(wrapper.find('[data-test-id="filter-bar-active-count"]').exists()).toBe(false)
  })

  it('shows active count in sticky toolbar when chips are hidden', () => {
    const wrapper = mount(VFilterBar, {
      props: { activeCount: 2, variant: 'sticky', sticky: true, resultsCount: 243 },
    })
    expect(wrapper.get('[data-test-id="filter-bar-active-count"]').text()).toContain('2 active')
  })

  it('emits search updates and clears all filters', async () => {
    const wrapper = mount(VFilterBar, { props: { chips, search: 'tasks' } })
    await wrapper.get('[data-test-id="v-searchfield-input"]').setValue('design')
    expect(wrapper.emitted('update:search')?.[0]).toEqual(['design'])

    await wrapper.get('[data-test-id="filter-bar-clear"]').trigger('click')
    expect(wrapper.emitted('clear')).toHaveLength(1)
    expect(wrapper.emitted('update:chips')?.at(-1)).toEqual([[]])
  })

  it('removes chips via removable badge', async () => {
    const wrapper = mount(VFilterBar, { props: { chips, variant: 'chips' } })
    await wrapper.get('[data-test-id="filter-bar-chip--design"]').get('[data-test-id="badge-remove"]').trigger('click')
    expect(wrapper.emitted('chip-remove')?.[0]).toEqual(['design'])
  })

  it('reflects the initial dateRange prop in the date range picker', () => {
    const wrapper = mount(VFilterBar, {
      props: { dateRange: 'Jan 1, 2026 – Jan 31, 2026', variant: 'basic' },
    })
    const picker = wrapper.getComponent(VDateRangePicker)
    const value = picker.props('modelValue') as { start: Date | null; end: Date | null }
    expect(value.start?.getFullYear()).toBe(2026)
    expect(value.start?.getMonth()).toBe(0)
    expect(value.start?.getDate()).toBe(1)
    expect(value.end?.getMonth()).toBe(0)
    expect(value.end?.getDate()).toBe(31)
  })

  it('quebra os controles em vez de usar colunas de largura mínima fixa', () => {
    const scss = readFileSync(resolve(__dirname, '../VFilterBar.scss'), 'utf8')
    expect(scss).toContain('flex-wrap: wrap')
    expect(scss).toContain('max-width: 100%')
    expect(scss).not.toMatch(/minmax\(\s*\d{3,}px/)
  })

  it('clears the date range picker when clearAll runs', async () => {
    const wrapper = mount(VFilterBar, {
      props: { chips, dateRange: 'Jan 1, 2026 – Jan 31, 2026', variant: 'basic' },
    })
    const picker = wrapper.getComponent(VDateRangePicker)
    expect(picker.props('modelValue')).not.toBeNull()

    await wrapper.get('[data-test-id="filter-bar-clear"]').trigger('click')
    await nextTick()

    expect(wrapper.emitted('update:dateRange')?.at(-1)).toEqual([''])
    expect(wrapper.getComponent(VDateRangePicker).props('modelValue')).toBeNull()
  })
})
