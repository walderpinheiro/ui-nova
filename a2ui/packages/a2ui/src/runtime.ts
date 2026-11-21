/**
 * Runtime A2UI v1.0 da ui-nova sobre @a2ui/web_core (decisão D2).
 *
 * O web_core faz o protocolo: valida as mensagens contra o catálogo, mantém surfaces, componentes e data
 * model, avalia @path/@call/checks e monta as actions. Este arquivo só adapta isso para a reatividade do
 * Vue e acrescenta as políticas da ui-nova: ids legados (D3), compat com o catálogo básico (D4), política de
 * URL, limites anti-abuso, inputs sensíveis com opt-in (D11) e formatação pt-BR.
 */
import { markRaw, reactive } from 'vue'
import {
  basicCatalog,
  Catalog,
  DataContext,
  MessageProcessor,
  type ActionPayload,
  type FunctionImplementation,
  type SurfaceModel,
} from '@a2ui/web_core/v1_0'
import runtimeCatalog from './generated/runtime-catalog.json'
import catalogDocument from './generated/catalog.json'

/** id do catálogo ui-nova embutido no pacote (decisão D3). */
export const UI_NOVA_CATALOG_ID: string = runtimeCatalog.catalogId
/** ids antigos que o renderer ainda aceita. */
export const LEGACY_CATALOG_IDS: string[] = runtimeCatalog.legacyCatalogIds

export type Json = null | boolean | number | string | Json[] | { [k: string]: Json }
export interface A2uiComponent {
  id: string
  component: string
  [k: string]: any
}
/** Espelho reativo (Vue) de uma surface do web_core. */
export interface A2uiSurfaceState {
  id: string
  catalogId: string
  sendDataModel: boolean
  /** surface do catálogo básico, traduzida para a ui-nova (D4) */
  compat: boolean
  components: Record<string, A2uiComponent>
  data: Record<string, any>
  touched: Record<string, boolean>
  /** estado local da UI para valores sem @path (aba ativa, modal do catálogo básico…) */
  local: Record<string, any>
  /** SurfaceModel do web_core (não reativo) */
  model: SurfaceModel
}
export interface A2uiEnvelope {
  version: string
  [k: string]: any
}
export interface RuntimeOptions {
  /** padrão: o catálogo ui-nova embutido (UI_NOVA_CATALOG_ID) */
  catalogId?: string
  /** ids anteriores aceitos (padrão: o URN usado antes da decisão D3) */
  legacyCatalogIds?: string[]
  /**
   * D4 — camada de compatibilidade OPCIONAL com o catálogo básico do A2UI: aceita surfaces de agentes
   * genéricos e traduz os nomes básicos (TextField, CheckBox, ChoicePicker…) para o catálogo ui-nova.
   */
  compat?: boolean
  /** ids extras aceitos como "catálogo básico" quando compat está ligado (além do id oficial do web_core) */
  basicCatalogIds?: string[]
  /** D11 — inputs sensíveis (PasswordInput, OtpInput) só com opt-in explícito do host */
  allowSensitive?: boolean
  /**
   * Política de URL para imagens, links de Markdown e `openUrl`. Padrão: só `https:`.
   * `javascript:` e `data:` nunca passam (exceto `data:image/*` com `allowDataImages`).
   */
  urlPolicy?: UrlPolicy | ((url: string) => boolean)
  /** Limites anti-abuso. Excesso gera `error` VALIDATION_FAILED e a mensagem é descartada. */
  limits?: Partial<RuntimeLimits>
  /** Chamado quando `openUrl` passa pela política de URL. Sem ele, o renderer nunca navega. */
  onOpenUrl?: (url: string) => void
  /** Implementações do host para funções do catálogo (sobrescrevem as da ui-nova). */
  functions?: Record<string, FnImpl>
  /**
   * Funções extras do host, criadas com `createFunctionImplementation` (reexportada deste pacote).
   * Entram em todos os catálogos registrados; agentes só podem chamá-las se o host as anunciar.
   */
  hostFunctions?: FunctionImplementation[]
  /** Modo dev: cada nó ganha `data-a2ui-id`/`data-a2ui-type` (testes e inspeção). */
  dev?: boolean
  onAction?: (env: A2uiEnvelope) => void
  onError?: (env: A2uiEnvelope) => void
  /** Ação `functionCall` executada no cliente (não vai ao agente). Útil para log e testes. */
  onLocalFunction?: (call: { call: string; result: unknown; surfaceId: string; sourceComponentId: string }) => void
}
export interface UrlPolicy {
  /** prefixos (string) ou padrões (RegExp) aceitos, além da regra de esquema */
  allow?: (string | RegExp)[]
  /** aceita `data:image/*` (padrão: false) */
  allowDataImages?: boolean
  /** aceita `http:` (padrão: false) */
  allowHttp?: boolean
}
export interface RuntimeLimits {
  /** componentes por surface (padrão 2000) */
  maxComponents: number
  /** profundidade da árvore renderizada (padrão 64) */
  maxDepth: number
  /** tamanho do data model serializado, em bytes (padrão 1 MB) */
  maxDataBytes: number
}
export const DEFAULT_LIMITS: RuntimeLimits = { maxComponents: 2000, maxDepth: 64, maxDataBytes: 1_000_000 }

