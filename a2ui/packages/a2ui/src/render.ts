/**
 * Renderização A2UI: componente do catálogo → componente V* da ui-nova.
 * O mapeamento sai dos metadados do catálogo (x-ui_nova: component, bind, events, slots), então
 * quase tudo é genérico. Só os 6 primitivos do adapter (Text, Row, Column, List, Divider, Image) e
 * Tabs têm código próprio, como no plano (seção 3).
 */
import { h, type VNode, type VNodeChild } from 'vue'
import * as Nova from 'vueui-nova-kit'
import runtimeCatalog from './generated/runtime-catalog.json'
import { inlineMd } from './md'
import { absPath, getAt, SENSITIVE_COMPONENTS, type A2uiComponent, type A2uiRuntime, type A2uiSurfaceState } from './runtime'

interface Bind {
  prop: string
  as: string
  event: string
}

interface CatalogEntry {
  component: string | null
  primitive: boolean
  bind: Bind | null
  extraBinds?: Bind[] | null
  sensitive?: boolean
  dates?: string[]
  icons?: string[]
  events: Record<string, string> | null
  slots: Record<string, string> | null
  checkable: boolean
  iconify: string[]
  props: string[]
}
const CATALOG = runtimeCatalog.components as unknown as Record<string, CatalogEntry>
/**
 * Padrões do adapter para props da lib que o catálogo não expõe (ex.: a toolbar de demo do VTable,
 * com busca e "Add user", não faz sentido numa surface gerada por agente).
 */
const ADAPTER_DEFAULTS: Record<string, Record<string, unknown>> = {
  Table: { showToolbar: false, showActions: false },
}
/** D8: token semântico → variável de cor da lib. */
const COLOR_VAR: Record<string, string> = {
  primary: 'var(--v-color-primary)',
  info: 'var(--v-color-info-base)',
  success: 'var(--v-color-success-base)',
  warning: 'var(--v-color-warning-base)',
  danger: 'var(--v-color-error-base)',
  neutral: 'var(--v-color-text-muted)',
}
const COLOR_PROPS = (runtimeCatalog as { colorProps?: string[] }).colorProps ?? []
function applyColorTokens(props: Record<string, any>) {
  for (const p of COLOR_PROPS) {
    const [head, leaf] = p.includes('.') ? p.split('.') : [p, '']
    if (!leaf) {
      if (typeof props[head!] === 'string') props[head!] = COLOR_VAR[props[head!]] ?? undefined
    } else if (Array.isArray(props[head!])) {
      props[head!] = props[head!].map((it: any) => (it && typeof it[leaf] === 'string' ? { ...it, [leaf]: COLOR_VAR[it[leaf]] ?? undefined } : it))
    }
  }
}
// ------------------------------------------------------------------ conversões por caminho (a.b.c; arrays implícitos)
function mapPath(obj: any, parts: string[], fn: (v: any) => any): any {
  if (obj == null) return obj
  if (Array.isArray(obj)) return obj.map((it) => mapPath(it, parts, fn))
  if (!parts.length) return fn(obj)
  if (typeof obj !== 'object') return obj
  const [head, ...rest] = parts
  if (!(head! in obj)) return obj
  return { ...obj, [head!]: rest.length ? mapPath(obj[head!], rest, fn) : Array.isArray(obj[head!]) ? obj[head!].map(fn) : fn(obj[head!]) }
}
/** ISO 8601 (fio) → Date (lib). Valores inválidos ficam como estão. */
const toDate = (v: any) => {
  if (typeof v !== 'string' && typeof v !== 'number') return v
  const d = new Date(typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) ? `${v}T00:00:00` : v)
  return Number.isNaN(d.getTime()) ? v : d
}
/** Date (lib) → ISO no fio: só a data quando não há hora. */
export function toWire(v: any): any {
  if (v instanceof Date) {
    if (Number.isNaN(v.getTime())) return null
    const pad = (n: number) => String(n).padStart(2, '0')
    const day = `${v.getFullYear()}-${pad(v.getMonth() + 1)}-${pad(v.getDate())}`
    return v.getHours() || v.getMinutes() || v.getSeconds() ? v.toISOString() : day
  }
  if (Array.isArray(v)) return v.map(toWire)
  if (v && typeof v === 'object' && Object.getPrototypeOf(v) === Object.prototype) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, toWire(x)]))
  return v
}
/** Ícones aninhados (itens de menus, timelines, árvores): nome do registry → IconifyIcon, em qualquer profundidade. */
function resolveIconsDeep(v: any, depth = 0): any {
  if (depth > 8 || v == null || typeof v !== 'object') return v
  if (Array.isArray(v)) return v.map((x) => resolveIconsDeep(x, depth + 1))
  if (Object.getPrototypeOf(v) !== Object.prototype) return v
  const out: Record<string, any> = {}
  for (const [k, x] of Object.entries(v)) out[k] = /icon$/i.test(k) && typeof x === 'string' ? Nova.resolveIconName(x) ?? undefined : resolveIconsDeep(x, depth + 1)
  return out
}
const URL_KEYS = new Set(['src', 'url', 'avatar', 'image', 'imageUrl', 'thumbnail'])
const NAV_KEYS = new Set(['href', 'to'])
/** Política de URL em dados estruturados: navegação só por action; imagens só pela allowlist do host. */
function sanitizeUrls(v: any, allow: (u: string) => boolean, depth = 0): any {
  if (depth > 8 || v == null || typeof v !== 'object') return v
  if (Array.isArray(v)) return v.map((x) => sanitizeUrls(x, allow, depth + 1))
  if (Object.getPrototypeOf(v) !== Object.prototype) return v
  const out: Record<string, any> = {}
  for (const [k, x] of Object.entries(v)) {
    if (NAV_KEYS.has(k)) continue
    if (URL_KEYS.has(k) && typeof x === 'string') {
      if (allow(x)) out[k] = x
      continue
    }
    out[k] = sanitizeUrls(x, allow, depth + 1)
  }
  return out
}

