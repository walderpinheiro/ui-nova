/**
 * @vitest-environment jsdom
 */
import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { defineComponent, h, nextTick } from 'vue'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { VDropdownMenu } from '../../VDropdownMenu'
import VTabs from '../VTabs.vue'
import type { VTabsVariant } from '../VTabs.types'

const items = [
  { value: 'one', label: 'One' },
  { value: 'two', label: 'Two' },
  { value: 'three', label: 'Three' },
]

describe('VTabs', () => {
  it('renders and exposes stable test id', () => {
    const w = mount(VTabs)
    expect(w.find('[data-test-id="v-tabs"]').exists()).toBe(true)
  })

  it('exposes tablist role with tabs and tabpanel', () => {
    const w = mount(VTabs, { props: { items } })
    expect(w.get('[data-test-id="v-tabs-list"]').attributes('role')).toBe('tablist')
    expect(w.findAll('[role="tab"]').length).toBe(3)
    expect(w.find('[data-test-id="v-tabs-panel-one"]').exists()).toBe(true)
    expect(w.get('[data-test-id="v-tabs-panel-one"]').attributes('role')).toBe('tabpanel')
  })

  it('selects first tab by default with aria-selected and roving tabindex', () => {
    const w = mount(VTabs, { props: { items } })
    const tabs = w.findAll('[role="tab"]')
    expect(tabs[0].attributes('aria-selected')).toBe('true')
    expect(tabs[0].attributes('tabindex')).toBe('0')
    expect(tabs[1].attributes('aria-selected')).toBe('false')
    expect(tabs[1].attributes('tabindex')).toBe('-1')
  })

  it('respects modelValue selection', () => {
    const w = mount(VTabs, { props: { items, modelValue: 'two' } })
    expect(w.get('[data-test-id="v-tabs-tab-two"]').attributes('aria-selected')).toBe('true')
  })

  it('emits update:modelValue on tab click', async () => {
    const w = mount(VTabs, { props: { items } })
    await w.get('[data-test-id="v-tabs-tab-two"]').trigger('click')
    expect(w.emitted('update:modelValue')).toEqual([['two']])
  })

  it('navigates with ArrowRight/ArrowLeft/Home/End', async () => {
    const w = mount(VTabs, { props: { items, modelValue: 'one' } })
    const first = w.get('[data-test-id="v-tabs-tab-one"]')
    await first.trigger('keydown', { key: 'ArrowRight' })
    expect(w.emitted('update:modelValue')).toEqual([['two']])
    await w.get('[data-test-id="v-tabs-tab-two"]').trigger('keydown', { key: 'ArrowLeft' })
    expect(w.emitted('update:modelValue')).toEqual([['two'], ['one']])
    await w.get('[data-test-id="v-tabs-tab-one"]').trigger('keydown', { key: 'End' })
    expect(w.emitted('update:modelValue')).toEqual([['two'], ['one'], ['three']])
    await w.get('[data-test-id="v-tabs-tab-three"]').trigger('keydown', { key: 'Home' })
    expect(w.emitted('update:modelValue')).toEqual([['two'], ['one'], ['three'], ['one']])
  })

  it('skips disabled tab on keyboard navigation', async () => {
    const w = mount(VTabs, {
      props: {
        items: [
          { value: 'a', label: 'A' },
          { value: 'b', label: 'B', disabled: true },
          { value: 'c', label: 'C' },
        ],
        modelValue: 'a',
      },
    })
    await w.get('[data-test-id="v-tabs-tab-a"]').trigger('keydown', { key: 'ArrowRight' })
    expect(w.emitted('update:modelValue')).toEqual([['c']])
  })

  it('does not emit when disabled tab clicked', async () => {
    const w = mount(VTabs, {
      props: {
        items: [
          { value: 'a', label: 'A' },
          { value: 'b', label: 'B', disabled: true },
        ],
      },
    })
    await w.get('[data-test-id="v-tabs-tab-b"]').trigger('click')
    expect(w.emitted('update:modelValue')).toBeUndefined()
  })

  it('applies size and variant data attributes', () => {
    const w = mount(VTabs, { props: { size: 'lg', variant: 'pill' } })
    const root = w.get('[data-test-id="v-tabs"]')
    expect(root.classes()).toContain('v-tabs--lg')
    expect(root.classes()).toContain('v-tabs--pill')
    expect(root.attributes('data-variant')).toBe('pill')
    expect(root.attributes('data-size')).toBe('lg')
  })

  it('maps legacy variants to design variants', () => {
    const w = mount(VTabs, { props: { variant: 'primary' as unknown as VTabsVariant } })
    expect(w.get('[data-test-id="v-tabs"]').attributes('data-variant')).toBe('pill')
    const subtle = mount(VTabs, { props: { variant: 'subtle' as unknown as VTabsVariant } })
    expect(subtle.get('[data-test-id="v-tabs"]').attributes('data-variant')).toBe('underline')
  })

  it('renders icon variant with VIcon', () => {
    const w = mount(VTabs, {
      props: {
        variant: 'icon',
        items: [{ value: 'home', label: 'Home', icon: 'home' }],
      },
    })
    expect(w.find('.v-tabs__icon[data-test-id="v-icon"]').exists()).toBe(true)
  })

  it('renders sliding indicator', () => {
    const w = mount(VTabs, { props: { items } })
    expect(w.find('[data-test-id="v-tabs-indicator"]').exists()).toBe(true)
  })

  it('supports disabled state on root', () => {
    const w = mount(VTabs, { props: { disabled: true, items } })
    expect(w.get('[data-test-id="v-tabs-tab-one"]').attributes('aria-disabled')).toBe('true')
  })

  it('exposes ARIA label on tablist', () => {
    const w = mount(VTabs, { props: { ariaLabel: 'Settings tabs' } })
    expect(w.get('[data-test-id="v-tabs-list"]').attributes('aria-label')).toBe('Settings tabs')
  })

  it('renders default slot content in panel', () => {
    const w = mount(VTabs, { slots: { default: 'Panel body' } })
    expect(w.get('[data-test-id="v-tabs-panel-overview"]').text()).toContain('Panel body')
  })
})

