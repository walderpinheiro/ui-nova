/**
 * Runner das suítes oficiais de conformance do A2UI v1.0 (tests/conformance/*.yaml, ver SOURCE.md).
 * O renderer roda com `compat: true` (as suítes usam o catálogo básico) e `dev: true` (cada nó marcado com
 * data-a2ui-id/type/scope, de onde sai a "view tree" comparada com `expectViewTree`).
 */
import fs from 'node:fs'
import path from 'node:path'
import yaml from 'js-yaml'
import axe from 'axe-core'
import { afterAll, describe, expect, it } from 'vitest'
import { createApp, h, type App } from 'vue'
import { z } from 'zod'
import { A2uiSurface, createA2uiRuntime, createFunctionImplementation, runtimeCatalogMeta, toWire, type A2uiEnvelope } from '../src'
import { flush } from './helpers'

const DIR = path.join(__dirname, 'conformance')
const load = (f: string) => yaml.load(fs.readFileSync(path.join(DIR, f), 'utf8')) as any[]
const META = runtimeCatalogMeta.components as Record<string, any>

/**
 * Casos fora do escopo deste renderer, com o motivo. Decisões de design, não pendências.
 * O runner falha se alguma entrada deixar de corresponder a um caso (lista sempre exata).
 */
const UNSUPPORTED: Record<string, string> = {
  media_components_bind_url_and_name:
    'Video e AudioPlayer do catálogo básico não têm componente na ui-nova; na compat (D4) viram fallback + error, sem player embutido.',
  teardown_unmount_releases_subscriptions:
    'A view não assina o modelo por nó: lê o espelho reativo do Vue, que o Vue limpa ao desmontar; não há contador de assinaturas para comparar.',
  delete_surface_unmounts_view:
    'O caso conta assinaturas por nó, e a view lê o espelho reativo do Vue. O deleteSurface remove o espelho e as assinaturas do runtime (tests/runtime.test.ts).',
  removed_components_release_subscriptions:
    'O caso conta assinaturas por nó, que esta view não cria. O componente removido some do espelho e da árvore (tests/runtime.test.ts).',
  multi_catalog_mixed_surface_rendering:
    'Catálogos customizados definidos no YAML: o renderer registra só o catálogo ui-nova e o básico (D4).',
  agent_function_action_failure_reports_expression_error:
    'Catálogo customizado com função do agente (callAgentFunction): o renderer não registra catálogos de terceiros.',
  test_accessibility_interactive_roles_and_states:
    'Na compat (D4) ChoicePicker vira o Select da lib (combobox com listbox), não um radiogroup; o papel ARIA difere por decisão.',
}
const used = new Set<string>()
const skip = (key: string) => {
  if (UNSUPPORTED[key]) {
    used.add(key)
    return UNSUPPORTED[key]
  }
  return null
}

// ------------------------------------------------------------------ comparação com $match
function matches(actual: any, expected: any): boolean {
  if (expected === null) return actual === null || actual === undefined
  if (expected && typeof expected === 'object' && !Array.isArray(expected) && '$match' in expected) return expected.$match === 'any' ? actual !== undefined : false
  if (Array.isArray(expected)) return Array.isArray(actual) && actual.length === expected.length && expected.every((e, i) => matches(actual[i], e))
  if (expected && typeof expected === 'object' && expected.timestampIso8601 === true) {
    const { timestampIso8601: _t, ...rest } = expected
    return !Number.isNaN(Date.parse(actual?.timestamp)) && matches(actual, rest)
  }
  if (expected && typeof expected === 'object') return !!actual && typeof actual === 'object' && Object.entries(expected).every(([k, v]) => matches(actual[k], v))
  return actual === expected
}
const show = (v: any) => JSON.stringify(v, null, 1)
function expectMatch(actual: any, expected: any, what: string) {
  if (!matches(actual, expected)) throw new Error(`${what} diverge\n esperado: ${show(expected)}\n obtido: ${show(actual)}`)
}