/** Cria o verificador de URL a partir da política do host. */
export function createUrlPolicy(policy?: UrlPolicy | ((url: string) => boolean)): (url: string) => boolean {
  if (typeof policy === 'function') {
    return (url) => {
      const u = String(url ?? '').trim()
      return !/^\s*(javascript|vbscript):/i.test(u) && policy(u)
    }
  }
  const p = policy ?? {}
  return (url) => {
    const u = String(url ?? '').trim()
    if (!u) return false
    if (/^data:/i.test(u)) return !!p.allowDataImages && /^data:image\/(png|jpe?g|gif|webp|avif);/i.test(u)
    const scheme = /^([a-z][a-z0-9+.-]*):/i.exec(u)?.[1]?.toLowerCase()
    if (scheme !== 'https' && !(p.allowHttp && scheme === 'http')) return false
    if (!p.allow?.length) return true
    return p.allow.some((a) => (typeof a === 'string' ? u.startsWith(a) : a.test(u)))
  }
}

/** D11: componentes que o renderer recusa sem opt-in do host (o catálogo marca com `sensitive`). */
export const SENSITIVE_COMPONENTS = ['PasswordInput', 'OtpInput']

/** D4: catálogo básico → catálogo ui-nova (nome e props que mudam). */
export const BASIC_COMPAT: Record<string, { to: string; props?: Record<string, string>; set?: Record<string, unknown> }> = {
  TextField: { to: 'TextInput' },
  CheckBox: { to: 'Checkbox' },
  ChoicePicker: { to: 'Select' },
  MultipleChoice: { to: 'Select' },
  DateTimeInput: { to: 'DatePicker' },
  Icon: { to: 'Icon', props: { name: 'icon' } },
}
/** D4: ajustes estruturais do catálogo básico que não são só renomear props. */
function basicShape(c: A2uiComponent): A2uiComponent {
  if (c.component === 'Tabs' && Array.isArray(c.tabs) && c.tabs.some((t: any) => t && 'title' in t && !('value' in t)))
    return { ...c, tabs: c.tabs.map((t: any, i: number) => ({ value: String(i), label: t.title, child: t.child })) }
  if (c.component === 'Modal' && (c.trigger || c.content)) return { ...c, __from: 'Modal' }
  return c
}

/** D3: o catálogo é anunciado pelo renderer (a2uiRendererCapabilities). */
export function rendererCapabilities(opts: RuntimeOptions = {}) {
  return {
    version: '1.0',
    supportedCatalogIds: [opts.catalogId ?? UI_NOVA_CATALOG_ID, ...(opts.legacyCatalogIds ?? LEGACY_CATALOG_IDS)],
  }
}

