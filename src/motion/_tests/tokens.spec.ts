/**
 * @vitest-environment jsdom
 */
import { afterEach, describe, expect, it, vi } from 'vitest'
import * as sass from 'sass'
import { resolve } from 'node:path'
import {
  V_MOTION_DISTANCE,
  V_MOTION_DURATION,
  V_MOTION_EASING,
  vMotionDuration,
  vPrefersReducedMotion,
} from '../tokens'

const css = sass.compile(resolve(__dirname, '../../tokens/tokens.scss')).css.replace(/\/\*[\s\S]*?\*\//g, '')

function rootDecls(): Map<string, string> {
  const match = css.match(/:root\s*\{([\s\S]*?)\}/)
  const map = new Map<string, string>()
  if (!match) return map
  for (const decl of match[1].split(';')) {
    const idx = decl.indexOf(':')
    if (idx < 0) continue
    map.set(decl.slice(0, idx).trim(), decl.slice(idx + 1).trim())
  }
  return map
}

describe('motion tokens', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('espelha as durações, curvas e distâncias do CSS', () => {
    const root = rootDecls()
    expect(root.get('--v-motion-press')).toBe(`${V_MOTION_DURATION.press}ms`)
    expect(root.get('--v-motion-hover')).toBe(`${V_MOTION_DURATION.hover}ms`)
    expect(root.get('--v-motion-normal')).toBe(`${V_MOTION_DURATION.ui}ms`)
    expect(root.get('--v-motion-feedback')).toBe(`${V_MOTION_DURATION.ui}ms`)
    expect(root.get('--v-motion-enter')).toBe(`${V_MOTION_DURATION.enter}ms`)
    expect(root.get('--v-motion-exit')).toBe(`${V_MOTION_DURATION.exit}ms`)
    expect(root.get('--v-motion-layout')).toBe(`${V_MOTION_DURATION.layout}ms`)
    expect(root.get('--v-motion-emphasis')).toBe(`${V_MOTION_DURATION.emphasis}ms`)
    expect(root.get('--v-ease-out')).toBe(V_MOTION_EASING.out)
    expect(root.get('--v-ease-in')).toBe(V_MOTION_EASING.in)
    expect(root.get('--v-ease-in-out')).toBe(V_MOTION_EASING.inOut)
    expect(root.get('--v-ease-spring')).toBe(V_MOTION_EASING.spring)
    expect(root.get('--v-overlay-offset')).toBe(`${V_MOTION_DISTANCE.rise}px`)
    expect(root.get('--v-overlay-scale-from')).toBe(String(V_MOTION_DISTANCE.scaleFrom))
    expect(root.get('--v-state-press-scale')).toBe(String(V_MOTION_DISTANCE.pressScale))
    expect(root.get('--v-motion-stagger-tight')).toBe(`${V_MOTION_DISTANCE.stagger}ms`)
  })

  it('a saída é mais rápida que a entrada e tudo fica entre 100 e 300ms', () => {
    expect(V_MOTION_DURATION.exit).toBeLessThan(V_MOTION_DURATION.enter)
    for (const value of Object.values(V_MOTION_DURATION)) {
      expect(value).toBeGreaterThanOrEqual(100)
      expect(value).toBeLessThanOrEqual(300)
    }
  })

  it('vPrefersReducedMotion é falso sem matchMedia e verdadeiro quando o sistema pede', () => {
    expect(vPrefersReducedMotion()).toBe(false)
    vi.stubGlobal('matchMedia', (query: string) => ({
      matches: query.includes('prefers-reduced-motion'),
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
    }))
    expect(vPrefersReducedMotion()).toBe(true)
    expect(vMotionDuration('enter')).toBe(0)
  })

  it('vMotionDuration devolve a duração nominal quando o movimento é permitido', () => {
    vi.stubGlobal('matchMedia', () => ({
      matches: false,
      media: '',
      addEventListener: () => {},
      removeEventListener: () => {},
    }))
    expect(vMotionDuration('hover')).toBe(150)
  })
})

describe('tokens de tinta', () => {
  it('usa a escala zinc no tema claro e texto branco sobre a primária', () => {
    const root = rootDecls()
    expect(root.get('--v-color-primary-500')).toBe('#3f3f46')
    expect(root.get('--v-color-primary-600')).toBe('#27272a')
    expect(root.get('--v-color-on-primary')).toBe('#ffffff')
    expect(root.get('--v-color-primary')).toBe('var(--v-color-primary-600)')
    expect(root.get('--v-button-bg')).toBe('var(--v-color-primary-600)')
    expect(root.get('--v-button-text')).toBe('var(--v-color-on-primary)')
  })

  it('inverte a escala e o texto sobre a primária no tema escuro', () => {
    expect(css).toContain('--v-color-primary-600: #f4f4f5')
    expect(css).toContain('--v-color-on-primary: #18181b')
    expect(css).toMatch(/\[data-theme=['"]?dark['"]?\]|\.v-theme-dark/)
  })
})
