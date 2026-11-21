/**
 * @vitest-environment jsdom
 */
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import VKbd from '../VKbd.vue'
import { mountVKbd, normalizeKbdKeys, normalizeKbdSteps } from '../mountVKbd'

describe('VKbd mount helpers', () => {
  it('splits combo strings on +', () => {
    expect(normalizeKbdKeys('Ctrl+K')).toEqual(['Ctrl', 'K'])
    expect(normalizeKbdKeys('+')).toEqual(['+'])
    expect(normalizeKbdKeys(['⌘', 'K'])).toEqual(['⌘', 'K'])
    expect(normalizeKbdKeys(undefined)).toEqual([])
  })

  it('splits sequences on whitespace into combination steps', () => {
    expect(normalizeKbdSteps('g i')).toEqual([['g'], ['i']])
    expect(normalizeKbdSteps('Ctrl + K  g')).toEqual([['Ctrl', 'K'], ['g']])
    expect(normalizeKbdSteps('Ctrl+K')).toEqual([['Ctrl', 'K']])
    expect(normalizeKbdKeys('g i')).toEqual(['g', 'i'])
  })

  it('defaults to the sm size', () => {
    expect(mountVKbd({}).size).toBe('sm')
    expect(mountVKbd({ size: 'md' }).size).toBe('md')
  })
})

describe('VKbd', () => {
  it('renders one key element per key of a combo string', () => {
    const w = mount(VKbd, { props: { keys: 'Ctrl+K' } })
    const root = w.get('[data-test-id="v-kbd"]')
    expect(root.element.tagName).toBe('KBD')
    expect(root.classes()).toContain('v-kbd--sm')
    const keys = w.findAll('.v-kbd__key')
    expect(keys).toHaveLength(2)
    expect(keys[0].text()).toBe('Ctrl')
    expect(keys[1].text()).toBe('K')
  })

  it('renders a sequence as one kbd per key with a gap between steps', () => {
    const w = mount(VKbd, { props: { keys: 'g i' } })
    const keys = w.findAll('.v-kbd__key')
    expect(keys).toHaveLength(2)
    expect(keys[0].text()).toBe('g')
    expect(keys[1].text()).toBe('i')
    expect(w.find('.v-kbd__sep').exists()).toBe(false)
    expect(w.get('.v-kbd__step-gap').attributes('aria-hidden')).toBe('true')
  })

  it('marks the visual separator as decorative', () => {
    const w = mount(VKbd, { props: { keys: ['⌘', 'K'] } })
    const sep = w.get('.v-kbd__sep')
    expect(sep.attributes('aria-hidden')).toBe('true')
    expect(w.findAll('.v-kbd__key')).toHaveLength(2)
  })

  it('renders the default slot when no keys are given', () => {
    const w = mount(VKbd, { slots: { default: 'Esc' } })
    const keys = w.findAll('.v-kbd__key')
    expect(keys).toHaveLength(1)
    expect(keys[0].text()).toBe('Esc')
    expect(w.find('.v-kbd__sep').exists()).toBe(false)
  })

  it('applies the md size class', () => {
    const w = mount(VKbd, { props: { keys: 'Shift', size: 'md' } })
    expect(w.get('[data-test-id="v-kbd"]').classes()).toContain('v-kbd--md')
  })
})
