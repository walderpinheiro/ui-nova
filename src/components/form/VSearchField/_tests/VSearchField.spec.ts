/**
 * @vitest-environment jsdom
 */
import { afterEach, describe, expect, it } from 'vitest'
import { mount, type ComponentMountingOptions } from '@vue/test-utils'
import VSearchField from '../VSearchField.vue'

const suggestions = [
  { value: 'vue', label: 'vue', category: 'Search suggestion' },
  { value: 'Vue components', label: 'Vue components', category: 'Documentation' },
]

const mounted: { unmount: () => void }[] = []
function mountField(options: ComponentMountingOptions<typeof VSearchField> = {}) {
  const w = mount(VSearchField, options)
  mounted.push(w)
  return w
}

// O painel é teleportado para document.body (useAnchoredOverlay, position fixed).
const panelInBody = () => document.body.querySelector<HTMLElement>('[data-test-id="v-searchfield-panel"]')
const optionInBody = (index: number) =>
  document.body.querySelector<HTMLElement>(`[data-test-id="v-searchfield-option-${index}"]`)

afterEach(() => {
  while (mounted.length) mounted.pop()?.unmount()
})

describe('VSearchField', () => {
  it('renders and exposes stable test id', () => {
    const w = mountField()
    expect(w.find('[data-test-id="v-searchfield"]').exists()).toBe(true)
    expect(w.find('[data-test-id="v-searchfield-input"]').exists()).toBe(true)
  })

  it('defaults to md size and standard variant', () => {
    const w = mountField()
    const root = w.get('[data-test-id="v-searchfield"]')
    expect(root.attributes('data-size')).toBe('md')
    expect(root.attributes('data-variant')).toBe('standard')
  })

  it('renders search icon by default', () => {
    const w = mountField()
    expect(w.find('[data-test-id="v-searchfield-icon"]').exists()).toBe(true)
    expect(w.find('[data-test-id="v-icon"]').exists()).toBe(true)
  })

  it('is clearable by default when value is present', async () => {
    const w = mountField({
      props: {
        modelValue: 'Vue',
        'onUpdate:modelValue': (v: string) => w.setProps({ modelValue: v }),
      },
    })
    const clear = w.get('[data-test-id="v-searchfield-clear"]')
    expect(clear.attributes('aria-label')).toBe('Clear search')
    await clear.trigger('click')
    expect(w.emitted('clear')).toHaveLength(1)
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual([''])
  })

  it('renders shortcut pill when variant is shortcut', () => {
    const w = mountField({ props: { variant: 'shortcut', shortcut: true } })
    expect(w.find('[data-test-id="v-searchfield-shortcut"]').exists()).toBe(true)
    expect(w.get('[data-test-id="v-searchfield-shortcut"]').text()).toContain('⌘K')
  })

  it('uses command variant data attribute', () => {
    const w = mountField({ props: { variant: 'command', shortcut: true } })
    expect(w.get('[data-test-id="v-searchfield"]').attributes('data-variant')).toBe('command')
  })

  it('renders shortcut as a VKbd, not a button', () => {
    const w = mountField({ props: { variant: 'shortcut', shortcut: true } })
    const kbd = w.get('[data-test-id="v-searchfield-shortcut"]')
    expect(kbd.element.tagName).toBe('KBD')
    expect(w.find('[data-test-id="v-searchfield-clear"]').exists()).toBe(false)
  })

  it('shows loading spinner instead of search icon', () => {
    const w = mountField({ props: { loading: true } })
    expect(w.find('[data-test-id="v-searchfield-loading"]').exists()).toBe(true)
    expect(w.find('[data-test-id="v-searchfield-icon"]').exists()).toBe(false)
  })

  it('opens suggestions panel on focus', async () => {
    const w = mountField({ props: { modelValue: 'vue', suggestions } })
    await w.get('[data-test-id="v-searchfield-input"]').trigger('focus')
    expect(panelInBody()).toBeTruthy()
    expect(optionInBody(0)).toBeTruthy()
  })

  it('teleports the suggestions panel to document.body', async () => {
    const w = mountField({ props: { modelValue: 'vue', suggestions } })
    await w.get('[data-test-id="v-searchfield-input"]').trigger('focus')
    const panel = panelInBody()
    expect(panel).toBeTruthy()
    expect(document.body.contains(panel)).toBe(true)
    expect(w.element.contains(panel)).toBe(false)
    expect(w.find('[data-test-id="v-searchfield-panel"]').exists()).toBe(false)
    expect(panelInBody()?.getAttribute('role')).toBe('listbox')
  })

  it('renders options as role=option without nested buttons', async () => {
    const w = mountField({ props: { modelValue: 'vue', suggestions } })
    await w.get('[data-test-id="v-searchfield-input"]').trigger('focus')
    const option = optionInBody(0)!
    expect(option.getAttribute('role')).toBe('option')
    expect(option.tagName).not.toBe('BUTTON')
    expect(option.querySelector('button')).toBeNull()
    expect(option.classList.contains('v-searchfield__option')).toBe(true)
  })

  it('marks the active option with data-active and moves it with ArrowDown', async () => {
    const w = mountField({ props: { modelValue: 'vue', suggestions } })
    const input = w.get('[data-test-id="v-searchfield-input"]')
    await input.trigger('focus')
    expect(optionInBody(0)?.getAttribute('data-active')).toBe('true')
    await input.trigger('keydown', { key: 'ArrowDown' })
    expect(optionInBody(0)?.getAttribute('data-active')).toBeNull()
    expect(optionInBody(1)?.getAttribute('data-active')).toBe('true')
  })

  it('sets combobox aria attributes when panel is open', async () => {
    const w = mountField({ props: { modelValue: 'vue', suggestions, id: 'search-1' } })
    const input = w.get('[data-test-id="v-searchfield-input"]')
    await input.trigger('focus')
    expect(input.attributes('role')).toBe('combobox')
    expect(input.attributes('aria-expanded')).toBe('true')
    expect(input.attributes('aria-controls')).toContain('search-1-listbox')
  })

  it('selects suggestion on click', async () => {
    const w = mountField({
      props: {
        modelValue: 'vue',
        suggestions,
        'onUpdate:modelValue': (v: string) => w.setProps({ modelValue: v }),
      },
    })
    await w.get('[data-test-id="v-searchfield-input"]').trigger('focus')
    await optionInBody(1)!.click()
    expect(w.emitted('select')?.[0]?.[0]).toEqual(suggestions[1])
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual(['Vue components'])
  })

  it('emits search on Enter without open suggestion', async () => {
    const w = mountField({ props: { modelValue: 'query' } })
    await w.get('[data-test-id="v-searchfield-input"]').trigger('keydown', { key: 'Enter' })
    expect(w.emitted('search')?.[0]).toEqual(['query'])
  })

  it('supports disabled state', () => {
    const w = mountField({ props: { disabled: true } })
    expect(w.get('[data-test-id="v-searchfield"]').attributes('data-state')).toBe('disabled')
    expect((w.get('[data-test-id="v-searchfield-input"]').element as HTMLInputElement).disabled).toBe(true)
  })

  it('applies size classes', () => {
    const w = mountField({ props: { size: 'lg' } })
    expect(w.get('[data-test-id="v-searchfield"]').classes()).toContain('v-searchfield--lg')
  })
})
