import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const css = readFileSync(join(process.cwd(), 'landing', 'fonte', 'landing.css'), 'utf8')

describe('landing hero pointer', () => {
  it('a caixa do hero não captura o clique dos cards da direita', () => {
    expect(css).toMatch(/\.hero__copy\s*\{[^}]*pointer-events:\s*none/s)
    expect(css).toMatch(/\.hero__copy button[\s\S]*pointer-events:\s*auto/)
  })
})
