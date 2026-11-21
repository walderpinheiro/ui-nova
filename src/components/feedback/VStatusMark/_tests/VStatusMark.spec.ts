import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import VStatusMark from '../VStatusMark.vue'

const scssSource = readFileSync(resolve(__dirname, '../VStatusMark.scss'), 'utf8')

describe('VStatusMark', () => {
  it('renders the running ring as a decorative VSpinner (ring variant)', () => {
    const w = mount(VStatusMark, { props: { state: 'running', label: 'Executando' } })
    const spinner = w.get('[data-test-id="v-spinner"]')
    expect(spinner.classes()).toContain('v-status-mark__spinner')
    expect(spinner.classes()).toContain('v-spinner--ring')
    expect(spinner.attributes('aria-hidden')).toBe('true')
    expect(spinner.attributes('role')).toBeUndefined()
    expect(w.find('[data-test-id="v-spinner-label"]').exists()).toBe(false)
    expect(w.get('[data-test-id="v-status-mark-label"]').text()).toBe('Executando')
  })

  it('does not render the spinner for non-running states', () => {
    for (const state of ['idle', 'success', 'error'] as const) {
      const w = mount(VStatusMark, { props: { state } })
      expect(w.find('[data-test-id="v-spinner"]').exists()).toBe(false)
    }
  })

  it('keeps the status role on the root', () => {
    const w = mount(VStatusMark, { props: { state: 'running' } })
    expect(w.get('[data-test-id="v-status-mark"]').attributes('role')).toBe('status')
  })

  it('has no own spin keyframes (the ring comes from VSpinner)', () => {
    expect(scssSource).not.toMatch(/@keyframes\s+[\w-]*spin/)
  })

  it('does not override VSpinner reduced-motion (slower spin comes from tokens)', () => {
    expect(scssSource).not.toMatch(/\.v-status-mark__spinner[^{]*\{[^}]*animation:\s*none/)
  })
})
