/**
 * @vitest-environment jsdom
 */
import { afterEach, describe, expect, it } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import VColorPicker from '../VColorPicker.vue'

// O painel é teleportado para o body: consultas de conteúdo do popover usam `document`, não o wrapper.
const mounted: VueWrapper[] = []
const mountAttached = (options: Parameters<typeof mount>[1] = {}) => {
  const w = mount(VColorPicker, { ...options, attachTo: document.body })
  mounted.push(w)
  return w
}

afterEach(() => {
  while (mounted.length) mounted.pop()?.unmount()
})

describe('VColorPicker', () => {
  it('renders root test id and defaults', () => {
    const w = mount(VColorPicker)
    const root = w.get('[data-test-id="v-color-picker"]')
    expect(root.attributes('data-size')).toBe('md')
    expect(root.attributes('data-variant')).toBe('popover')
  })

  it('renders trigger swatch', () => {
    const w = mount(VColorPicker, { props: { modelValue: '#6366F1' } })
    expect(w.find('[data-test-id="v-color-picker-trigger"]').exists()).toBe(true)
  })

  it('emits update on inline swatch click', async () => {
    const w = mount(VColorPicker, {
      props: {
        variant: 'preset',
        presets: ['#6366F1', '#EC4899'],
      },
    })
    const swatches = w.findAll('[data-test-id^="v-color-picker-preset-"]')
    await swatches[1]?.trigger('click')
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual(['#EC4899'])
  })

  it('uses VIcon for check and chevron', () => {
    const w = mount(VColorPicker, { props: { selected: true } })
    expect(w.find('[data-test-id="v-icon"]').exists()).toBe(true)
  })

  it('teleports the popover to body and uses VSlider for hue and alpha tracks', async () => {
    const w = mountAttached({ props: { showAlpha: true } })
    await w.get('[data-test-id="v-color-picker-trigger"]').trigger('click')
    expect(w.find('[data-test-id="v-color-picker-popover"]').exists()).toBe(false)
    const popover = document.body.querySelector('[data-test-id="v-color-picker-popover"]')
    expect(popover).not.toBeNull()
    expect(popover?.querySelector('[data-test-id="v-color-picker-hue"]')).not.toBeNull()
    expect(popover?.querySelector('[data-test-id="v-color-picker-opacity"]')).not.toBeNull()
  })

  it('uses VSelect for opacity and VTextInput for hex inside the teleported popover', async () => {
    const w = mountAttached({ props: { showAlpha: true } })
    await w.get('[data-test-id="v-color-picker-trigger"]').trigger('click')
    const popover = document.body.querySelector('[data-test-id="v-color-picker-popover"]')
    expect(popover?.querySelector('select')).toBeNull()
    expect(popover?.querySelector('[data-test-id="v-color-picker-alpha-select"]')).not.toBeNull()
    expect(popover?.querySelector('[data-test-id="v-color-picker-hex-input"]')).not.toBeNull()
  })

  it('closes on outside mousedown and keeps open on mousedown inside the panel', async () => {
    const w = mountAttached({ props: { modelValue: '#6366F1' } })
    await w.get('[data-test-id="v-color-picker-trigger"]').trigger('click')
    const popover = document.body.querySelector('[data-test-id="v-color-picker-popover"]') as HTMLElement
    expect(popover).not.toBeNull()

    popover.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    expect(w.emitted('open-change')?.at(-1)).toEqual([true])

    document.body.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    expect(w.emitted('open-change')?.at(-1)).toEqual([false])
  })

  it('supports disabled state', () => {
    const w = mount(VColorPicker, { props: { disabled: true } })
    expect(w.get('[data-test-id="v-color-picker"]').attributes('data-state')).toBe('disabled')
  })
  it('draws the alpha checker with a token (no hex) on the trigger and the preview', async () => {
    const w = mountAttached({ props: { modelValue: '#6366F1' } })
    await w.get('[data-test-id="v-color-picker-trigger"]').trigger('click')
    const popover = document.body.querySelector('[data-test-id="v-color-picker-popover"]') as HTMLElement
    const triggerChecker = w.get('[data-test-id="v-color-picker-trigger"] .v-color-picker__trigger-checker').attributes('style') ?? ''
    const previewChecker = popover.querySelector('[data-test-id="v-color-picker-preview"] .v-color-picker__trigger-checker')
    expect(previewChecker).not.toBeNull()
    for (const style of [triggerChecker, previewChecker?.getAttribute('style') ?? '']) {
      expect(style).toContain('var(--v-color-border)')
      expect(style).not.toMatch(/#[0-9a-f]{3,6}\b/i)
    }
  })

  it('places the S/V handle with HSV semantics (pure hue sits at top-right)', async () => {
    const w = mountAttached({ props: { modelValue: '#FF0000' } })
    await w.get('[data-test-id="v-color-picker-trigger"]').trigger('click')
    const handle = document.body.querySelector('[data-test-id="v-color-picker-saturation-handle"]') as HTMLElement
    expect(handle.style.left).toBe('100%')
    expect(handle.style.top).toBe('0%')
  })

  it('maps the S/V pointer position to the color shown by the gradient', async () => {
    const w = mountAttached({ props: { modelValue: '#FF0000' } })
    await w.get('[data-test-id="v-color-picker-trigger"]').trigger('click')
    const area = document.body.querySelector('[data-test-id="v-color-picker-saturation"]') as HTMLElement
    Object.assign(area, {
      getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 100, right: 100, bottom: 100 }),
      setPointerCapture: () => {},
      releasePointerCapture: () => {},
    })
    // Canto inferior esquerdo = preto (V=0).
    area.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, clientX: 0, clientY: 100 }))
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual(['#000000'])
    // Canto superior esquerdo = branco (S=0, V=1).
    area.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, clientX: 0, clientY: 0 }))
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual(['#FFFFFF'])
    // Canto superior direito = cor pura do matiz.
    area.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, clientX: 100, clientY: 0 }))
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual(['#FF0000'])
  })
})