describe('VTabs panels and actions', () => {
  it('omits tabpanel and aria-controls when panels is false', () => {
    const w = mount(VTabs, { props: { items, panels: false } })
    expect(w.find('[role="tabpanel"]').exists()).toBe(false)
    expect(w.get('[role="tab"]').attributes('aria-controls')).toBeUndefined()
  })

  it('keeps the tabpanel by default', () => {
    const w = mount(VTabs, { props: { items } })
    expect(w.find('[role="tabpanel"]').exists()).toBe(true)
    const panelId = w.get('[role="tabpanel"]').attributes('id')
    expect(w.get('[role="tab"]').attributes('aria-controls')).toBe(panelId)
  })

  it('renders the #actions slot in the tab bar', () => {
    const w = mount(VTabs, { props: { items }, slots: { actions: '<button class="act">Add</button>' } })
    expect(w.get('.v-tabs__bar [data-test-id="v-tabs-actions"] .act').text()).toBe('Add')
    expect(mount(VTabs, { props: { items } }).find('[data-test-id="v-tabs-actions"]').exists()).toBe(false)
  })
})

// Duas instâncias no mesmo app Vue (useId é único por app).
function mountPair() {
  return mount({ render: () => [h(VTabs, { items }), h(VTabs, { items })] })
}

describe('VTabs ids and keyboard scope', () => {
  it('gives two instances on the same page distinct tab and panel ids', () => {
    const w = mountPair()
    const [listA, listB] = w.findAll('[role="tablist"]')
    const tabsA = listA.findAll('[role="tab"]')
    const tabsB = listB.findAll('[role="tab"]')
    const ids = [...tabsA, ...tabsB].map((t) => t.attributes('id'))
    expect(new Set(ids).size).toBe(ids.length)
    const panelA = w.findAll('[role="tabpanel"]')[0]
    const panelB = w.findAll('[role="tabpanel"]')[1]
    expect(panelA.attributes('id')).not.toBe(panelB.attributes('id'))
    expect(tabsA[0].attributes('aria-controls')).toBe(panelA.attributes('id'))
    expect(tabsB[0].attributes('aria-controls')).toBe(panelB.attributes('id'))
  })

  it('ArrowRight only changes the instance that received the keydown', async () => {
    const w = mountPair()
    const [listA, listB] = w.findAll('[role="tablist"]')
    listA.get('[role="tab"]').trigger('keydown', { key: 'ArrowRight' })
    await nextTick()
    expect(listA.get('[aria-selected="true"]').text()).toBe('Two')
    expect(listB.get('[aria-selected="true"]').text()).toBe('One')
  })
})

