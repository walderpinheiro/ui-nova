/**
 * @vitest-environment jsdom
 */
import { describe, expect, it } from 'vitest'
import {
  onCollapseAfterLeave,
  onCollapseBeforeLeave,
  onCollapseLeave,
  onExpandAfterEnter,
  onExpandEnter,
} from '../collapseTransition'
import { pinLeaving } from '../pinLeaving'

function box(height = 40) {
  const el = document.createElement('div')
  Object.defineProperty(el, 'offsetHeight', { configurable: true, value: height })
  Object.defineProperty(el, 'offsetLeft', { configurable: true, value: 12 })
  Object.defineProperty(el, 'offsetTop', { configurable: true, value: 8 })
  Object.defineProperty(el, 'offsetWidth', { configurable: true, value: 96 })
  return el
}

describe('collapseTransition', () => {
  it('fixa a altura e recolhe padding, margem e borda na saída', () => {
    const el = box(48)
    onCollapseBeforeLeave(el)
    expect(el.style.height).toBe('48px')
    expect(el.style.overflow).toBe('hidden')
    onCollapseLeave(el)
    expect(el.style.height).toBe('0px')
    expect(el.style.paddingTop).toBe('0px')
    expect(el.style.marginBottom).toBe('0px')
    expect(el.style.borderTopWidth).toBe('0px')
    onCollapseAfterLeave(el)
    expect(el.style.height).toBe('')
    expect(el.style.overflow).toBe('')
    expect(el.style.paddingTop).toBe('')
  })

  it('abre da altura zero até a altura natural', () => {
    const el = box(32)
    onExpandEnter(el)
    expect(el.style.height).toBe('32px')
    onExpandAfterEnter(el)
    expect(el.style.height).toBe('')
    expect(el.style.overflow).toBe('')
  })
})

describe('pinLeaving', () => {
  it('congela a caixa do item que sai', () => {
    const el = box()
    pinLeaving(el)
    expect(el.style.left).toBe('12px')
    expect(el.style.top).toBe('8px')
    expect(el.style.width).toBe('96px')
  })
})