// ------------------------------------------------------------------ D5: transportes finos
/** JSONL/SSE: uma mensagem por linha (linhas vazias e `data:` de SSE são aceitos). */
export function parseJsonl(text: string): A2uiEnvelope[] {
  return text
    .split(/\r?\n/)
    .map((l) => l.replace(/^data:\s*/, '').trim())
    .filter(Boolean)
    .map((l) => JSON.parse(l))
}

/** WebSocket: cada mensagem recebida é um envelope; actions/errors voltam pelo mesmo socket. */
export function connectWebSocket(ws: WebSocket, rt: { process: (env: A2uiEnvelope) => void }) {
  const onMessage = (e: MessageEvent) => {
    try {
      for (const env of parseJsonl(String(e.data))) rt.process(env)
    } catch {
      /* mensagem inválida: o host decide como reportar */
    }
  }
  ws.addEventListener('message', onMessage)
  return {
    send: (env: A2uiEnvelope) => ws.send(JSON.stringify(env)),
    close: () => ws.removeEventListener('message', onMessage),
  }
}

// ------------------------------------------------------------------ JSON Pointer
const unesc = (s: string) => s.replace(/~1/g, '/').replace(/~0/g, '~')
export const splitPointer = (p: string) => (p === '' || p === '/' ? [] : p.replace(/^\//, '').split('/').map(unesc))

export function getAt(root: any, pointer: string) {
  let cur = root
  for (const k of splitPointer(pointer)) {
    if (cur == null) return undefined
    cur = cur[k]
  }
  return cur
}

export function setAt(root: any, pointer: string, value: any) {
  const parts = splitPointer(pointer)
  if (!parts.length) {
    for (const k of Object.keys(root)) delete root[k]
    if (value && typeof value === 'object') Object.assign(root, value)
    return
  }
  let cur = root
  for (let i = 0; i < parts.length - 1; i++) {
    const k = parts[i]!
    if (cur[k] == null || typeof cur[k] !== 'object') cur[k] = /^\d+$/.test(parts[i + 1]!) ? [] : {}
    cur = cur[k]
  }
  const last = parts[parts.length - 1]!
  if (value === null) {
    // `null` remove a chave (em listas, remove o item)
    if (Array.isArray(cur) && /^\d+$/.test(last)) cur.splice(Number(last), 1)
    else delete cur[last]
  } else {
    cur[last] = value
  }
}

/** Resolve um path (absoluto `/x` ou relativo ao item do template). */
export const absPath = (p: string, scope: string) => (p.startsWith('/') ? p : `${scope}/${p}`.replace(/\/+/g, '/'))

// ------------------------------------------------------------------ funções (catálogo básico)
const nf = (o?: Intl.NumberFormatOptions) => new Intl.NumberFormat('pt-BR', o)
const isEmpty = (v: any) => v == null || v === '' || (Array.isArray(v) && !v.length)

export type FnImpl = (args: Record<string, any>, ctx: { surface: A2uiSurfaceState; scope: string }) => any
export const FUNCTIONS: Record<string, FnImpl> = {
  required: ({ value }) => !isEmpty(value),
  regex: ({ value, pattern }) => {
    try {
      return new RegExp(pattern, 'u').test(String(value ?? ''))
    } catch {
      return false
    }
  },
  length: ({ value, min, max }) => {
    const n = (value ?? '').length ?? 0
    return (min == null || n >= min) && (max == null || n <= max)
  },
  numeric: ({ value, min, max }) => {
    const n = Number(value)
    return !Number.isNaN(n) && value !== '' && (min == null || n >= min) && (max == null || n <= max)
  },
  email: ({ value }) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value ?? '')),
  formatString: ({ value }, { surface, scope }) =>
    String(value ?? '').replace(/\$\{([^}]+)\}/g, (_, p: string) => {
      const v = getAt(surface.data, absPath(p.trim(), scope))
      return v == null ? '' : String(v)
    }),
  formatNumber: ({ value, decimals, grouping }) =>
    value == null || value === '' ? '' : nf({ minimumFractionDigits: decimals, maximumFractionDigits: decimals ?? 2, useGrouping: grouping !== false }).format(Number(value)),
  formatCurrency: ({ value, currency }) => (value == null || value === '' ? '' : nf({ style: 'currency', currency: currency || 'BRL' }).format(Number(value))),
  formatDate: ({ value }) => {
    const d = new Date(value)
    return Number.isNaN(d.getTime()) ? String(value ?? '') : d.toLocaleDateString('pt-BR')
  },
  pluralize: ({ value, zero, one, other }) => (Number(value) === 0 && zero != null ? zero : Number(value) === 1 ? one : other),
  // a navegação é do host: o runtime substitui esta implementação por uma que aplica a política de URL
  openUrl: ({ url }) => ({ opened: false, url }),
  and: ({ values }) => (values || []).every(Boolean),
  or: ({ values }) => (values || []).some(Boolean),
  not: ({ value }) => !value,
}

