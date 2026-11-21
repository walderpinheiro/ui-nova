/**
 * Um teste por componente do catálogo (L2/L3 do plano): cada amostra da galeria monta com o V* esperado, sem
 * error de protocolo; cada valor ligado escreve no data model; cada action declarada chega ao agente.
 */
import { describe, expect, it } from 'vitest'
import * as Nova from 'vueui-nova-kit'
import { renderSurface, runtimeCatalogMeta, toWire, getAt } from '../src'
import { CATALOG, GALLERY, findVNode, flush, setup } from './helpers'

const META = runtimeCatalogMeta.components as Record<string, any>
const listener = (evt: string) => (evt.startsWith('update:') ? `onUpdate:${evt.slice(7)}` : `on${evt.charAt(0).toUpperCase()}${evt.slice(1).replace(/[-:](\w)/g, (_, c) => c.toUpperCase())}`)

/** valor de teste para escrever pelo binding, a partir do valor atual */
function nextValue(cur: any, prop: string): any {
  if (typeof cur === 'boolean') return !cur
  if (typeof cur === 'number') return cur + 1
  if (Array.isArray(cur)) return [...cur, typeof cur[0] === 'number' ? 9 : 'novo']
  if (cur && typeof cur === 'object') return Object.fromEntries(Object.keys(cur).map((k) => [k, new Date(2026, 0, 2)]))
  if (/date|data/i.test(prop) || /^\d{4}-\d{2}-\d{2}$/.test(String(cur))) return new Date(2026, 0, 2)
  return 'valor de teste'
}

describe('catálogo × galeria', () => {
  it('toda entrada do catálogo tem amostra e metadados de renderer', () => {
    const names = Object.keys(CATALOG.components).sort()
    expect(GALLERY.map((m) => m.createSurface.surfaceId.replace('galeria_', '')).sort()).toEqual(names)
    for (const n of names) expect(META[n], n).toBeTruthy()
    expect(names.length).toBe(77)
  })
})

describe.each(GALLERY.map((m) => [m.createSurface.surfaceId.replace('galeria_', ''), m] as const))('%s', (name, msg) => {
  const meta = META[name]
  const sensitive = !!meta.sensitive

  it('monta com o componente da lib, sem error e sem fallback', async () => {
    const t = setup({ allowSensitive: sensitive })
    t.rt.process(msg)
    const el = await t.mount()
    expect(t.errors, JSON.stringify(t.errors)).toEqual([])
    expect(el.querySelector('.a2-fallback')).toBeNull()
    expect(el.querySelector('.a2-surface')!.innerHTML.length).toBeGreaterThan(20)
    if (meta.component) {
      const Comp = (Nova as any)[meta.component]
      expect(Comp, `${meta.component} exportado pela lib`).toBeTruthy()
      const vnode = findVNode(renderSurface(t.rt, t.rt.surfaces[msg.createSurface.surfaceId]!), (v) => v.type === Comp)
      expect(vnode, `VNode de ${meta.component}`).toBeTruthy()
    }
    t.unmount()
  })

  const binds = [meta.bind, ...(meta.extraBinds || [])].filter(Boolean)
  const comp = msg.createSurface.components.find((c: any) => c.component === name)
  const boundBinds = binds.filter((b: any) => comp?.[b.as]?.['@path'])
  if (boundBinds.length) {
    it.each(boundBinds.map((b: any) => [b.as, b]))('binding "%s" escreve no data model', async (_as, b: any) => {
      const t = setup({ allowSensitive: sensitive })
      t.rt.process(msg)
      await t.mount()
      const surface = t.rt.surfaces[msg.createSurface.surfaceId]!
      const vnode = findVNode(renderSurface(t.rt, surface), (v) => v.type === (Nova as any)[meta.component])
      const path = comp[b.as]['@path']
      const v = nextValue(getAt(surface.data, path), b.as)
      vnode.props[listener(b.event)](v)
      await flush()
      expect(getAt(t.rt.surfaces[msg.createSurface.surfaceId]!.data, path)).toEqual(toWire(v))
      t.unmount()
    })
  }

  const actionProps = Object.entries(meta.events || {}).filter(([, prop]) => comp?.[prop as string])
  if (actionProps.length) {
    it.each(actionProps)('evento %s dispara a action %s', async (evt, prop) => {
      const t = setup({ allowSensitive: sensitive })
      t.rt.process(msg)
      await t.mount()
      const vnode = findVNode(renderSurface(t.rt, t.rt.surfaces[msg.createSurface.surfaceId]!), (v) => v.type === (Nova as any)[meta.component])
      vnode.props[listener(evt)]('x')
      await flush()
      const sent = t.actions.find((a) => a.action)
      expect(sent?.action?.name).toBe(comp[prop as string].event.name)
      expect(sent?.action?.surfaceId).toBe(msg.createSurface.surfaceId)
      t.unmount()
    })
  }

  if (sensitive) {
    it('sem opt-in do host vira fallback + error (D11)', async () => {
      const t = setup()
      t.rt.process(msg)
      const el = await t.mount()
      expect(el.querySelector('.a2-fallback')?.textContent).toContain('D11')
      expect(t.errors.some((e) => /D11/.test(e.error?.message))).toBe(true)
      t.unmount()
    })
  }
})
