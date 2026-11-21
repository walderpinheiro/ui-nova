/**
 * @vitest-environment jsdom
 */
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import VFileUpload from '../VFileUpload.vue'
import { VButton } from '../../VButton'

describe('VFileUpload', () => {
  it('renders dropzone by default', () => {
    const w = mount(VFileUpload)
    expect(w.get('[data-test-id="file-upload"]').attributes('data-variant')).toBe('dropzone')
    expect(w.find('[data-test-id="file-upload-dropzone"]').exists()).toBe(true)
  })

  it('renders button trigger variant', () => {
    const w = mount(VFileUpload, { props: { variant: 'button' } })
    expect(w.find('[data-test-id="file-upload-button-trigger"]').exists()).toBe(true)
  })

  it('renders hidden native input', () => {
    const w = mount(VFileUpload)
    expect(w.find('[data-test-id="file-upload-input"]').exists()).toBe(true)
  })

  it('uses VIcon in dropzone', () => {
    const w = mount(VFileUpload)
    expect(w.find('[data-test-id="file-upload-icon"] [data-test-id="v-icon"]').exists()).toBe(true)
  })

  it('supports disabled state', () => {
    const w = mount(VFileUpload, { props: { disabled: true } })
    expect(w.get('[data-test-id="file-upload"]').attributes('data-state')).toBe('disabled')
  })

  it('uses VButton for the image variant trigger', () => {
    const w = mount(VFileUpload, { props: { variant: 'image' } })
    expect(w.findComponent(VButton).exists()).toBe(true)
    expect(w.findAllComponents(VButton)).toHaveLength(w.findAll('[data-test-id="file-upload-image-preview"] button').length)
  })

  it('uses VButton for the button variant trigger', () => {
    const w = mount(VFileUpload, { props: { variant: 'button' } })
    expect(w.findComponent(VButton).exists()).toBe(true)
  })

  it('renders no native button in the dropzone variant', () => {
    const w = mount(VFileUpload)
    expect(w.find('button').exists()).toBe(false)
  })

  it('renders VProgress with aria-valuenow while an item is uploading', async () => {
    const file = new File(['x'], 'report.pdf', { type: 'application/pdf' })
    const w = mount(VFileUpload, { props: { modelValue: [file] } })
    // Itens são derivados de modelValue no setup; o estado de upload é alterado direto no item.
    const items = (w.vm as unknown as { items: Array<{ status: string; progress: number }> }).items
    expect(w.find('[data-test-id="file-upload-progress-bar"]').exists()).toBe(false)

    items[0].status = 'uploading'
    items[0].progress = 0
    await nextTick()
    const bar = () => w.get('[data-test-id="file-upload-progress-bar"] [role="progressbar"]')
    expect(bar().attributes('aria-valuenow')).toBe('0')

    items[0].progress = 54
    await nextTick()
    expect(bar().attributes('aria-valuenow')).toBe('54')

    items[0].progress = 100
    items[0].status = 'complete'
    await nextTick()
    expect(w.find('[data-test-id="file-upload-progress-bar"]').exists()).toBe(false)
    expect(w.find('[data-test-id="file-upload-status-complete"]').exists()).toBe(true)
  })
})