// ------------------------------------------------------------------ grafias de @checks / @accessibility
/**
 * A especificação v1.0 escreve `@checks` e `@accessibility` (o catálogo da ui-nova segue a especificação).
 * O @a2ui/web_core 0.15 lê `checks` e `accessibility`. O runtime aceita as duas grafias: na entrada converte
 * para a do web_core e, no espelho reativo, devolve a da especificação. Agentes podem usar qualquer uma.
 */
const WIRE_RENAMES: Record<string, string> = { '@checks': 'checks', '@accessibility': 'accessibility' }
function toCoreComponent(c: any) {
  if (!c || typeof c !== 'object') return c
  let out: any = c
  for (const [from, to] of Object.entries(WIRE_RENAMES)) {
    if (from in c) {
      if (out === c) out = { ...c }
      out[to] = out[from]
      delete out[from]
    }
  }
  return out
}
function toCoreEnvelope(env: any) {
  // v1.0 não tem `theme` na surface (o tema é do host): o campo é descartado, como no modo permissivo
  if (env?.createSurface && 'theme' in env.createSurface) {
    const { theme: _theme, ...rest } = env.createSurface
    env = { ...env, createSurface: rest }
  }
  const m = env?.createSurface ?? env?.updateComponents
  if (!m?.components) return env
  const key = env.createSurface ? 'createSurface' : 'updateComponents'
  return { ...env, [key]: { ...m, components: m.components.map(toCoreComponent) } }
}
/** volta para o formato da especificação (o renderer lê `@checks` / `@accessibility`) */
function fromCoreProps(props: Record<string, any>) {
  const out: Record<string, any> = { ...props }
  for (const [spec, core] of Object.entries(WIRE_RENAMES)) {
    if (core in out) {
      out[spec] = out[core]
      delete out[core]
    }
  }
  return out
}

const clone = <T>(v: T): T => (v === undefined ? v : JSON.parse(JSON.stringify(v)))

/** Funções do catálogo com a implementação da ui-nova (formatação pt-BR, openUrl pela política de URL). */
/**
 * Funções com implementação própria da ui-nova: formatação em pt-BR e openUrl pela política de URL.
 * As demais (validação, lógica, formatString com expressões e @index) usam a implementação de referência
 * do web_core, para seguir a especificação à risca.
 */
const UI_NOVA_OWNED = new Set(['formatNumber', 'formatCurrency', 'formatDate', 'pluralize', 'openUrl'])
const REFERENCE_IMPLS = new Map<string, any>([...basicCatalog.functions.values()].map((f: any) => [f.name, f]))

function withUiNovaFunctions(catalog: Catalog<any, any>, impls: Record<string, FnImpl> = FUNCTIONS) {
  const fns = [...catalog.functions.values()].map((api: any) => {
    const ref = REFERENCE_IMPLS.get(api.name)
    const hostOverride = impls !== FUNCTIONS && impls[api.name] !== FUNCTIONS[api.name] && !(api.name in FUNCTIONS && UI_NOVA_OWNED.has(api.name))
    if (ref && typeof ref.execute === 'function' && !UI_NOVA_OWNED.has(api.name) && !hostOverride) return { ...api, name: api.name, execute: ref.execute.bind(ref) }
    const impl = impls[api.name]
    return impl
      ? {
          ...api,
          name: api.name,
          execute: (args: Record<string, unknown>, dc: DataContext) =>
            impl(args as any, { surface: { data: dc?.dataModel?.get('/') ?? {} } as A2uiSurfaceState, scope: dc?.path ?? '/' }),
        }
      : api
  })
  return catalog.withEntries([...catalog.components.values()], fns)
}
function withHostFunctions<C extends Catalog<any, any>>(catalog: C, extra: FunctionImplementation[]): C {
  if (!extra.length) return catalog
  const names = new Set(extra.map((f) => f.name))
  return catalog.withEntries([...catalog.components.values()], [...[...catalog.functions.values()].filter((f: any) => !names.has(f.name)), ...extra]) as C
}

