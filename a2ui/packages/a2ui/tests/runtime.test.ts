/** Runtime: ciclo de vida das surfaces, transportes, compat, datas, ícones e acessibilidade da surface. */
import { describe, expect, it } from 'vitest'
import * as Nova from 'vueui-nova-kit'
import { createA2uiRenderer, createA2uiRuntime, LEGACY_CATALOG_IDS, parseJsonl, renderSurface, rendererCapabilities, UI_NOVA_CATALOG_ID } from '../src'
import fs from 'node:fs'
import path from 'node:path'
import { findVNode, flush, REPO, setup } from './helpers'

const create = (surfaceId: string, components: any[], dataModel?: any) => ({ version: '1.0', createSurface: { surfaceId, catalogId: UI_NOVA_CATALOG_ID, components, ...(dataModel ? { dataModel } : {}) } })

describe('ciclo de vida', () => {
  it('createSurface → updateComponents → updateDataModel → deleteSurface', async () => {
    const t = setup()
    t.rt.process(create('s', [{ id: 'root', component: 'Column', children: ['a', 'b'] }, { id: 'a', component: 'Text', text: { '@path': '/t' } }, { id: 'b', component: 'Text', text: 'b' }], { t: 'um' }))
    const el = await t.mount()
    expect(el.textContent).toContain('um')
    t.rt.process({ version: '1.0', updateComponents: { surfaceId: 's', components: [{ id: 'root', component: 'Column', children: ['a'] }] } })
    t.rt.process({ version: '1.0', updateDataModel: { surfaceId: 's', path: '/t', value: 'dois' } })
    await flush()
    expect(el.textContent).toContain('dois')
    expect(el.textContent).not.toContain('b')
    t.rt.process({ version: '1.0', deleteSurface: { surfaceId: 's' } })
    await flush()
    expect(t.rt.surfaces.s).toBeUndefined()
    expect(el.querySelector('.a2-surface')).toBeNull()
    expect(t.errors).toEqual([])
  })
  it('reset descarta tudo e aceita surfaces novas', () => {
    const t = setup()
    t.rt.process(create('s', [{ id: 'root', component: 'Text', text: 'x' }]))
    t.rt.reset()
    expect(Object.keys(t.rt.surfaces)).toEqual([])
    t.rt.process(create('s', [{ id: 'root', component: 'Text', text: 'y' }]))
    expect(t.rt.surfaces.s).toBeTruthy()
  })
  it('createA2uiRenderer é o mesmo runtime (nome do plano)', () => {
    expect(createA2uiRenderer).toBe(createA2uiRuntime)
  })
})

describe('transportes', () => {
  it('parseJsonl aceita SSE (data:) e linhas vazias', () => {
    expect(parseJsonl('data: {"version":"1.0","a":1}\n\n{"version":"1.0","b":2}\n').length).toBe(2)
  })
  it('processStream junta linhas quebradas entre pedaços', async () => {
    const t = setup()
    const line = JSON.stringify(create('s', [{ id: 'root', component: 'Text', text: 'stream' }]))
    async function* chunks() {
      yield line.slice(0, 30)
      yield line.slice(30) + '\n'
    }
    await t.rt.processStream(chunks())
    expect(t.rt.surfaces.s).toBeTruthy()
  })
  it('capabilities anunciam o catálogo e os ids legados (D3)', () => {
    expect(rendererCapabilities().supportedCatalogIds).toEqual([UI_NOVA_CATALOG_ID, ...LEGACY_CATALOG_IDS])
  })
  it('URN legado continua aceito', () => {
    const t = setup()
    t.rt.process({ version: '1.0', createSurface: { surfaceId: 'l', catalogId: LEGACY_CATALOG_IDS[0], components: [{ id: 'root', component: 'Text', text: 'x' }] } })
    expect(t.rt.surfaces.l).toBeTruthy()
    expect(t.errors).toEqual([])
  })
})

describe('grafias e compat', () => {
  it('aceita `@checks` (especificação) e `checks` (web_core 0.15)', async () => {
    for (const key of ['@checks', 'checks']) {
      const t = setup()
      t.rt.process(create('s', [
        { id: 'root', component: 'Button', child: 'tx', action: { event: { name: 'ok' } }, [key]: [{ condition: { '@call': 'required', args: { value: { '@path': '/n' } } }, message: 'obrigatório' }] },
        { id: 'tx', component: 'Text', text: 'Enviar' },
      ], { n: '' }))
      const el = await t.mount()
      expect(el.querySelector('button')!.disabled, key).toBe(true)
    }
  })
  it('compat traduz o catálogo básico (D4) só quando ligada', () => {
    const basic = { version: '1.0', createSurface: { surfaceId: 'b', catalogId: 'https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json', components: [{ id: 'root', component: 'TextField', label: 'Cidade' }] } }
    const off = setup()
    off.rt.process(basic)
    expect(off.rt.surfaces.b).toBeUndefined()
    const on = setup({ compat: true })
    on.rt.process(basic)
    expect(on.rt.surfaces.b?.components.root?.component).toBe('TextInput')
  })
})