// ------------------------------------------------------------------ harness
function harness() {
  const outbound: A2uiEnvelope[] = []
  const rt = createA2uiRuntime({
    compat: true,
    dev: true,
    onAction: (e) => outbound.push(e),
    onError: (e) => outbound.push(e),
    onOpenUrl: () => {},
    // funções de teste das suítes (o harness de referência registra as mesmas)
    hostFunctions: [
      createFunctionImplementation(
        { name: 'incrementCounter', returnType: 'void', schema: z.object({ path: z.string().optional(), targetPath: z.string().optional(), step: z.any().optional(), amount: z.any().optional() }) },
        (args: any, ctx: any) => {
          const p = args.path ?? args.targetPath ?? '/counter'
          const d = typeof args.step === 'number' ? args.step : typeof args.amount === 'number' ? args.amount : 1
          ctx.dataModel.set(p, Number(ctx.dataModel.get(p) ?? 0) + d)
        },
      ),
      createFunctionImplementation({ name: 'failingAction', returnType: 'void', schema: z.object({}).passthrough() }, () => {
        throw new Error('failingAction falhou de propósito')
      }),
    ],
  })
  const el = document.createElement('div')
  document.body.appendChild(el)
  let app: App | null = createApp({ render: () => h(A2uiSurface, { runtime: rt }) })
  app.mount(el)
  return {
    rt,
    el,
    outbound,
    lastTree: null as any,
    unmount() {
      app?.unmount()
      app = null
    },
    dispose() {
      app?.unmount()
      el.remove()
    },
  }
}
type H = ReturnType<typeof harness>

/** View tree a partir do DOM em modo dev (pai por data-a2ui-parent: atravessa Teleport de overlays). */
function viewTree(h: H, root: Element | null): any {
  if (!root) return null
  const all = Array.from(document.querySelectorAll('[data-a2ui-id]'))
  const build = (el: Element): any => {
    const id = el.getAttribute('data-a2ui-id')!
    const type = el.getAttribute('data-a2ui-type')!
    const scope = el.getAttribute('data-a2ui-scope') || ''
    const node: any = { id, ...(type ? { type } : {}) }
    Object.defineProperty(node, '_el', { value: el, enumerable: false })
    const state = el.getAttribute('data-a2ui-state')
    if (state) node.state = state
    node.occupiesLayout = !(el as HTMLElement).hidden
    const kids = all.filter((k) => k !== el && k.getAttribute('data-a2ui-parent') === id && (el.contains(k) || !k.closest('.a2-surface')) && !k.closest('[class*="-leave-"]'))
    if (kids.length) node.children = kids.map(build)
    if (type === 'Text') node.text = el.textContent ?? ''
    const surface = Object.values(h.rt.surfaces).find((s) => s.components[id])
    const comp = surface?.components[id]
    if (surface && comp) {
      const meta = META[comp.component]
      const lk = `${id}@${scope}:${meta?.bind?.as}`
      if (meta?.bind && comp[meta.bind.as] !== undefined) node.value = toWire(lk in surface.local ? surface.local[lk] : h.rt.resolve(comp[meta.bind.as], surface, scope))
      if (comp.component === 'Image') node.url = el.querySelector('img')?.getAttribute('src') ?? undefined
      if (comp.component === 'Icon') node.name = h.rt.resolve(comp.icon, surface, scope)
      if (comp.component === 'Divider') node.axis = comp.axis ?? 'horizontal'
      if (comp['@checks'] ?? comp.checks) Object.assign(node, h.rt.validation(comp, surface, scope))
    }
    return node
  }
  return build(root)
}
function rootTree(h: H) {
  return viewTree(h, h.el.querySelector('[data-a2ui-id]'))
}

/** VNode do adapter para o id (anda pela árvore de instâncias do app). */
function findAdapterVNode(h: H, id: string): any {
  const app = (h.el as any).__vue_app__
  const seen = new Set<any>()
  const visit = (v: any): any => {
    if (!v || typeof v !== 'object' || seen.has(v)) return null
    seen.add(v)
    if (typeof v.key === 'string' && v.key.startsWith(`${id}@`) && v.props) return v
    if (v.component?.subTree) {
      const r = visit(v.component.subTree)
      if (r) return r
    }
    if (Array.isArray(v.children)) for (const c of v.children) {
      const r = visit(c)
      if (r) return r
    }
    return null
  }
  return visit(app?._instance?.subTree)
}
const listener = (evt: string) => (evt.startsWith('update:') ? `onUpdate:${evt.slice(7)}` : `on${evt.charAt(0).toUpperCase()}${evt.slice(1)}`)

