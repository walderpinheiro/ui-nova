/**
 * @vitest-environment jsdom
 */
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import VSwipeRow from '../VSwipeRow.vue'
import type { VSwipeRowAction } from '../VSwipeRow.types'

const actions: VSwipeRowAction[] = [
  { key: 'archive', label: 'Arquivar' },
  { key: 'delete', label: 'Excluir', intent: 'destructive' },
]

describe('VSwipeRow', () => {
  it('renders each action as a VButton inside the actions layer', () => {
    const w = mount(VSwipeRow, { props: { actions }, slots: { default: 'Mensagem' } })
    const layer = w.get('[data-test-id="v-swipe-row-actions"]')
    const buttons = layer.findAll('button.v-button')
    expect(buttons).toHaveLength(actions.length)
    expect(w.get('[data-test-id="v-swipe-row-action-archive"]').classes()).toContain('v-swipe-row__action')
    expect(w.get('[data-test-id="v-swipe-row-action-archive"]').classes()).toContain('v-button--secondary')
    expect(w.get('[data-test-id="v-swipe-row-action-delete"]').classes()).toContain('v-button--destructive')
  })

  it('exposes an aria-label matching each action label', () => {
    const w = mount(VSwipeRow, { props: { actions }, slots: { default: 'Mensagem' } })
    expect(w.get('[data-test-id="v-swipe-row-action-archive"]').attributes('aria-label')).toBe('Arquivar')
    expect(w.get('[data-test-id="v-swipe-row-action-delete"]').attributes('aria-label')).toBe('Excluir')
  })

  it('emits action with the clicked payload', async () => {
    const w = mount(VSwipeRow, { props: { actions }, slots: { default: 'Mensagem' } })
    await w.get('[data-test-id="v-swipe-row-action-delete"]').trigger('click')
    expect(w.emitted('action')).toEqual([[actions[1]]])
  })

  it('renders no actions layer buttons when actions is empty', () => {
    const w = mount(VSwipeRow, { props: { actions: [] }, slots: { default: 'Mensagem' } })
    expect(w.findAll('button.v-button')).toHaveLength(0)
  })
})