describe('conversões do adapter', () => {
  it('datas: ISO no fio → Date na lib → ISO de volta', async () => {
    const t = setup()
    t.rt.process(create('s', [{ id: 'root', component: 'DatePicker', label: 'Data', value: { '@path': '/d' } }], { d: '2026-11-15' }))
    await t.mount()
    const v = findVNode(renderSurface(t.rt, t.rt.surfaces.s!), (x) => x.type === (Nova as any).VDatePicker)
    expect(v.props.modelValue).toBeInstanceOf(Date)
    expect((v.props.modelValue as Date).getDate()).toBe(15)
    v.props['onUpdate:modelValue'](new Date(2026, 11, 24))
    await flush()
    expect(t.rt.surfaces.s!.data.d).toBe('2026-12-24')
  })
  it('ícones aninhados (itens) viram IconifyIcon do registry da lib (D7)', async () => {
    const t = setup()
    t.rt.process(create('s', [{ id: 'root', component: 'Timeline', items: [{ id: 'a', title: 'A', icon: 'check' }] }]))
    await t.mount()
    const v = findVNode(renderSurface(t.rt, t.rt.surfaces.s!), (x) => x.type === (Nova as any).VTimeline)
    expect(v.props.items[0].icon).toEqual(Nova.resolveIconName('check'))
  })
  it('valor sem @path vira estado local da UI', async () => {
    const t = setup()
    t.rt.process(create('s', [{ id: 'root', component: 'Switch', label: 'x', value: false }]))
    await t.mount()
    const s = t.rt.surfaces.s!
    findVNode(renderSurface(t.rt, s), (x) => x.type === (Nova as any).VSwitch).props['onUpdate:modelValue'](true)
    await flush()
    expect(findVNode(renderSurface(t.rt, s), (x) => x.type === (Nova as any).VSwitch).props.modelValue).toBe(true)
    expect(s.data).toEqual({})
  })
  it('funções locais não vão ao agente', async () => {
    const calls: any[] = []
    const t = setup({ onLocalFunction: (c) => calls.push(c) })
    t.rt.process(create('s', [{ id: 'root', component: 'Button', child: 'tx', action: { functionCall: { call: 'formatNumber', args: { value: 1234.5 } } } }, { id: 'tx', component: 'Text', text: 'x' }]))
    const el = await t.mount()
    el.querySelector('button')!.click()
    await flush()
    expect(t.actions).toEqual([])
    expect(calls[0]).toMatchObject({ call: 'formatNumber', result: '1.234,5', sourceComponentId: 'root' })
  })
})

describe('A2uiSurface', () => {
  it('announce avisa atualizações numa região polite', async () => {
    const t = setup()
    t.rt.process(create('s', [{ id: 'root', component: 'Text', text: 'a' }]))
    const { createApp, h } = await import('vue')
    const { A2uiSurface } = await import('../src')
    const el = document.createElement('div')
    document.body.appendChild(el)
    createApp({ render: () => h(A2uiSurface, { runtime: t.rt, announce: true }) }).mount(el)
    t.rt.process({ version: '1.0', updateComponents: { surfaceId: 's', components: [{ id: 'root', component: 'Text', text: 'b' }] } })
    await flush()
    await flush()
    const live = el.querySelector('[aria-live="polite"][role="status"]')
    expect(live?.textContent).toBe('Conteúdo atualizado')
  })
  it('foco volta ao container quando o elemento focado some', async () => {
    const t = setup()
    t.rt.process(create('s', [{ id: 'root', component: 'Column', children: ['b'] }, { id: 'b', component: 'Button', child: 'tx', action: { event: { name: 'x' } } }, { id: 'tx', component: 'Text', text: 'x' }]))
    const el = await t.mount()
    el.querySelector('button')!.focus()
    t.rt.process({ version: '1.0', updateComponents: { surfaceId: 's', components: [{ id: 'root', component: 'Column', children: [] }] } })
    await flush()
    expect(document.activeElement).toBe(el.querySelector('.a2-host'))
  })
})

describe('exemplos completos montados no DOM', () => {
  const dir = path.join(REPO, 'examples')
  for (const f of fs.readdirSync(dir).filter((n) => n.endsWith('.a2ui.json'))) {
    it(f, async () => {
      const ex = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))
      const t = setup()
      const el = await t.mount()
      for (const m of ex.messages ?? ex) {
        t.rt.process(m)
        await flush()
      }
      expect(t.errors).toEqual([])
      expect(el.querySelector('.a2-surface')).not.toBeNull()
    })
  }
})
