/** Suíte de segurança (plano, seções 8 e 10): payloads maliciosos ou abusivos não passam. */
import { describe, expect, it } from 'vitest'
import { createUrlPolicy, inlineMd, UI_NOVA_CATALOG_ID } from '../src'
import { flush, setup } from './helpers'

const surface = (components: any[], extra: Record<string, any> = {}) => ({
  version: '1.0',
  createSurface: { surfaceId: 's', catalogId: UI_NOVA_CATALOG_ID, components, ...extra },
})

describe('catálogo fechado', () => {
  it('componente desconhecido gera error e não monta nada', async () => {
    const t = setup()
    t.rt.process(surface([{ id: 'root', component: 'Iframe', src: 'https://evil.example' }]))
    const el = await t.mount()
    expect(t.errors.some((e) => ['VALIDATION_FAILED', 'UNKNOWN_COMPONENT_TYPE'].includes(e.error?.code))).toBe(true)
    expect(el.querySelector('iframe')).toBeNull()
  })
  it('prop fora do schema é recusada pelo validador', () => {
    const t = setup()
    t.rt.process(surface([{ id: 'root', component: 'Badge', text: 'ok', onclick: 'alert(1)' }]))
    expect(t.errors.some((e) => e.error?.code === 'VALIDATION_FAILED')).toBe(true)
  })
  it('id de componente fora do UAX #31 é recusado', () => {
    const t = setup()
    t.rt.process(surface([{ id: 'root', component: 'Column', children: ['com-hifen'] }, { id: 'com-hifen', component: 'Text', text: 'x' }]))
    expect(t.errors.length).toBeGreaterThan(0)
  })
})

describe('HTML e Markdown', () => {
  it('Text nunca interpreta HTML do agente', async () => {
    const t = setup()
    t.rt.process(surface([{ id: 'root', component: 'Text', text: '<img src=x onerror=alert(1)><script>alert(1)</script>' }]))
    const el = await t.mount()
    expect(el.querySelector('img, script')).toBeNull()
    expect(el.textContent).toContain('<script>')
  })
  it('links de Markdown passam pela política de URL', () => {
    expect(inlineMd('[ok](https://a.com)')).toContain('href="https://a.com"')
    expect(inlineMd('[x](javascript:alert(1))')).not.toContain('href')
    expect(inlineMd('[x](http://a.com)')).not.toContain('href')
    expect(inlineMd('[x](https://outro.com)', createUrlPolicy({ allow: ['https://a.com/'] }))).not.toContain('href')
  })
})

describe('política de URL', () => {
  const allow = createUrlPolicy()
  it.each([
    ['https://img.example/a.png', true],
    ['http://img.example/a.png', false],
    ['javascript:alert(1)', false],
    [' JavaScript:alert(1)', false],
    ['data:text/html;base64,PHNjcmlwdD4=', false],
    ['data:image/png;base64,iVBOR', false],
    ['//evil.example/a.png', false],
    ['', false],
  ])('%s → %s', (url, ok) => expect(allow(url)).toBe(ok))
  it('data:image/* só com allowDataImages', () => {
    expect(createUrlPolicy({ allowDataImages: true })('data:image/png;base64,iVBOR')).toBe(true)
    expect(createUrlPolicy({ allowDataImages: true })('data:image/svg+xml;base64,PHN2Zz4=')).toBe(false)
  })
  it('função do host nunca libera javascript:', () => {
    expect(createUrlPolicy(() => true)('javascript:alert(1)')).toBe(false)
  })
  it('Image com URL recusada vira fallback + error', async () => {
    const t = setup()
    t.rt.process(surface([{ id: 'root', component: 'Image', url: 'http://inseguro.example/a.png', alt: 'x' }]))
    const el = await t.mount()
    expect(el.querySelector('img')).toBeNull()
    expect(t.errors.some((e) => /política de URL/.test(e.error?.message))).toBe(true)
  })
  it('itens de navegação perdem href/to (navegação só por action)', async () => {
    const t = setup()
    t.rt.process(surface([{ id: 'root', component: 'Breadcrumb', items: [{ label: 'Início', href: 'javascript:alert(1)' }, { label: 'Fim', to: '/admin' }] }]))
    const el = await t.mount()
    expect(el.innerHTML).not.toContain('javascript:')
    expect(el.querySelector('a[href]')).toBeNull()
  })
  it('openUrl só chama o host quando a URL passa', async () => {
    const opened: string[] = []
    const t = setup({ onOpenUrl: (u) => opened.push(u) })
    t.rt.process(surface([
      { id: 'root', component: 'Row', children: ['ok', 'mau'] },
      { id: 'ok', component: 'Button', child: 't1', action: { functionCall: { call: 'openUrl', args: { url: 'https://a2ui.org' } } } },
      { id: 'mau', component: 'Button', child: 't2', action: { functionCall: { call: 'openUrl', args: { url: 'javascript:alert(1)' } } } },
      { id: 't1', component: 'Text', text: 'ok' },
      { id: 't2', component: 'Text', text: 'mau' },
    ]))
    const el = await t.mount()
    for (const b of el.querySelectorAll('button')) b.click()
    await flush()
    expect(opened).toEqual(['https://a2ui.org'])
  })
})