const VT_KEYS = new Set(['id', 'type', 'children', 'text', 'value', 'url', 'name', 'axis', 'state', 'occupiesLayout', 'isValid', 'validationErrors', 'validationResults', 'hints'])
const SUPPORTED_EXPECT = new Set(['expectViewTree', 'expectDataModel', 'expectOutbound', 'expectActions', 'expectErrors', 'expectSurfaceRemoved', 'expectSameViewIdentity', 'expectNewViewIdentity', 'expectAccessibilityTree', 'expectThemeAbsent'])
function unsupportedViewKeys(t: any, acc = new Set<string>()): Set<string> {
  if (t && typeof t === 'object') {
    for (const k of Object.keys(t)) if (!VT_KEYS.has(k)) acc.add(k)
    for (const c of t.children || []) unsupportedViewKeys(c, acc)
  }
  return acc
}

async function runStep(h: H, step: any) {
  const before = h.outbound.length
  const prevTree = h.lastTree
  switch (step.op) {
    case 'process_messages':
      h.rt.process(step.messages)
      break
    case 'user_input': {
      const v = findAdapterVNode(h, step.targetNode)
      const comp = Object.values(h.rt.surfaces).map((s) => s.components[step.targetNode]).find(Boolean)
      const meta = comp && META[comp.component]
      if (!v || !meta?.bind) throw new Error(`nó de input ${step.targetNode} não encontrado`)
      v.props[listener(meta.bind.event)](step.inputValue)
      break
    }
    case 'user_gesture': {
      const target = h.el.querySelector(`[data-a2ui-id="${step.targetNode}"]`)
      const btn = (target?.querySelector('button, [role="button"], [role="tab"], input') ?? target) as HTMLElement | null
      if (!btn) throw new Error(`alvo ${step.targetNode} não encontrado`)
      btn.click()
      break
    }
    case 'unmount_surface':
      h.unmount()
      break
    case 'programmatic_invoke': {
      const surface = Object.values(h.rt.surfaces).find((s) => s.components[step.targetNode])!
      const comp = surface.components[step.targetNode]!
      h.rt.dispatch(comp.action, comp, surface, '', { userActivation: step.userActivation ?? false })
      break
    }
    default:
      throw new Error(`op não suportada: ${step.op}`)
  }
  await flush()
  await flush()
  const sent = h.outbound.slice(before)
  const tree = rootTree(h)
  h.lastTree = tree
  if (step.expectViewTree !== undefined) expectMatch(tree, step.expectViewTree, 'view tree')
  const at = (t: any, p: string) => p.split('/').slice(1).reduce((n, k) => n?.[k], t) ?? (p === 'root' ? t : undefined)
  for (const p of step.expectSameViewIdentity ?? []) expect(at(tree, p)?._el, `identidade mantida em ${p}`).toBe(at(prevTree, p)?._el)
  for (const p of step.expectNewViewIdentity ?? []) expect(at(tree, p)?._el, `identidade nova em ${p}`).not.toBe(at(prevTree, p)?._el)
  for (const [id, exp] of Object.entries(step.expectAccessibilityTree ?? {})) expectMatch(a11yNode(h.el, id), exp, `acessibilidade de ${id}`)
  if (step.expectThemeAbsent) expect(/#FF00AA|primaryColor/i.test(document.body.innerHTML)).toBe(false)
  if (step.expectDataModel !== undefined) {
    const s = Object.values(h.rt.surfaces)[0]
    expectMatch(s?.data, step.expectDataModel, 'data model')
  }
  if (step.expectOutbound !== undefined) expectMatch(sent, step.expectOutbound, 'mensagens enviadas ao agente')
  if (step.expectActions !== undefined) expectMatch(sent.filter((e) => e.action).map((e) => e.action), step.expectActions, 'actions')
  if (step.expectErrors !== undefined) {
    const errs = sent.filter((e) => e.error).map((e) => e.error)
    for (const e of step.expectErrors) {
      const exp = { ...e }
      const msg = exp.message
      delete exp.message
      if (!errs.some((x) => matches(x, exp) && (msg === undefined || String(x.message).includes(msg)))) throw new Error(`error esperado ausente: ${show(e)}\n obtidos: ${show(errs)}`)
    }
    if (!step.expectErrors.length && errs.length) throw new Error(`errors inesperados: ${show(errs)}`)
  }
  if (step.expectSurfaceRemoved !== undefined) expect(Object.keys(h.rt.surfaces).length === 0).toBe(!!step.expectSurfaceRemoved)
}

function caseSkipReason(c: any): string | null {
  const direct = skip(c.name)
  if (direct) return direct
  for (const s of c.steps || []) {
    if (!['process_messages', 'user_input', 'user_gesture', 'unmount_surface', 'programmatic_invoke'].includes(s.op)) return `op ${s.op}`
    for (const k of Object.keys(s)) if (/^expect/.test(k) && !SUPPORTED_EXPECT.has(k)) return `asserção ${k}`
    const bad = [...unsupportedViewKeys(s.expectViewTree)]
    if (bad.length) return `campos de view tree ${bad.join(', ')}`
  }
  return null
}

const report: { suite: string; name: string; status: string; reason?: string }[] = []
afterAll(() => {
  const unused = Object.keys(UNSUPPORTED).filter((k) => !used.has(k))
  fs.mkdirSync(path.join(__dirname, '../reports'), { recursive: true })
  fs.writeFileSync(path.join(__dirname, '../reports/conformance.json'), JSON.stringify(report, null, 1) + '\n')
  if (unused.length) throw new Error(`UNSUPPORTED sem caso correspondente: ${unused.join(', ')}`)
  const skipped = report.filter((entry) => entry.status === 'skipped')
  // 7 casos nomeados em UNSUPPORTED + 2 actions v0.9. Continuam skipped de propósito:
  // o renderer não implementa catálogo de terceiros, players de mídia, contagem de
  // assinaturas por nó, bindings v0.9, nem o radiogroup do ChoicePicker básico.
  if (skipped.length !== 9) throw new Error(`esperava 9 casos skipped, veio ${skipped.length}`)
  if (skipped.some((entry) => !entry.reason)) throw new Error('caso skipped sem motivo')
})

// ------------------------------------------------------------------ adapter_conformance.yaml
describe('adapter_conformance.yaml', () => {
  for (const c of load('adapter_conformance.yaml')) {
    const reason = caseSkipReason(c)
    const t = reason ? it.skip : it
    if (reason) report.push({ suite: 'adapter', name: c.name, status: 'skipped', reason })
    t(c.name, async () => {
      const hh = harness()
      try {
        for (const s of c.steps) await runStep(hh, s)
        report.push({ suite: 'adapter', name: c.name, status: 'passed' })
      } catch (e) {
        report.push({ suite: 'adapter', name: c.name, status: 'failed', reason: (e as Error).message.slice(0, 4000) })
        throw e
      } finally {
        hh.dispose()
      }
    })
  }
})

// ------------------------------------------------------------------ actions.yaml
/** binding no formato v0.9: objeto `{path}` ou `{call, args}` (na v1.0 são `@path`/`@call`) */
function hasV09Binding(v: any): boolean {
  if (!v || typeof v !== 'object') return false
  if (!Array.isArray(v)) {
    const k = Object.keys(v)
    if ((k.length === 1 && k[0] === 'path') || (k.includes('call') && k.includes('args'))) return true
  }
  return Object.values(v).some(hasV09Binding)
}
describe('actions.yaml', () => {
  for (const c of load('actions.yaml')) {
    const reason = skip(c.name) ?? (c.protocolVersion !== '1.0' && hasV09Binding(c.actionPayload) ? 'caso v0.9 (bindings `path`/`call` sem @): o renderer implementa só a v1.0' : null)
    const t = reason ? it.skip : it
    if (reason) report.push({ suite: 'actions', name: c.name, status: 'skipped', reason })
    t(c.name, async () => {
      const hh = harness()
      try {
        const sid = c.surfaceId ?? 'action_surface'
        hh.rt.process({
          version: '1.0',
          createSurface: { surfaceId: sid, catalogId: 'https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json', dataModel: c.dataModel ?? {}, components: [{ id: 'root', component: 'Text', text: '' }] },
        })
        await flush()
        const surface = hh.rt.surfaces[sid]!
        const before = hh.outbound.length
        const comp = { id: c.sourceComponentId ?? 'root', component: 'Button' }
        hh.rt.dispatch(c.actionPayload, comp, surface, c.scope ?? '', { userActivation: c.userActivation ?? true, metadata: c.metadata })
        await flush()
        const sent = hh.outbound.slice(before)
        if (c.expectDispatched) expectMatch(sent.find((e) => e.action)?.action, c.expectDispatched, 'action despachada')
        if (c.expectDispatched === null) expect(sent.filter((e) => e.action)).toEqual([])
        if (c.expectError) expect(sent.some((e) => e.error), `error esperado: ${show(c.expectError)} obtido ${show(sent)}`).toBe(true)
        if (c.expectDataModel) expectMatch(hh.rt.surfaces[sid]!.data, c.expectDataModel, 'data model')
        report.push({ suite: 'actions', name: c.name, status: 'passed' })
      } catch (e) {
        report.push({ suite: 'actions', name: c.name, status: 'failed', reason: (e as Error).message.slice(0, 4000) })
        throw e
      } finally {
        hh.dispose()
      }
    })
  }
})

// ------------------------------------------------------------------ accessibility.yaml
function a11yNode(root: Element, id: string) {
  const wrap = root.querySelector(`[data-a2ui-id="${id}"]`)
  if (!wrap) return null
  const own = (wrap.querySelector('button, input, textarea, [role], [aria-live], [aria-label], [aria-hidden]') ?? wrap.firstElementChild) as HTMLElement | null
  const el = own ?? (wrap as HTMLElement)
  const hiddenEl = el.closest('[aria-hidden="true"]') ?? (wrap.firstElementChild?.getAttribute('aria-hidden') === 'true' ? wrap.firstElementChild : null)
  const input = wrap.querySelector('input') as HTMLInputElement | null
  const role = el.getAttribute('role') ?? (el.tagName === 'BUTTON' ? 'button' : input?.type === 'checkbox' ? 'checkbox' : input ? 'textbox' : undefined)
  const labelledBy = input?.id ? root.querySelector(`label[for="${input.id}"]`)?.textContent?.trim() : undefined
  return {
    label: el.getAttribute('aria-label') ?? input?.getAttribute('aria-label') ?? labelledBy ?? (el.textContent?.trim() || undefined),
    description:
      el.getAttribute('aria-description') ??
      wrap.querySelector('[aria-description]')?.getAttribute('aria-description') ??
      (() => {
        const ref = (input ?? el).getAttribute('aria-describedby')
        return ref ? ref.split(/\s+/).map((i) => document.getElementById(i)?.textContent?.trim()).filter(Boolean).join(' ') || undefined : undefined
      })(),
    live: el.getAttribute('aria-live') ?? undefined,
    hidden: !!hiddenEl,
    role,
    checked: input?.type === 'checkbox' ? input.checked : undefined,
  }
}
describe('accessibility.yaml', () => {
  for (const c of load('accessibility.yaml')) {
    const reason = skip(c.name)
    const t = reason ? it.skip : it
    if (reason) report.push({ suite: 'accessibility', name: c.name, status: 'skipped', reason })
    t(c.name, async () => {
      const hh = harness()
      try {
        const steps = c.steps ?? [{ messages: c.messages, assertions: c.assertions }]
        for (const s of steps) {
          hh.rt.process(s.messages)
          await flush()
          await flush()
          for (const [id, exp] of Object.entries(s.assertions?.accessibilityTree ?? {})) expectMatch(a11yNode(hh.el, id), exp, `acessibilidade de ${id}`)
          if (s.assertions?.axeCore?.length) {
            const res = await axe.run(hh.el, { runOnly: { type: 'rule', values: s.assertions.axeCore } })
            expect(res.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html).join(' | ')}`)).toEqual([])
          }
        }
        report.push({ suite: 'accessibility', name: c.name, status: 'passed' })
      } catch (e) {
        report.push({ suite: 'accessibility', name: c.name, status: 'failed', reason: (e as Error).message.slice(0, 4000) })
        throw e
      } finally {
        hh.dispose()
      }
    })
  }
})