describe('VTabs overflow', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    delete (HTMLElement.prototype as unknown as Record<string, unknown>).scrollWidth
    delete (HTMLElement.prototype as unknown as Record<string, unknown>).clientWidth
  })

  function rect(left: number, right: number) {
    return { left, right, top: 0, bottom: 0, width: right - left, height: 0, x: left, y: 0, toJSON() {} } as DOMRect
  }

  // Simula lista de 200px com a aba "three" fora da área visível.
  function stubOverflow() {
    Object.defineProperty(HTMLElement.prototype, 'scrollWidth', { configurable: true, get: () => 400 })
    Object.defineProperty(HTMLElement.prototype, 'clientWidth', { configurable: true, get: () => 200 })
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
      if (this.getAttribute('role') === 'tablist') return rect(0, 200)
      if (this.dataset.value === 'three') return rect(300, 400)
      if (this.dataset.value === 'two') return rect(100, 200)
      return rect(0, 100)
    })
  }

  it('renders overflow through VDropdownMenu listing only hidden tabs', async () => {
    stubOverflow()
    const w = mount(VTabs, { props: { items } })
    await nextTick()
    const menu = w.findComponent(VDropdownMenu)
    expect(menu.exists()).toBe(true)
    expect(menu.props('items')).toEqual([{ value: 'three', label: 'Three', disabled: false }])
    expect(menu.props('triggerStyle')).toBe('icon')
    expect(menu.props('ariaLabel')).toBe('More tabs')
    expect(w.find('.v-tabs__overflow-menu').exists()).toBe(false)
    expect(w.find('[role="menuitem"]').exists()).toBe(false)
  })

  it('selects a hidden tab from the overflow menu', async () => {
    stubOverflow()
    const w = mount(VTabs, { props: { items } })
    await nextTick()
    w.findComponent(VDropdownMenu).vm.$emit('select', 'three')
    await nextTick()
    expect(w.get('[aria-selected="true"]').text()).toBe('Three')
  })
})

describe('VTabs instance ids', () => {
  it('two instances in one app do not share tab or panel ids', () => {
    const Pair = defineComponent({
      render: () => h('div', [h(VTabs, { items }), h(VTabs, { items })]),
    })
    const w = mount(Pair)
    const roots = w.findAll('[data-test-id="v-tabs"]')
    expect(roots.length).toBe(2)
    const idsOf = (root: (typeof roots)[number]) =>
      root.findAll('[role="tab"], [role="tabpanel"]').map((el) => el.attributes('id') as string)
    const [idsA, idsB] = roots.map(idsOf)
    expect(idsA.every(Boolean)).toBe(true)
    expect(idsA.filter((id) => idsB.includes(id))).toEqual([])
  })

  it('tab aria-controls points at its own instance panel', () => {
    const w = mount(VTabs, { props: { items } })
    const tab = w.get('[data-test-id="v-tabs-tab-one"]')
    expect(tab.attributes('aria-controls')).toBe(w.get('[role="tabpanel"]').attributes('id'))
  })
})

describe('VTabs active tab motion', () => {
  it('does not scale the active label', () => {
    const css = readFileSync(join(dirname(fileURLToPath(import.meta.url)), '../VTabs.scss'), 'utf8')
    expect(css).not.toMatch(/scale\(var\(--v-tabs-active-scale\)\)/)
    expect(css).not.toMatch(/--v-tabs-active-scale/)
  })
})
