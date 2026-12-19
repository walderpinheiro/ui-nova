/**
 * @vitest-environment jsdom
 */
import { describe, expect, it } from 'vitest'
import {
  DEFAULT_TEMPLATE_THEME_ID,
  TEMPLATE_THEME_PRESETS,
  formatTemplateThemeCss,
  getTemplateThemeVars,
} from '../templateThemes'

describe('templateThemes', () => {
  it('expõe presets distintos com escala primary completa', () => {
    for (const preset of TEMPLATE_THEME_PRESETS) {
      expect(preset.vars['--v-color-primary']).toBeTruthy()
      expect(preset.vars['--v-color-primary-50']).toBeTruthy()
      expect(preset.vars['--v-color-primary-900']).toBeTruthy()
      expect(preset.vars['--v-color-primary']).toBe(preset.vars['--v-color-primary-600'])
      expect(preset.vars['--v-button-bg']).toBe(preset.vars['--v-color-primary-600'])
      expect(preset.vars['--v-color-on-primary']).toBe('#ffffff')
    }
  })

  it('gera CSS :root por preset', () => {
    const css = formatTemplateThemeCss('teal')
    expect(css).toContain(':root {')
    expect(css).toContain('--v-color-primary-600: #0d9488;')
    expect(css).toContain('--v-sidebar-item-active-color: #0d9488;')
    expect(css).toContain('--v-color-focus: #14b8a6;')
  })

  it('o preset padrão é a tinta da lib', () => {
    expect(DEFAULT_TEMPLATE_THEME_ID).toBe('ink')
    const vars = getTemplateThemeVars('ink')
    expect(vars['--v-color-primary-500']).toBe('#3f3f46')
    expect(vars['--v-color-primary-600']).toBe('#27272a')
  })

  it('fallback para o preset padrão quando id é inválido', () => {
    const vars = getTemplateThemeVars('desconhecido')
    expect(vars['--v-color-primary-600']).toBe(
      getTemplateThemeVars(DEFAULT_TEMPLATE_THEME_ID)['--v-color-primary-600'],
    )
  })
})
