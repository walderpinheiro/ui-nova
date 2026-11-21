import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import * as sass from 'sass'
import VSpinner from '../VSpinner.vue'

const scssSource = readFileSync(resolve(__dirname, '../VSpinner.scss'), 'utf8')
const tokensSource = readFileSync(resolve(__dirname, '../../../../tokens/_tokens.scss'), 'utf8')

/** Converte um valor de duração CSS ("700ms", "0.7s") para milissegundos. */
function toMs(value: string): number {
  const m = /^([\d.]+)(ms|s)$/.exec(value.trim())
  if (!m) throw new Error(`duração não reconhecida: ${value}`)
  return m[2] === 's' ? Number(m[1]) * 1000 : Number(m[1])
}

describe('VSpinner', () => {
  it('applies the xs size class', () => {
    const w = mount(VSpinner, { props: { size: 'xs' } })
    expect(w.get('[data-test-id="v-spinner"]').classes()).toContain('v-spinner--xs')
    expect(w.get('[data-test-id="v-spinner"]').attributes('data-size')).toBe('xs')
  })
  it('maps xs to the --v-spinner-size-xs token (valor atual: 12px)', () => {
    expect(scssSource).toMatch(/&--xs \{\s*--v-spinner-size: var\(--v-spinner-size-xs\);/)
    expect(tokensSource).toMatch(/\$v-spinner-size-xs: \$v-space-3;/)
    expect(tokensSource).toMatch(/--v-spinner-size-xs: #\{\$v-spinner-size-xs\};/)
  })
  it('inheritColor adds the currentColor modifier class', () => {
    const w = mount(VSpinner, { props: { inheritColor: true } })
    expect(w.get('[data-test-id="v-spinner"]').classes()).toContain('v-spinner--inherit-color')
    expect(scssSource).toMatch(/&--inherit-color \{[^}]*currentColor/)
  })
  it('label="" keeps role=status and exposes non-empty accessible text', () => {
    const w = mount(VSpinner, { props: { label: '' } })
    const root = w.get('[data-test-id="v-spinner"]')
    expect(root.attributes('role')).toBe('status')
    expect(root.attributes('aria-hidden')).toBeUndefined()
    expect(root.attributes('aria-label')).toBe('Loading')
    expect(w.get('[data-test-id="v-spinner-sr-label"]').text()).toBe('Loading')
    expect(w.find('[data-test-id="v-spinner-label"]').exists()).toBe(false)
  })
  it('label="" text is visually hidden, not rendered as visible label', () => {
    const w = mount(VSpinner, { props: { label: '' } })
    expect(w.get('[data-test-id="v-spinner-sr-label"]').classes()).toContain('v-spinner__sr-only')
    expect(scssSource).toMatch(/&__sr-only \{[^}]*clip: rect\(0, 0, 0, 0\)/)
  })
  it('decorative sets aria-hidden and drops role', () => {
    const w = mount(VSpinner, { props: { decorative: true } })
    const root = w.get('[data-test-id="v-spinner"]')
    expect(root.attributes('aria-hidden')).toBe('true')
    expect(root.attributes('role')).toBeUndefined()
    expect(root.attributes('aria-live')).toBeUndefined()
    expect(w.find('[data-test-id="v-spinner-sr-label"]').exists()).toBe(false)
  })
  it('decorative with a visible label hides the whole indicator from AT', () => {
    const w = mount(VSpinner, { props: { decorative: true, label: 'Salvando' } })
    const root = w.get('[data-test-id="v-spinner"]')
    expect(root.attributes('aria-hidden')).toBe('true')
    expect(root.attributes('role')).toBeUndefined()
    expect(w.get('[data-test-id="v-spinner-label"]').text()).toBe('Salvando')
  })
  it('decorative defaults to false (role=status announced)', () => {
    const w = mount(VSpinner)
    expect(w.get('[data-test-id="v-spinner"]').attributes('role')).toBe('status')
  })
  it('reduced-motion never makes the spin faster than the normal duration', () => {
    const compiled = sass.compile(resolve(__dirname, '../../../../tokens/tokens.scss')).css
    const reducedIdx = compiled.indexOf('@media (prefers-reduced-motion: reduce)')
    expect(reducedIdx).toBeGreaterThan(-1)
    const normalMatch = [...compiled.slice(0, reducedIdx).matchAll(/--v-motion-spin-duration:\s*([^;]+);/g)].pop()
    const reducedMatch = /--v-motion-spin-duration:\s*([^;]+);/.exec(compiled.slice(reducedIdx))
    expect(normalMatch).toBeDefined()
    expect(reducedMatch).not.toBeNull()
    const normalMs = toMs(normalMatch![1])
    const reducedMs = toMs(reducedMatch![1])
    expect(reducedMs).toBeGreaterThanOrEqual(normalMs)
  })
  it('dots derive their duration from the spin token (double, original speed)', () => {
    expect(scssSource).toMatch(/--v-spinner-dots-duration: calc\(var\(--v-motion-spin-duration\) \* 2\);/)
    expect(scssSource).toMatch(/animation: v-spinner-dot var\(--v-spinner-dots-duration\)/)
  })
  it('stays announced when a label is provided', () => {
    const w = mount(VSpinner, { props: { label: 'Loading data' } })
    expect(w.get('[data-test-id="v-spinner"]').attributes('aria-hidden')).toBeUndefined()
  })
  it('uses motion tokens instead of literal durations in the stylesheet', () => {
    const withoutReducedMotion = scssSource.replace(/@media \(prefers-reduced-motion: reduce\)[\s\S]*?\n\}\n/, '')
    expect(withoutReducedMotion).not.toMatch(/\b\d+(\.\d+)?m?s\b(?!\w)/)
    expect(scssSource).toContain('var(--v-motion-spin-duration)')
  })
  it('does not stop the animation under prefers-reduced-motion', () => {
    const reducedBlocks = [...scssSource.matchAll(/@media \(prefers-reduced-motion: reduce\)\s*\{[\s\S]*?\n\}\n/g)].map((m) => m[0])
    for (const block of reducedBlocks) {
      expect(block).not.toMatch(/animation(-name)?\s*:\s*none/)
      expect(block).not.toMatch(/!important/)
    }
    expect(scssSource).not.toMatch(/animation(-name)?\s*:\s*none/)
  })
  it('renders and exposes stable test id', () => { const w = mount(VSpinner); expect(w.find('[data-test-id="v-spinner"]').exists()).toBe(true) })
  it('supports disabled state', () => { const w = mount(VSpinner, { props: { disabled: true } }); expect(w.get('[data-test-id="v-spinner"]').attributes('aria-disabled')).toBe('true') })
  it('applies color class and data attribute', () => {
    const w = mount(VSpinner, { props: { color: 'default' } })
    const root = w.get('[data-test-id="v-spinner"]')
    expect(root.classes()).toContain('v-spinner--color-default')
    expect(root.attributes('data-color')).toBe('default')
  })
  it('falls back to circular variant for invalid style values', () => {
    const w = mount(VSpinner, { props: { variant: 'primary' as never } })
    expect(w.get('[data-test-id="v-spinner"]').attributes('data-variant')).toBe('circular')
  })
})