// ------------------------------------------------------------------ runtime
export function createA2uiRuntime(options: RuntimeOptions = {}) {
  const opts = { ...options, catalogId: options.catalogId ?? UI_NOVA_CATALOG_ID, legacyCatalogIds: options.legacyCatalogIds ?? LEGACY_CATALOG_IDS }
  const surfaces = reactive<Record<string, A2uiSurfaceState>>({})
  const limits: RuntimeLimits = { ...DEFAULT_LIMITS, ...(opts.limits ?? {}) }
  const isUrlAllowed = createUrlPolicy(opts.urlPolicy)
  const impls: Record<string, FnImpl> = {
    ...FUNCTIONS,
    openUrl: ({ url }) => {
      const u = String(url ?? '')
      if (!isUrlAllowed(u) || !opts.onOpenUrl) return { opened: false, url: u }
      opts.onOpenUrl(u)
      return { opened: true, url: u }
    },
    ...(opts.functions ?? {}),
  }

  // o render roda várias vezes: cada erro é reportado uma vez por surface
  const reported = new Set<string>()
  const error = (code: string, message: string, surfaceId?: string, path?: string) => {
    const k = `${surfaceId}|${code}|${path}|${message}`
    if (reported.has(k)) return
    reported.add(k)
    opts.onError?.({ version: '1.0', error: { code, message, ...(surfaceId ? { surfaceId } : {}), ...(path ? { path } : {}) } })
  }

  // catálogos: ui-nova (id atual + ids legados) e, com compat, o catálogo básico do web_core
  const uiNovaIds = [opts.catalogId, ...opts.legacyCatalogIds]
  const extraFns = opts.hostFunctions ?? []
  const catalogs: Catalog<any, any>[] = uiNovaIds.map((id) =>
    withHostFunctions(withUiNovaFunctions(Catalog.fromJson(catalogDocument as any, '1.0', id) as Catalog<any, any>, impls), extraFns),
  )
  const basicIds = new Set<string>()
  if (opts.compat) {
    // o catálogo básico usa as mesmas implementações (formatação pt-BR, openUrl pela política de URL)
    const basic = withHostFunctions(withUiNovaFunctions(basicCatalog as Catalog<any, any>, impls), extraFns)
    catalogs.push(basic)
    basicIds.add(basicCatalog.id)
    for (const extra of opts.basicCatalogIds ?? []) {
      if (typeof extra === 'string' && extra !== basicCatalog.id) {
        catalogs.push(withHostFunctions(withUiNovaFunctions(basicCatalog.derive({ catalogId: extra }) as unknown as Catalog<any, any>, impls), extraFns))
        basicIds.add(extra)
      }
    }
  }

  let processor: MessageProcessor<any>
  const subs = new Map<string, (() => void)[]>()

  /** D4: traduz um componente do catálogo básico para o catálogo ui-nova. */
  const fromBasic = (c: A2uiComponent): A2uiComponent => {
    const rule = BASIC_COMPAT[c.component]
    if (!rule) return basicShape(c)
    const out: A2uiComponent = { ...c, component: rule.to, __from: c.component, ...(rule.set ?? {}) }
    for (const [from, to] of Object.entries(rule.props ?? {})) {
      if (from in out) {
        out[to] = out[from]
        delete out[from]
      }
    }
    return out
  }

  function mirrorComponents(state: A2uiSurfaceState) {
    const out: Record<string, A2uiComponent> = {}
    for (const [id, m] of state.model.componentsModel.componentsMap) {
      const c = { id, component: m.type, ...fromCoreProps(clone(m.properties)) } as A2uiComponent
      out[id] = state.compat ? fromBasic(c) : c
    }
    state.components = out
  }
  function mirrorData(state: A2uiSurfaceState) {
    state.data = clone(state.model.dataModel.get('/')) ?? {}
  }

  function attach(model: SurfaceModel) {
    const catalogId = model.defaultCatalog?.id ?? ''
    const state = reactive({
      id: model.id,
      catalogId,
      sendDataModel: !!model.sendDataModel,
      compat: basicIds.has(catalogId),
      components: {},
      data: {},
      touched: {},
      local: {},
      model: markRaw(model),
    }) as unknown as A2uiSurfaceState
    surfaces[model.id] = state
    const s = surfaces[model.id]!
    mirrorComponents(s)
    mirrorData(s)
    const list: (() => void)[] = []
    const watchComponent = (m: any) => {
      const u = m.onUpdated.subscribe(() => mirrorComponents(s))
      list.push(() => u.unsubscribe())
    }
    for (const m of model.componentsModel.componentsMap.values()) watchComponent(m)
    const c1 = model.componentsModel.onCreated.subscribe((m: any) => {
      watchComponent(m)
      mirrorComponents(s)
    })
    const c2 = model.componentsModel.onDeleted.subscribe(() => mirrorComponents(s))
    const d = model.dataModel.subscribe('/', () => mirrorData(s))
    // erros que o web_core detecta na surface (expressões, funções, actions) vão ao agente
    const e = model.onError.subscribe((err: any) => error(err.code ?? 'EXPRESSION_ERROR', err.expression && !String(err.message).includes(err.expression) ? `${err.expression}: ${err.message}` : String(err.message), model.id, err.path))
    list.push(() => c1.unsubscribe(), () => c2.unsubscribe(), () => d.unsubscribe(), () => e.unsubscribe())
    subs.set(model.id, list)
  }
  function detach(id: string) {
    for (const u of subs.get(id) ?? []) u()
    subs.delete(id)
    delete surfaces[id]
  }

  function onCoreAction(payload: ActionPayload) {
    const s = surfaces[payload.surfaceId]
    const action: Record<string, any> = { ...payload }
    delete action.catalogId
    const env: A2uiEnvelope = { version: '1.0', action }
    if (s?.sendDataModel) env.dataModel = clone(s.model.dataModel.get('/'))
    opts.onAction?.(env)
  }

  function boot() {
    processor = new MessageProcessor(catalogs, onCoreAction, {
      version: '1.0' as any,
      reportErrorsOnly: true,
      errorHandler: (e: any) => opts.onError?.(e),
    })
    processor.model.onSurfaceCreated.subscribe((m: SurfaceModel) => attach(m))
    processor.model.onSurfaceDeleted.subscribe((id: string) => detach(id))
  }
  boot()

  const ctx = (surface: A2uiSurfaceState, scope = '') => new DataContext(surface.model, scope || '/')

  /** Resolve literais, `@path` e `@call` no escopo (path absoluto do item do template, ou raiz). */
  const knownFunctions = new Set(Object.keys((catalogDocument as any).functions ?? {}))
  /** Nome de função que não está no catálogo (o host não registrou): INVALID_FUNCTION_CALL, sem executar nada. */
  function unknownCall(value: any, depth = 0): string | null {
    if (!value || typeof value !== 'object' || depth > 16) return null
    const name = value['@call'] ?? (typeof value.call === 'string' && 'args' in value ? value.call : undefined)
    if (typeof name === 'string' && !name.startsWith('@') && !knownFunctions.has(name) && !(name in impls) && !extraFns.some((f) => f.name === name)) return name
    for (const v of Array.isArray(value) ? value : Object.values(value)) {
      const r = unknownCall(v, depth + 1)
      if (r) return r
    }
    return null
  }

  function resolve(value: any, surface: A2uiSurfaceState, scope = ''): any {
    // O DataModel do web_core não é reativo: ler o espelho registra a dependência no render do Vue.
    void surface.data
    const bad = unknownCall(value)
    if (bad) {
      error('INVALID_FUNCTION_CALL', `função "${bad}" não está no catálogo nem foi registrada pelo host`, surface.id)
      return undefined
    }
    try {
      return ctx(surface, scope).resolveDynamicValue(value)
    } catch (e) {
      error('EXPRESSION_ERROR', (e as Error).message, surface.id)
      return undefined
    }
  }

  /**
   * Resultado de `@checks` (aceita também `checks`). Cada condição devolve boolean ou um ValidationResult
   * `{valid, code?, message?, severity?}`. Só severidade `error` (o padrão) bloqueia; `warning` e `info`
   * aparecem como avisos e dicas.
   */
  function validation(c: A2uiComponent, surface: A2uiSurfaceState, scope: string) {
    const checks = (c['@checks'] ?? c.checks) as { condition: any; message?: string }[] | undefined
    const results: { valid: boolean; code?: string; message: string; severity: 'error' | 'warning' | 'info' }[] = []
    for (const ch of checks ?? []) {
      const r = resolve(ch.condition, surface, scope)
      const obj = r && typeof r === 'object' ? (r as any) : null
      const valid = obj ? !!obj.valid : !!r
      if (valid) continue
      results.push({
        valid: false,
        ...(obj?.code ? { code: obj.code } : {}),
        message: String(ch.message ?? obj?.message ?? ''),
        severity: obj?.severity === 'warning' || obj?.severity === 'info' ? obj.severity : 'error',
      })
    }
    const errors = results.filter((x) => x.severity === 'error')
    return {
      isValid: !errors.length,
      validationErrors: errors.map((x) => x.message),
      validationResults: results.filter((x) => x.severity !== 'error'),
      hints: results.filter((x) => x.severity === 'info').map((x) => x.message),
    }
  }

  /** Mensagens de `@checks` com severidade error (vazio = pode enviar). */
  function failingChecks(c: A2uiComponent, surface: A2uiSurfaceState, scope: string): string[] {
    return validation(c, surface, scope).validationErrors
  }

  /** Escreve no data model (binding de mão dupla dos inputs). */
  function write(surface: A2uiSurfaceState, path: string, value: unknown) {
    surface.model.dataModel.set(path, value)
  }

  /**
   * Dispara a action de um componente. `event` vai ao agente (context resolvido no escopo do item);
   * `functionCall` roda no cliente. Erros viram `error` para o agente: INVALID_ACTION (action malformada),
   * EXECUTION_ERROR (função local falhou ou exige gesto do usuário).
   */
  function dispatch(
    action: any,
    c: A2uiComponent,
    surface: A2uiSurfaceState,
    scope: string,
    options: { userActivation?: boolean; metadata?: Record<string, unknown> } = {},
  ) {
    if (!action) return
    const userActivation = options.userActivation ?? true
    const ev = action.event
    if (ev && (typeof ev.name !== 'string' || !ev.name)) {
      error('INVALID_ACTION', 'event sem `name`', surface.id, `/components/${c.id}/action`)
      return
    }
    if (ev && ev.userMessage !== undefined && typeof ev.userMessage !== 'string' && !(ev.userMessage && typeof ev.userMessage === 'object')) {
      error('INVALID_ACTION', '`userMessage` precisa ser string', surface.id, `/components/${c.id}/action`)
      return
    }
    const bad = unknownCall(action)
    if (bad) {
      error('INVALID_FUNCTION_CALL', `função "${bad}" não está no catálogo nem foi registrada pelo host`, surface.id, `/components/${c.id}/action`)
      return
    }
    if (action.functionCall) {
      const fc = action.functionCall
      const call = fc.call ?? fc['@call']
      try {
        // função local: roda no cliente e não vai ao agente (a especificação não tem envelope para isso)
        const result = ctx(surface, scope).resolveAction(action, { userActivation }) as any
        opts.onLocalFunction?.({ call, result, surfaceId: surface.id, sourceComponentId: c.id })
      } catch (e) {
        error('EXECUTION_ERROR', `${call}: ${(e as Error).message}`, surface.id, `/components/${c.id}/action`)
      }
      return
    }
    let resolved: any
    try {
      // o web_core resolve o context (@path/@call) no escopo do item
      resolved = ctx(surface, scope).resolveAction(action, { userActivation })
    } catch (e) {
      error('EXPRESSION_ERROR', (e as Error).message, surface.id, `/components/${c.id}/action`)
      return
    }
    void surface.model
      .dispatchAction(resolved, c.id, options.metadata as any)
      .catch((e: Error) => error('VALIDATION_FAILED', e.message, surface.id, `/components/${c.id}/action`))
  }

  /** Limites anti-abuso: devolve o motivo quando a mensagem passa de algum limite. */
  function overLimit(env: A2uiEnvelope): { message: string; surfaceId?: string } | null {
    const m = env?.createSurface ?? env?.updateComponents
    if (m?.components && Array.isArray(m.components)) {
      const existing = env.updateComponents ? surfaces[m.surfaceId]?.components ?? {} : {}
      const ids = new Set([...Object.keys(existing), ...m.components.map((c: any) => c?.id)])
      if (ids.size > limits.maxComponents) return { message: `limite de ${limits.maxComponents} componentes por surface excedido (${ids.size})`, surfaceId: m.surfaceId }
    }
    const data = env?.updateDataModel?.value ?? env?.createSurface?.dataModel
    if (data !== undefined) {
      const size = JSON.stringify(data)?.length ?? 0
      if (size > limits.maxDataBytes) return { message: `limite de ${limits.maxDataBytes} bytes do data model excedido (${size})`, surfaceId: (env.updateDataModel ?? env.createSurface).surfaceId }
    }
    return null
  }

  function process(env: A2uiEnvelope | A2uiEnvelope[]) {
    for (const one of Array.isArray(env) ? env : [env]) {
      const over = overLimit(one)
      if (over) {
        opts.onError?.({ version: '1.0', error: { code: 'VALIDATION_FAILED', message: over.message, ...(over.surfaceId ? { surfaceId: over.surfaceId } : {}) } })
        continue
      }
      processor.processMessages(toCoreEnvelope(one) as any)
    }
  }

  /**
   * Consome um stream (SSE/JSONL ou envelopes já parseados) até o fim. Pedaços de texto podem cortar linhas:
   * o resto fica no buffer até a próxima quebra.
   */
  async function processStream(stream: AsyncIterable<string | Uint8Array | A2uiEnvelope>) {
    let buf = ''
    const dec = typeof TextDecoder !== 'undefined' ? new TextDecoder() : null
    const flush = (final: boolean) => {
      const lines = buf.split(/\r?\n/)
      buf = final ? '' : lines.pop() ?? ''
      for (const env of parseJsonl(lines.join('\n'))) process(env)
    }
    for await (const chunk of stream) {
      if (typeof chunk === 'string' || chunk instanceof Uint8Array) {
        buf += typeof chunk === 'string' ? chunk : dec ? dec.decode(chunk, { stream: true }) : String(chunk)
        flush(false)
      } else process(chunk)
    }
    flush(true)
  }

  function reset() {
    for (const id of Object.keys(surfaces)) detach(id)
    processor.model.dispose()
    reported.clear()
    boot()
  }

  return {
    surfaces,
    process,
    processStream,
    reset,
    resolve,
    failingChecks,
    validation,
    dispatch,
    write,
    error,
    catalogId: opts.catalogId,
    allowSensitive: !!opts.allowSensitive,
    dev: !!opts.dev,
    limits,
    isUrlAllowed,
    capabilities: () => rendererCapabilities(opts),
    /** MessageProcessor do web_core, para integrações avançadas (RPC, capabilities com catálogo inline) */
    get processor() {
      return processor
    },
  }
}

export type A2uiRuntime = ReturnType<typeof createA2uiRuntime>

/** Nome da API do plano (seção 2.3): mesmo objeto que `createA2uiRuntime`. */
export const createA2uiRenderer = createA2uiRuntime
export type A2uiRenderer = A2uiRuntime