const RESERVED = new Set(['id', 'component', 'weight', '@checks', '@accessibility', 'child', 'children', '__from'])

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const camel = (s: string) => s.replace(/[-:](\w)/g, (_, c: string) => c.toUpperCase())
const listener = (evt: string) => (evt.startsWith('update:') ? `onUpdate:${evt.slice(7)}` : `on${cap(camel(evt))}`)
const componentProps = (comp: any): Record<string, unknown> => {
  const p = comp?.props
  return Array.isArray(p) ? Object.fromEntries(p.map((k: string) => [k, true])) : p || {}
}

const TEXT_TAG: Record<string, string> = { 'display-1': 'p', 'display-2': 'p', h1: 'h3', h2: 'h3', h3: 'h4', h4: 'h5', h5: 'h6' }
const TEXT_SIZE: Record<string, string> = {
  'display-1': 'display-1', 'display-2': 'display-2', h1: 'h1', h2: 'h2', h3: 'h3', h4: 'h4', h5: 'h5',
  'body-large': 'text-large', body: 'text-medium', 'body-small': 'text-small', caption: 'caption',
}
const TONE: Record<string, string> = {
  default: 'inherit' /* herda a cor do container (ex.: texto branco dentro do Button primary) */, muted: 'var(--v-color-text-muted)', primary: 'var(--v-color-primary-text)',
  success: 'var(--v-color-success-strong)', warning: 'var(--v-color-warning-strong)', danger: 'var(--v-color-error-strong)',
}
const JUSTIFY: Record<string, string> = { start: 'flex-start', center: 'center', end: 'flex-end', spaceBetween: 'space-between', spaceAround: 'space-around', spaceEvenly: 'space-evenly', stretch: 'stretch' }
const ALIGN: Record<string, string> = { start: 'flex-start', center: 'center', end: 'flex-end', stretch: 'stretch', baseline: 'baseline' }
const space = (g: unknown, fallback: string) => `var(--v-space-${String(g ?? fallback)})`

