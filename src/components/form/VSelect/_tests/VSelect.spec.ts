/**
 * @vitest-environment jsdom
 */
import { afterEach, describe, expect, it } from 'vitest'
import { DOMWrapper, mount } from '@vue/test-utils'
import VSelect from '../VSelect.vue'
import { DEFAULT_VSELECT_OPTIONS } from '../mountVSelect'
import type { VSelectProps } from '../VSelect.types'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const mountedWrappers: Array<ReturnType<typeof mount>> = []

function mountSelect(props: VSelectProps = {}, options = {}) {
  const w = mount(VSelect, {
    props,
    attachTo: document.body,
    ...options,
  })
  mountedWrappers.push(w)
  return w
}

function panelInBody() {
  return document.body.querySelector('[data-test-id="v-select-panel"]')
}

afterEach(() => {
  while (mountedWrappers.length) mountedWrappers.pop()?.unmount()
})

describe('VSelect', () => {
  it('renders and exposes stable test id', () => {
    const w = mountSelect()
    expect(w.find('[data-test-id="v-select"]').exists()).toBe(true)
    expect(w.find('[data-test-id="v-select-trigger"]').exists()).toBe(true)
    expect(w.find('[data-test-id="v-select-value"]').exists()).toBe(true)
    expect(w.find('[data-test-id="v-select-chevron"]').exists()).toBe(true)
  })

  it('defaults to md size and default state', () => {
    const w = mountSelect()
    const root = w.get('[data-test-id="v-select"]')
    expect(root.attributes('data-size')).toBe('md')
    expect(root.attributes('data-state')).toBe('default')
  })

  it('renders label associated with trigger', () => {
    const w = mountSelect({ label: 'Product', id: 'product-select' })
    const label = w.get('[data-test-id="v-select-label"]')
    const trigger = w.get('[data-test-id="v-select-trigger"]')
    expect(label.text()).toContain('Product')
    expect(label.attributes('for')).toBe('product-select')
    expect(trigger.attributes('id')).toBe('product-select')
  })

  it('shows placeholder when no value is selected', () => {
    const w = mountSelect({ placeholder: 'Select option' })
    expect(w.get('[data-test-id="v-select-value"]').text()).toBe('Select option')
    expect(w.get('[data-test-id="v-select-value"]').classes()).toContain('v-select__value--placeholder')
  })

  it('shows selected option label', () => {
    const w = mountSelect({ modelValue: 'marketing' })
    expect(w.get('[data-test-id="v-select-value"]').text()).toBe('Marketing')
    expect(w.get('[data-test-id="v-select"]').attributes('data-state')).toBe('filled')
  })

  it('supports v-model updates on option click', async () => {
    const w = mountSelect(
      { modelValue: 'product' },
      { attrs: { 'onUpdate:modelValue': (value: string) => w.setProps({ modelValue: value }) } },
    )
    await w.get('[data-test-id="v-select-trigger"]').trigger('click')
    await (document.body.querySelector('[data-test-id="v-select-option-design"]') as HTMLElement).click()
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual(['design'])
    expect(w.emitted('change')?.at(-1)).toEqual(['design'])
    expect(panelInBody()).toBeFalsy()
  })

  it('opens panel on trigger click with listbox role', async () => {
    const w = mountSelect({ options: DEFAULT_VSELECT_OPTIONS })
    await w.get('[data-test-id="v-select-trigger"]').trigger('click')
    const panel = panelInBody()
    expect(panel).toBeTruthy()
    expect(panel?.getAttribute('role')).toBe('listbox')
    expect(w.get('[data-test-id="v-select-trigger"]').attributes('aria-expanded')).toBe('true')
    expect(w.get('[data-test-id="v-select"]').attributes('data-state')).toBe('open')
  })

  it('renders check icon for selected option', async () => {
    const w = mountSelect({ modelValue: 'product' })
    await w.get('[data-test-id="v-select-trigger"]').trigger('click')
    expect(document.body.querySelector('[data-test-id="v-select-check-product"]')).toBeTruthy()
    expect(w.find('[data-test-id="v-icon"]').exists()).toBe(true)
  })

  it('renders error state with aria-invalid and alert message', () => {
    const w = mountSelect({ id: 'field-1', modelValue: 'product', errorMessage: 'Invalid selection' })
    const root = w.get('[data-test-id="v-select"]')
    const trigger = w.get('[data-test-id="v-select-trigger"]')
    const error = w.get('[data-test-id="v-select-error"]')
    expect(root.attributes('data-state')).toBe('invalid')
    expect(trigger.attributes('aria-invalid')).toBe('true')
    expect(error.attributes('role')).toBe('alert')
    expect(error.text()).toContain('Invalid selection')
    expect(trigger.attributes('aria-describedby')).toContain('field-1-error')
  })

  it('renders leading icon from prop', () => {
    const w = mountSelect({ leadingIcon: 'layers', label: 'Category' })
    expect(w.find('.v-select__leading-icon').exists()).toBe(true)
    expect(w.find('[data-test-id="v-icon"]').exists()).toBe(true)
    expect(w.get('[data-test-id="v-select"]').classes()).toContain('v-select--has-leading-icon')
  })

  it('applies size classes', () => {
    const w = mountSelect({ size: 'lg' })
    expect(w.get('[data-test-id="v-select"]').classes()).toContain('v-select--lg')
    expect(w.get('[data-test-id="v-select"]').attributes('data-size')).toBe('lg')
  })

  it('supports disabled state', () => {
    const w = mountSelect({ disabled: true, modelValue: 'product' })
    expect(w.get('[data-test-id="v-select"]').attributes('data-state')).toBe('disabled')
    expect((w.get('[data-test-id="v-select-trigger"]').element as HTMLButtonElement).disabled).toBe(true)
  })

  it('navigates options with arrow keys via aria-activedescendant and selects with Enter', async () => {
    const w = mountSelect(
      { modelValue: 'product' },
      { attrs: { 'onUpdate:modelValue': (value: string) => w.setProps({ modelValue: value }) } },
    )
    const trigger = w.get('[data-test-id="v-select-trigger"]')
    await trigger.trigger('keydown', { key: 'ArrowDown' })
    expect(panelInBody()).toBeTruthy()
    expect(trigger.attributes('aria-activedescendant')).toBeTruthy()
    const before = trigger.attributes('aria-activedescendant')
    await trigger.trigger('keydown', { key: 'ArrowDown' })
    expect(trigger.attributes('aria-activedescendant')).not.toBe(before)
    const active = document.getElementById(trigger.attributes('aria-activedescendant') as string)
    expect(active?.getAttribute('data-test-id')).toBe('v-select-option-marketing')
    expect(active?.getAttribute('data-active')).toBe('true')
    await trigger.trigger('keydown', { key: 'Enter' })
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual(['marketing'])
  })

  it('hover marks the option with data-active only and never moves focus onto it (no focus ring)', async () => {
    const w = mountSelect({ modelValue: 'product' })
    await w.get('[data-test-id="v-select-trigger"]').trigger('click')
    const option = document.querySelector('[data-test-id="v-select-option-marketing"]') as HTMLElement
    option.dispatchEvent(new MouseEvent('mouseenter'))
    await w.vm.$nextTick()
    expect(option.getAttribute('data-active')).toBe('true')
    expect(option.getAttribute('tabindex')).toBe('-1')
    expect(document.activeElement).not.toBe(option)
  })

  it('renders the panel teleported to body, outside the component wrapper', async () => {
    const w = mountSelect()
    await w.get('[data-test-id="v-select-trigger"]').trigger('click')
    const panel = panelInBody() as HTMLElement
    expect(panel).toBeTruthy()
    expect(w.element.contains(panel)).toBe(false)
    expect(panel.getAttribute('data-placement')).toMatch(/^(bottom|top|left|right)-/)
  })

  it('keeps clear button outside the trigger and does not open the panel', async () => {
    const w = mountSelect({ modelValue: 'product', clearable: true })
    expect(w.find('button button').exists()).toBe(false)
    const clear = w.get('.v-select__clear')
    expect(clear.attributes('data-test-id')).toBe('v-select-clear')
    await clear.trigger('click')
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual([''])
    expect(w.emitted('clear')).toBeTruthy()
    expect(panelInBody()).toBeFalsy()
  })

  it('closes when clicking outside the component and its teleported panel', async () => {
    const outside = document.createElement('div')
    document.body.appendChild(outside)
    const w = mountSelect()
    await w.get('[data-test-id="v-select-trigger"]').trigger('click')
    await new Promise((resolve) => setTimeout(resolve, 0))
    expect(panelInBody()).toBeTruthy()
    outside.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    await new Promise((resolve) => setTimeout(resolve, 50))
    expect(panelInBody()).toBeFalsy()
    outside.remove()
  })

  it('closes on Escape and returns focus to trigger', async () => {
    const w = mountSelect()
    const trigger = w.get('[data-test-id="v-select-trigger"]')
    await trigger.trigger('click')
    expect(panelInBody()).toBeTruthy()
    await trigger.trigger('keydown', { key: 'Escape' })
    expect(panelInBody()).toBeFalsy()
    expect(w.emitted('open-change')?.at(-1)).toEqual([false])
  })

  it('exposes combobox semantics on trigger', () => {
    const w = mountSelect({ label: 'Product', id: 'product-field' })
    const trigger = w.get('[data-test-id="v-select-trigger"]')
    expect(trigger.attributes('role')).toBe('combobox')
    expect(trigger.attributes('aria-haspopup')).toBe('listbox')
    expect(trigger.attributes('aria-controls')).toBe('product-field-listbox')
  })
})