describe('limites anti-abuso', () => {
  it('excesso de componentes descarta a mensagem com error', () => {
    const t = setup({ limits: { maxComponents: 3 } })
    t.rt.process(surface([{ id: 'root', component: 'Column', children: ['a', 'b', 'c'] }, ...['a', 'b', 'c'].map((id) => ({ id, component: 'Text', text: id }))]))
    expect(t.rt.surfaces.s).toBeUndefined()
    expect(t.errors[0]?.error?.message).toMatch(/limite de 3 componentes/)
  })
  it('data model grande demais é recusado', () => {
    const t = setup({ limits: { maxDataBytes: 100 } })
    t.rt.process(surface([{ id: 'root', component: 'Text', text: 'x' }]))
    t.rt.process({ version: '1.0', updateDataModel: { surfaceId: 's', path: '/', value: { blob: 'x'.repeat(500) } } })
    expect(t.rt.surfaces.s!.data.blob).toBeUndefined()
    expect(t.errors.some((e) => /bytes do data model/.test(e.error?.message))).toBe(true)
  })
  it('profundidade excessiva vira fallback + error', async () => {
    const t = setup({ limits: { maxDepth: 4 } })
    const comps: any[] = []
    for (let i = 0; i < 8; i++) comps.push({ id: i ? `n${i}` : 'root', component: 'Column', children: [`n${i + 1}`] })
    comps.push({ id: 'n8', component: 'Text', text: 'fundo' })
    t.rt.process(surface(comps))
    const el = await t.mount()
    expect(el.textContent).not.toContain('fundo')
    expect(t.errors.some((e) => /profundidade máxima/.test(e.error?.message))).toBe(true)
  })
  it('ciclo entre componentes não trava o render', async () => {
    const t = setup()
    t.rt.process(surface([{ id: 'root', component: 'Column', children: ['a'] }, { id: 'a', component: 'Column', children: ['root'] }]))
    const el = await t.mount()
    expect(el.querySelector('[data-a2ui-state="cyclic"]')).not.toBeNull()
    expect(t.errors.some((e) => e.error?.code === 'CYCLIC_REFERENCE')).toBe(true)
  })
})

describe('isolamento e funções', () => {
  it('mesmo id em surfaces diferentes não vaza estado', async () => {
    const t = setup()
    for (const sid of ['s1', 's2'])
      t.rt.process({ version: '1.0', createSurface: { surfaceId: sid, catalogId: UI_NOVA_CATALOG_ID, dataModel: { v: sid }, components: [{ id: 'root', component: 'Text', text: { '@path': '/v' } }] } })
    const el = await t.mount()
    expect(el.textContent).toContain('s1')
    expect(el.textContent).toContain('s2')
  })
  it('função fora do catálogo gera error', async () => {
    const t = setup()
    t.rt.process(surface([{ id: 'root', component: 'Text', text: { '@call': 'roubarCookies', args: {} } }]))
    await t.mount()
    expect(t.errors.length).toBeGreaterThan(0)
  })
  it('sem opt-in, input sensível não monta (D11)', async () => {
    const t = setup()
    t.rt.process(surface([{ id: 'root', component: 'PasswordInput', label: 'Senha' }]))
    const el = await t.mount()
    expect(el.querySelector('input[type="password"]')).toBeNull()
  })
})
