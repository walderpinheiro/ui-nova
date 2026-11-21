import fs from 'node:fs'
import path from 'node:path'
import { createApp, h, nextTick, type App } from 'vue'
import { A2uiSurface, createA2uiRuntime, type A2uiEnvelope, type RuntimeOptions } from '../src'

export const REPO = path.resolve(__dirname, '../../..')
export const readJson = (rel: string) => JSON.parse(fs.readFileSync(path.join(REPO, rel), 'utf8'))
export const CATALOG = readJson('catalog/ui-nova.catalog.schema.json')
export const GALLERY: A2uiEnvelope[] = readJson('catalog/gallery.a2ui.json')

/** Erros de render/setup do Vue em qualquer teste: tests/setup.ts falha o teste se sobrar algum. */
export const VUE_ERRORS: unknown[] = []

export function setup(opts: RuntimeOptions = {}) {
  const actions: A2uiEnvelope[] = []
  const errors: A2uiEnvelope[] = []
  const rt = createA2uiRuntime({ ...opts, onAction: (e) => actions.push(e), onError: (e) => errors.push(e) })
  let app: App | null = null
  const el = document.createElement('div')
  document.body.appendChild(el)
  return {
    rt,
    actions,
    errors,
    el,
    async mount(surfaceId?: string) {
      app = createApp({ render: () => h(A2uiSurface, { runtime: rt, surfaceId }) })
      app.config.errorHandler = (e) => VUE_ERRORS.push(e)
      app.mount(el)
      await flush()
      return el
    },
    unmount() {
      app?.unmount()
      el.remove()
    },
  }
}

export async function flush() {
  await nextTick()
  await new Promise((r) => setTimeout(r, 0))
  await nextTick()
}

/** Primeiro VNode de componente (não elemento) encontrado na árvore renderizada para o id A2UI. */
export function findVNode(vnode: any, pred: (v: any) => boolean): any {
  if (!vnode || typeof vnode !== 'object') return null
  if (pred(vnode)) return vnode
  const kids = Array.isArray(vnode.children) ? vnode.children : []
  for (const k of kids) {
    const r = findVNode(k, pred)
    if (r) return r
  }
  if (vnode.children && typeof vnode.children === 'object' && !Array.isArray(vnode.children)) {
    for (const fn of Object.values(vnode.children)) {
      if (typeof fn === 'function') {
        const out = (fn as () => any)()
        for (const k of Array.isArray(out) ? out : [out]) {
          const r = findVNode(k, pred)
          if (r) return r
        }
      }
    }
  }
  return null
}