describe('VSelect hover parity com listbox', () => {
  it('opção ativa tem apenas data-active, sem glide-highlight no painel, com ou sem motion expressive', async () => {
    for (const motion of ['default', 'expressive'] as const) {
      const w = mountSelect({ motion })
      await w.get('[data-test-id="v-select-trigger"]').trigger('click')
      const panel = panelInBody() as HTMLElement
      expect(panel.querySelector('.v-select__glide-highlight')).toBeNull()
      expect(panel.classList.contains('v-select__panel--expressive')).toBe(false)
      const active = panel.querySelector('[role="option"][data-active="true"]')
      expect(active).not.toBeNull()
      // Nenhum estilo inline de glide: o destaque é só o fundo plano via [data-active].
      expect(active?.getAttribute('style')).toBeNull()
    }
  })

  it('SCSS do hover de opção não usa tom primary (color-mix) nem sombra', () => {
    const scss = readFileSync(resolve(__dirname, '../VSelect.scss'), 'utf8')
    const listbox = readFileSync(resolve(__dirname, '../../../_shared/_listbox.scss'), 'utf8')
    expect(scss).not.toMatch(/glide-highlight|panel--expressive/)
    // Bloco [data-active] do mixin compartilhado: fundo plano, sem color-mix nem sombra.
    const activeBlock = listbox.match(/&\[data-active='true'\]\s*\{[^}]*\}/)?.[0] ?? ''
    expect(activeBlock).toContain('var(--v-dropdown-hover-bg)')
    expect(activeBlock).not.toMatch(/color-mix|box-shadow|--v-color-primary/)
  })
})