export function renderSurface(rt: A2uiRuntime, surface: A2uiSurfaceState): VNode {

  const fallback = (text: string, key: string) => h('div', { class: 'a2-fallback', role: 'note', key }, text)
  /** placeholder sem espaço no layout (filho ainda não chegou, tipo desconhecido, ciclo) */
  const placeholder = (id: string, state: string, key: string, parent: string) =>
    h('span', { key, class: 'a2-placeholder', hidden: true, 'data-a2ui-state': state, ...(rt.dev ? { 'data-a2ui-id': id, 'data-a2ui-parent': parent } : {}) })

  function child(id: string | undefined, scope: string, parent = '', chain: string[] = []): VNodeChild {
    if (!id) return null
    const c = surface.components[id]
    // chegada progressiva: o filho pode vir numa mensagem seguinte; até lá não ocupa espaço
    if (!c) return placeholder(id, 'pending', `missing:${id}${scope}`, parent)
    return node(c, scope, parent, chain)
  }

  function childList(list: any, scope: string, parent = '', chain: string[] = []): VNodeChild[] {
    if (Array.isArray(list)) return list.map((id) => child(id, scope, parent, chain))
    if (list && typeof list === 'object' && list.componentId) {
      const base = absPath(String(list.path), scope)
      const arr = getAt(surface.data, base)
      if (!Array.isArray(arr)) return []
      return arr.map((_, i) => child(list.componentId, `${base}/${i}`, parent, chain))
    }
    return []
  }

  /**
   * `chain` é a cadeia de ancestrais (id@escopo). Ela viaja junto com os slots, que o Vue renderiza depois,
   * então ciclos e profundidade são detectados mesmo quando o filho é montado por outro componente.
   */
  function node(c: A2uiComponent, scope: string, parent = '', chain: string[] = []): VNodeChild {
    const key = `${c.id}@${scope}`
    if (chain.includes(key)) {
      rt.error('CYCLIC_REFERENCE', `ciclo de componentes em “${c.id}”`, surface.id, `/components/${c.id}`)
      return placeholder(c.id, 'cyclic', `cycle:${key}`, parent)
    }
    if (chain.length >= rt.limits.maxDepth) {
      rt.error('VALIDATION_FAILED', `profundidade máxima (${rt.limits.maxDepth}) excedida em “${c.id}”`, surface.id, `/components/${c.id}`)
      return fallback('Profundidade máxima da surface excedida', `depth:${key}`)
    }
    const out = renderNode(c, scope, key, parent, [...chain, key])
    if (out && typeof out === 'object' && !Array.isArray(out) && (out as VNode).props?.['data-a2ui-state']) return out
    // modo dev: marca cada nó com o id A2UI (para testes e inspeção); nunca vira id de DOM
    return rt.dev
      ? h('div', { key: `dev:${key}:${c.component}`, class: 'a2-node', 'data-a2ui-id': c.id, 'data-a2ui-type': c.__from ?? c.component, 'data-a2ui-scope': scope, 'data-a2ui-parent': parent, 'data-a2ui-state': 'resolved' }, [out])
      : out
  }

  function renderNode(c: A2uiComponent, scope: string, key: string, parent: string, chain: string[]): VNodeChild {
    const R = (v: any) => rt.resolve(v, surface, scope)
    const weight = c.weight != null ? { flex: `${c.weight} 1 0`, minWidth: 0 } : undefined
    // `accessibility` sem @ (grafia antiga) também vale
    const rawA11y = c['@accessibility'] ?? c.accessibility
    const a11y = rawA11y ? R(rawA11y) ?? {} : {}
    /** atributos ARIA para os primitivos (elementos nativos) */
    const aria: Record<string, string> = {}
    if (a11y.label) aria['aria-label'] = String(a11y.label)
    if (a11y.description) aria['aria-description'] = String(a11y.description)
    if (a11y.live) aria['aria-live'] = String(a11y.live)
    if (a11y.hidden === true) aria['aria-hidden'] = 'true'
    const local = surface.local
    const tKey = `${c.id}@${scope}`

    // ---------------- primitivos do adapter
    switch (c.component) {
      case 'Text': {
        const variant = c.variant || 'body'
        return h(TEXT_TAG[variant] || 'p', {
          key,
          ...aria,
          class: 'a2-text',
          style: {
            fontSize: `var(--v-font-size-${TEXT_SIZE[variant] || 'text-medium'})`,
            color: TONE[c.tone || 'default'],
            fontWeight: c.fontWeight ? `var(--v-font-weight-${c.fontWeight})` : /^h|display/.test(variant) ? 'var(--v-font-weight-semibold)' : undefined,
            ...weight,
          },
          innerHTML: inlineMd(String(R(c.text) ?? ''), rt.isUrlAllowed),
        })
      }
      case 'Row':
      case 'Column':
        return h(
          'div',
          {
            key,
            ...aria,
            class: c.component === 'Row' ? 'a2-row' : 'a2-col',
            style: {
              gap: space(c.gap, c.component === 'Row' ? '3' : '4'),
              justifyContent: JUSTIFY[c.justify || 'start'],
              alignItems: ALIGN[c.align || (c.component === 'Row' ? 'center' : 'stretch')],
              flexWrap: c.wrap ? 'wrap' : undefined,
              ...weight,
            },
          },
          childList(c.children, scope, c.id, chain),
        )
      case 'List':
        return h('div', { key, ...aria, class: ['a2-list', { 'a2-list--dividers': c.dividers, 'a2-list--h': c.direction === 'horizontal' }], role: 'list', style: { gap: space(c.gap, '2'), ...weight } },
          childList(c.children, scope, c.id, chain).map((n, i) => h('div', { role: 'listitem', class: 'a2-list__item', key: i }, [n])))
      case 'Divider':
        return h('hr', { key, ...aria, class: ['a2-divider', { 'a2-divider--v': c.axis === 'vertical' }] })
      case 'Image': {
        const src = String(R(c.url ?? c.src) ?? '')
        if (!rt.isUrlAllowed(src)) {
          rt.error('VALIDATION_FAILED', `URL de imagem recusada pela política de URL do host: ${src.slice(0, 80)}`, surface.id, `/components/${c.id}/url`)
          return fallback('Imagem bloqueada pela política de URL', key)
        }
        const decorative = R(c.decorative) === true
        return h('img', {
          key,
          src,
          alt: decorative ? '' : R(c.alt) ?? a11y.label ?? '',
          ...(decorative ? { 'aria-hidden': 'true' } : {}),
          class: 'a2-image',
          style: {
            objectFit: c.fit || 'cover',
            borderRadius: c.radius === 'full' ? '9999px' : c.radius ? `${c.radius}px` : undefined,
            aspectRatio: c.aspectRatio && c.aspectRatio !== 'auto' ? c.aspectRatio.replace(':', ' / ') : undefined,
            ...weight,
          },
        })
      }
    }

    // ---------------- D4: Modal do catálogo básico (gatilho + conteúdo, estado aberto local)
    if (c.__from === 'Modal' && (c.trigger || c.content)) {
      const open = !!local[tKey]
      return h('div', { key, class: 'a2-modal-compat' }, [
        h('span', { class: 'a2-modal-compat__trigger', onClickCapture: () => (local[tKey] = true) }, [child(c.trigger, scope, c.id, chain)]),
        h(
          (Nova as Record<string, any>).VDialog,
          { modelValue: open, 'onUpdate:modelValue': (v: boolean) => (local[tKey] = v), title: R(c.title) ?? undefined },
          { default: () => (open ? child(c.content, scope, c.id, chain) : null) },
        ),
      ])
    }

    // ---------------- componentes da ui-nova
    const def = CATALOG[c.component]
    if ((def?.sensitive || SENSITIVE_COMPONENTS.includes(c.component)) && !rt.allowSensitive) {
      rt.error('VALIDATION_FAILED', `${c.component} exige opt-in do host (decisão D11)`, surface.id, `/components/${c.id}`)
      return fallback(`${c.component} bloqueado: inputs sensíveis exigem opt-in do host (D11)`, key)
    }
    if (!def || !def.component) {
      rt.error('UNKNOWN_COMPONENT_TYPE', `componente fora do catálogo: ${c.component}`, surface.id, `/components/${c.id}/component`)
      return placeholder(c.id, 'unknown-type', key, parent)
    }
    const Comp = (Nova as Record<string, any>)[def.component]
    if (!Comp) return fallback(`${def.component} não está exportado pela lib`, key)
    const known = componentProps(Comp)

    const slotKeys = new Set(Object.values(def.slots || {}).map((v) => v.replace(/^label:/, '')))
    const eventKeys = new Set(Object.values(def.events || {}))
    const props: Record<string, any> = { key, ...ADAPTER_DEFAULTS[c.component] }
    for (const [k, v] of Object.entries(c)) {
      if (RESERVED.has(k) || slotKeys.has(k) || eventKeys.has(k) || k === def.bind?.as || k.startsWith('@')) continue
      props[k] = R(v)
    }
    for (const p of def.iconify) if (typeof props[p] === 'string') props[p] = Nova.resolveIconName(props[p]) // D7: registry da lib
    if (def.icons?.length) for (const k of new Set(def.icons.map((p) => p.split('.')[0]!))) props[k] = resolveIconsDeep(props[k])
    for (const k of Object.keys(props)) if (props[k] && typeof props[k] === 'object') props[k] = sanitizeUrls(props[k], rt.isUrlAllowed)
    for (const k of ['src', 'avatar']) if (typeof props[k] === 'string' && !rt.isUrlAllowed(props[k])) delete props[k]
    applyColorTokens(props)
    // D10: rows livres, mas cada coluna precisa existir em alguma linha
    if (c.component === 'Table' && Array.isArray(props.columns) && Array.isArray(props.rows) && props.rows.length) {
      for (const col of props.columns) {
        if (col?.key && !props.rows.some((r: any) => r && col.key in r))
          rt.error('VALIDATION_FAILED', `coluna "${col.key}" não existe em nenhuma linha de rows`, surface.id, `/components/${c.id}/columns`)
      }
    }
    if (weight) props.style = weight
    if (a11y.label) {
      if ('ariaLabel' in known) props.ariaLabel = a11y.label
      else props['aria-label'] = a11y.label
    }
    if (a11y.live) props['aria-live'] = a11y.live
    let describedBy: VNode | null = null
    if (a11y.description) {
      if ('ariaDescribedby' in known) {
        const did = `a2d-${surface.id}-${c.id}${scope.replace(/[^\w]/g, '_')}`
        props.ariaDescribedby = did
        describedBy = h('span', { id: did, class: 'a2-sr-only', key: `${key}:desc` }, String(a11y.description))
      } else props['aria-description'] = a11y.description
    }
    // como na especificação, `hidden` vale para qualquer componente (o agente decide; o validador avisa em focáveis)
    if (a11y.hidden === true) props['aria-hidden'] = 'true'

    // binding de valor → data model local
    const failing = rt.failingChecks(c, surface, scope)
    const binds = [def.bind, ...(def.extraBinds || [])].filter(Boolean) as Bind[]
    for (const b of binds) {
      const raw = c[b.as]
      const bound = raw && typeof raw === 'object' && '@path' in raw
      const lk = `${tKey}:${b.as}`
      // sem @path o valor é estado local da UI (o usuário ainda interage; nada vai ao data model)
      props[b.prop] = !bound && lk in local ? local[lk] : R(raw)
      props[listener(b.event)] = (v: unknown) => {
        if (bound) rt.write(surface, absPath(String(raw['@path']), scope), toWire(v))
        else local[lk] = v
        surface.touched[tKey] = true
      }
    }
    // datas: ISO no fio → Date na lib (o caminho usa o nome do fio; o valor ligado vai para a prop da lib)
    for (const p of def.dates || []) {
      const [head, ...rest] = p.split('.')
      const prop = binds.find((b) => b.as === head)?.prop ?? head!
      if (props[prop] != null) props[prop] = rest.length ? mapPath(props[prop], rest, toDate) : toDate(props[prop])
    }
    if (binds.length) {
      if (failing.length && surface.touched[tKey] && 'errorMessage' in known) props.errorMessage = failing[0]
    } else if (failing.length && c.component === 'Button') {
      props.disabled = true
      props.title = failing[0]
    }

    // eventos do V* → action para o agente
    for (const [evt, actionKey] of Object.entries(def.events || {})) {
      if (!c[actionKey]) continue
      props[listener(evt)] = () => {
        if (c.component === 'Button' && failing.length) return
        rt.dispatch(c[actionKey], c, surface, scope)
      }
    }

    // slots
    const slots: Record<string, () => VNodeChild> = {}
    for (const [slot, from] of Object.entries(def.slots || {})) {
      if (from.startsWith('label:')) {
        const v = R(c[from.slice(6)])
        if (v != null) slots[slot] = () => String(v)
      } else if (from === 'tabs') {
        const tabs = (c.tabs || []) as { value: string; label: string; icon?: string; child?: string }[]
        // VTabs recebe o nome do ícone (string) e resolve no próprio mapa
        props.items = tabs.map((t) => ({ value: t.value, label: R(t.label), icon: typeof t.icon === 'string' ? t.icon : undefined }))
        const active = props[def.bind?.prop || 'modelValue'] ?? tabs[0]?.value
        const tab = tabs.find((t) => String(t.value) === String(active))
        slots[slot] = () => (tab?.child ? child(tab.child, scope, c.id, chain) : null)
      } else if (from === 'child' && c.child) {
        slots[slot] = () => child(c.child, scope, c.id, chain)
      } else if (from === 'children' && c.children) {
        slots[slot] = () => childList(c.children, scope, c.id, chain)
      } else if (c[from] != null) {
        const v = c[from]
        slots[slot] = () => (Array.isArray(v) ? v.map((id: string) => child(id, scope, c.id, chain)) : child(v, scope, c.id, chain))
      }
    }

    const vnode = h(Comp, props, slots)
    return describedBy ? [vnode, describedBy] : vnode
  }

  const root = surface.components.root
  return h('div', { class: 'a2-surface', 'data-surface-id': surface.id }, [root ? node(root, '', '', []) : fallback('A surface não tem componente “root”.', 'noroot')])
}
