import { describe, it, expect } from 'vitest'
import * as sass from 'sass'
import { resolve } from 'node:path'

const css = sass
  .compile(resolve(__dirname, '../tokens.scss'))
  .css.replace(/\/\*[\s\S]*?\*\//g, '')

interface Rule {
  prelude: string
  body: string
}

/** Parser mínimo para regras de primeiro nível (com aninhamento via body). */
function rulesIn(src: string): Rule[] {
  const out: Rule[] = []
  let i = 0
  while (i < src.length) {
    const open = src.indexOf('{', i)
    if (open < 0) break
    const prelude = src.slice(i, open).trim()
    let depth = 1
    let j = open + 1
    while (j < src.length && depth > 0) {
      if (src[j] === '{') depth++
      else if (src[j] === '}') depth--
      j++
    }
    out.push({ prelude, body: src.slice(open + 1, j - 1) })
    i = j
  }
  return out
}

function declarations(body: string): Map<string, string> {
  const map = new Map<string, string>()
  for (const decl of body.split(';')) {
    const idx = decl.indexOf(':')
    if (idx < 0) continue
    map.set(decl.slice(0, idx).trim(), decl.slice(idx + 1).trim())
  }
  return map
}

const top = rulesIn(css)
const reducedIdx = top.findIndex(
  (r) => r.prelude === '@media (prefers-reduced-motion: reduce)',
)
const reduced = top[reducedIdx]
const reducedRules = reduced ? rulesIn(reduced.body) : []
const reducedTheme = reducedRules.find(
  (r) => r.prelude.includes('[data-theme') && r.prelude.includes('.v-theme-dark'),
)
const reducedDecls = reducedTheme ? declarations(reducedTheme.body) : new Map()
const root = top.find((r) => r.prelude === ':root')
const rootDecls = root ? declarations(root.body) : new Map()

describe('tokens: reduced motion e tokens compartilhados', () => {
  it('(a) @media reduced-motion cobre :root e seletores de tema', () => {
    expect(reduced).toBeDefined()
    expect(reducedTheme).toBeDefined()
    expect(reducedTheme!.prelude).toContain('[data-theme]')
    expect(reducedTheme!.prelude).toContain('.v-theme-dark')
  })

  it('(b) dentro da regra reduzida, durações e escalas zeram', () => {
    expect(reducedDecls.get('--v-motion-press')).toBe('0ms')
    expect(reducedDecls.get('--v-motion-emphasis')).toBe('0ms')
    expect(reducedDecls.get('--v-state-press-scale')).toBe('1')
    expect(reducedDecls.get('--v-overlay-motion-open')).toBe('0ms')
    expect(reducedDecls.get('--v-tabs-motion-item')).toBe('0ms')
  })

  it('(b2) spinner continua girando (duração lenta, não zero)', () => {
    expect(reducedDecls.get('--v-motion-spin-duration')).toBe('1600ms')
  })

  it('(c) :root define os tokens novos', () => {
    expect(root).toBeDefined()
    for (const name of [
      '--v-motion-emphasis',
      '--v-overlay-motion-open',
      '--v-font-family-mono',
      '--v-card-hover-shadow',
      '--v-widget-header-bg',
    ]) {
      expect(rootDecls.has(name), name).toBe(true)
    }
  })

  it('(d) regra reduzida vem depois dos blocos de tema (cascata)', () => {
    const darkIdx = Math.max(
      ...top.map((r, i) => (i < reducedIdx && r.prelude.includes('.v-theme-dark') ? i : -1)),
    )
    expect(darkIdx).toBeGreaterThanOrEqual(0)
    expect(reducedIdx).toBeGreaterThan(darkIdx)
  })
})
