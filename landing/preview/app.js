/*
 * Proposta de landing do ui-nova, com motion.
 * Página de prévia: usa o build real da lib (nova.js / nova.css) e os templates pré-compilados em render.js.
 * O que vale para o site está em landing.css, motion.js e no setup do componente Landing, logo abaixo.
 */
import * as Vue from './vue.js'
import * as Nova from './nova.js'
import { useLandingMotion } from './motion.js'

const { computed, createApp, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } = Vue
const templates = window.__tpl

const DOCS = 'https://uinova.walderpinheiro.com.br'

/* abre uma página do site real em outra aba */
function go(path) {
  const a = document.createElement('a')
  a.href = DOCS + path
  a.target = '_blank'
  a.rel = 'noopener'
  document.body.appendChild(a)
  a.click()
  a.remove()
}

const stroke = (d) => ({
  body: `<path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  width: 24,
  height: 24,
})
const registry = Nova.iconRegistry || {}
const icons = {
  search: registry.search || stroke('M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-3.6-3.6'),
  sun: registry.sun || stroke('M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19'),
  moon: registry.moon || stroke('M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z'),
  arrow: stroke('M5 12h14M13 6l6 6-6 6'),
}

/* ---------- realce de sintaxe (port de docs/app/utils/highlight.ts) ---------- */
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const RULES = {
  ts: [
    [/\/\/[^\n]*|\/\*[\s\S]*?\*\//y, 'c'],
    [/'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`/y, 's'],
    [/\b(?:import|from|export|default|const|let|var|function|return|if|else|new|type|interface|as|await|async|true|false|null|undefined)\b/y, 'k'],
    [/\b\d+(?:\.\d+)?\b/y, 'n'],
    [/\b[A-Z][A-Za-z0-9]*\b/y, 't'],
    [/[A-Za-z_$][\w$]*(?=\()/y, 'f'],
  ],
}
function tokenize(src, rules) {
  let out = ''
  let i = 0
  let plain = ''
  outer: while (i < src.length) {
    for (const [re, cls] of rules) {
      re.lastIndex = i
      const m = re.exec(src)
      if (m && m.index === i && m[0].length) {
        out += esc(plain)
        plain = ''
        out += `<span class="tk-${cls}">${esc(m[0])}</span>`
        i += m[0].length
        continue outer
      }
    }
    plain += src[i]
    i++
  }
  return out + esc(plain)
}
function highlightHtml(src) {
  return src.replace(
    /(<script[^>]*>)([\s\S]*?)(<\/script>)|(<!--[\s\S]*?-->)|(<\/?)([A-Za-z][\w.-]*)((?:\s+[^\s=>/]+(?:=(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*(\/?>)|([^<]+)/g,
    (m, so, sb, sc, comment, open, tag, attrs, close, text) => {
      if (so) return highlightHtml(so) + tokenize(sb, RULES.ts) + highlightHtml(sc)
      if (comment) return `<span class="tk-c">${esc(comment)}</span>`
      if (tag) {
        const a = (attrs || '').replace(
          /(\s+)([^\s=]+)(?:=("[^"]*"|'[^']*'|[^\s>]+))?/g,
          (_, sp, name, val) => `${sp}<span class="tk-a">${esc(name)}</span>${val ? `=<span class="tk-s">${esc(val)}</span>` : ''}`,
        )
        return `<span class="tk-p">${esc(open)}</span><span class="tk-t">${esc(tag)}</span>${a}<span class="tk-p">${esc(close.trim() === '/>' ? ' />' : close)}</span>`
      }
      return esc(text ?? m)
    },
  )
}

/* copia texto; só confirma quando a cópia deu certo */
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    try {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.setAttribute('readonly', '')
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      const ok = document.execCommand('copy')
      ta.remove()
      return ok
    } catch {
      return false
    }
  }
}

/* ---------- componentes do site ---------- */
const DocLink = {
  props: { to: { type: String, required: true } },
  setup(props, { slots }) {
    return () => Vue.h('a', { href: DOCS + props.to, target: '_blank', rel: 'noopener' }, slots.default?.())
  },
}

const SiteLogo = { render: templates.logo(Vue) }

const CodeBlock = {
  props: { code: { type: String, required: true }, lang: { type: String, default: 'vue' }, title: { type: String, default: '' } },
  setup(props) {
    const html = computed(() => highlightHtml(props.code))
    const copied = ref(false)
    let timer
    async function copy() {
      if (!(await copyText(props.code))) return
      copied.value = true
      clearTimeout(timer)
      timer = setTimeout(() => (copied.value = false), 1600)
    }
    onBeforeUnmount(() => clearTimeout(timer))
    return { html, copied, copy }
  },
  render: templates.code(Vue),
}

/* tema: data-theme no <html>, como no site. Onde há View Transitions, o tema novo abre em círculo a partir do botão. */
const theme = ref(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
function flipTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  document.documentElement.dataset.theme = theme.value
  try {
    localStorage.setItem('v-theme', theme.value)
  } catch {
    /* sem armazenamento: o tema vale só para esta visita */
  }
}
const ThemeToggle = {
  setup() {
    const label = computed(() => (theme.value === 'dark' ? 'Mudar para tema claro' : 'Mudar para tema escuro'))
    function toggle(event) {
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
      if (!document.startViewTransition || calm) {
        flipTheme()
        return
      }
      const root = document.documentElement
      const box = event.currentTarget.getBoundingClientRect()
      const x = box.left + box.width / 2
      const y = box.top + box.height / 2
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
      root.style.setProperty('--site-vt-x', `${x}px`)
      root.style.setProperty('--site-vt-y', `${y}px`)
      root.style.setProperty('--site-vt-r', `${Math.ceil(r)}px`)
      root.classList.add('site-theme-vt')
      const done = () => root.classList.remove('site-theme-vt')
      try {
        document
          .startViewTransition(async () => {
            flipTheme()
            await nextTick()
          })
          .finished.then(done, done)
      } catch {
        done()
        flipTheme()
      }
    }
    return { label, toggle, icons }
  },
  render: templates.toggle(Vue),
}

const SiteHeader = {
  setup() {
    const isMac = ref(false)
    /* ao rolar, o cabeçalho ganha só a linha de baixo */
    const scrolled = ref(false)
    const onScroll = () => (scrolled.value = window.scrollY > 8)
    onMounted(() => {
      isMac.value = /Mac|iPhone|iPad/.test(navigator.platform)
      onScroll()
      window.addEventListener('scroll', onScroll, { passive: true })
    })
    onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

    /* pílula que desliza até o link sob o ponteiro ou com foco */
    const nav = ref(null)
    const hover = ref({ on: false, x: 0, w: 0 })
    function trackLink(event) {
      const link = event.target.closest?.('.hdr__link')
      if (!link || !nav.value) return
      hover.value = { on: true, x: link.offsetLeft, w: link.offsetWidth }
    }
    const releaseLink = () => (hover.value = { ...hover.value, on: false })
    const links = [
      { to: '/docs', label: 'Docs' },
      { to: '/docs/components/vbutton', label: 'Componentes' },
      { to: '/docs/ia', label: 'IA' },
      { to: '/docs/tema', label: 'Temas' },
      { to: '/docs/customizacao', label: 'Tokens' },
    ]
    return { isMac, scrolled, nav, hover, trackLink, releaseLink, links, icons, go }
  },
  render: templates.header(Vue),
}

/* ---------- a landing ---------- */
const Landing = {
  setup() {
    /* números medidos no pacote da lib (v11): componentes e composables exportados, exemplos em src/components
       e tokens --v-* definidos na folha de estilos */
    const version = '1.1.0'
    const componentTotal = 103
    const moduleTotal = 9
    const storyCount = 821
    const tokenCount = 867

    const landing = ref(null)
    const int = (n) => Math.round(n).toLocaleString('pt-BR')

    /* título do hero: uma palavra por vez */
    const titleLines = [
      ['Componentes', 'Vue', '3'],
      ['com', 'motion', 'de', 'fábrica.'],
    ]

    /* comando de instalação (hero e terminal) */
    const installCode = 'npm install vueui-nova-kit'
    const copied = ref(false)
    let copyTimer
    async function copyInstall() {
      if (!(await copyText(installCode))) return
      copied.value = true
      clearTimeout(copyTimer)
      copyTimer = setTimeout(() => (copied.value = false), 1600)
    }

    /* estado dos cards do hero (componentes reais) */
    const plan = ref('pro')
    const planOptions = [
      { value: 'starter', label: 'Starter' },
      { value: 'pro', label: 'Pro · R$ 49/mês' },
      { value: 'team', label: 'Team' },
      { value: 'enterprise', label: 'Enterprise' },
    ]
    const inbox = ref(12)
    const tab = ref('visao')
    const tabItems = [
      { value: 'visao', label: 'Visão geral' },
      { value: 'uso', label: 'Uso' },
      { value: 'faturas', label: 'Faturas' },
    ]
    const tabNote = {
      visao: 'Tudo em dia. Próxima cobrança em 12 de dez.',
      uso: '330 de 500 builds usados neste mês.',
      faturas: '3 faturas pagas · nenhuma em aberto.',
    }
    const period = ref('7d')
    const periodOptions = [
      { value: '7d', label: '7d' },
      { value: '30d', label: '30d' },
    ]
    const chartSets = {
      '7d': {
        total: 412,
        data: [
          { label: 'S', value: 32, display: '32k' },
          { label: 'T', value: 48, display: '48k' },
          { label: 'Q', value: 41, display: '41k' },
          { label: 'Q', value: 66, display: '66k' },
          { label: 'S', value: 54, display: '54k' },
          { label: 'S', value: 72, display: '72k' },
          { label: 'D', value: 60, display: '60k' },
        ],
      },
      '30d': {
        total: 1684,
        data: [
          { label: '1', value: 44, display: '44k' },
          { label: '5', value: 38, display: '38k' },
          { label: '10', value: 57, display: '57k' },
          { label: '15', value: 49, display: '49k' },
          { label: '20', value: 70, display: '70k' },
          { label: '25', value: 63, display: '63k' },
          { label: '30', value: 78, display: '78k' },
        ],
      },
    }
    const chartData = computed(() => (chartSets[period.value] ?? chartSets['7d']).data)
    const chartActive = ref(5)
    const installs = ref(chartSets['7d'].total)
    const installsLabel = computed(() =>
      installs.value < 1000 ? `${Math.round(installs.value)}k` : `${(installs.value / 1000).toFixed(1).replace('.', ',')} mi`,
    )
    const quota = ref(66)

    /* publicação em andamento (VTimeline com running, progress e mono).
       deployAt conta em passos: a parte inteira é o passo atual, a fração é o avanço dele. */
    const DEPLOY = [
      { id: 'build', title: 'Build', log: 'vite build', seconds: 2.4 },
      { id: 'testes', title: 'Testes', log: '1.165 passando', seconds: 6.1 },
      { id: 'borda', title: 'Borda', log: 'copiando para 14 regiões', seconds: 1.1 },
    ]
    const deployAt = ref(1.35)
    const deployRunning = computed(() => deployAt.value < DEPLOY.length)
    const deployIndex = computed(() => Math.min(DEPLOY.length - 1, Math.floor(deployAt.value)))
    const deployProgress = computed(() => Math.min(1, deployAt.value - deployIndex.value))
    const deployItems = computed(() =>
      DEPLOY.map((step, i) => {
        const finished = !deployRunning.value || i < deployIndex.value
        const current = !finished && i === deployIndex.value
        return {
          id: step.id,
          title: step.title,
          description: finished || current ? step.log : undefined,
          time: finished ? `${String(step.seconds).replace('.', ',')}s` : undefined,
          state: finished ? 'complete' : current ? 'current' : 'upcoming',
        }
      }),
    )
    const deployStatus = computed(() => (deployRunning.value ? 'Publicando' : 'No ar'))
    function tickDeploy() {
      // depois do último passo, fica "No ar" por um tempo e recomeça
      deployAt.value = deployAt.value >= DEPLOY.length + 1 ? 0 : Math.round((deployAt.value + 0.08) * 100) / 100
    }

    /* VSelect aberto: o painel é o real. O card acompanha: encolhe quando o painel fecha e a demonstração o reabre. */
    const selectWrap = ref(null)
    const selectOpen = ref(false)
    const selectTrigger = () => selectWrap.value?.querySelector('.v-select__trigger, button[aria-haspopup]')
    const readSelect = () => (selectOpen.value = selectTrigger()?.getAttribute('aria-expanded') === 'true')
    function openSelect() {
      const trigger = selectTrigger()
      if (!trigger || trigger.getAttribute('aria-expanded') === 'true') return
      // não tira o foco de quem está usando outra parte da página
      const active = document.activeElement
      if (active && active !== document.body && !active.closest?.('.stage')) return
      trigger.click()
    }
    let selectWatch
    onMounted(() => {
      if (selectWrap.value && 'MutationObserver' in window) {
        selectWatch = new MutationObserver(readSelect)
        selectWatch.observe(selectWrap.value, { attributes: true, subtree: true, attributeFilter: ['aria-expanded'] })
      }
      requestAnimationFrame(() => {
        openSelect()
        nextTick(readSelect)
      })
    })

    /* Os componentes do hero se demonstram sozinhos: a cada passo um deles muda de estado. */
    const live = ref('')
    let liveTimer
    const pick = (value) => {
      openSelect()
      plan.value = value
    }
    const acts = [
      ['tabs', () => (tab.value = 'uso')],
      ['chart', () => (chartActive.value = 3)],
      ['quota', () => (quota.value = 75)],
      ['select', () => pick('team')],
      ['chart', () => (period.value = '30d')],
      ['tags', () => (inbox.value = 13)],
      ['tabs', () => (tab.value = 'faturas')],
      ['quota', () => (quota.value = 84)],
      ['chart', () => (chartActive.value = 6)],
      ['select', () => pick('pro')],
      ['tabs', () => (tab.value = 'visao')],
      ['chart', () => (period.value = '7d')],
      ['quota', () => (quota.value = 66)],
      ['tags', () => (inbox.value = 12)],
      ['chart', () => (chartActive.value = 5)],
    ]
    let actIndex = 0
    function nextAct() {
      const [card, run] = acts[actIndex % acts.length]
      actIndex++
      run()
      live.value = card
      clearTimeout(liveTimer)
      liveTimer = setTimeout(() => (live.value = ''), 900)
    }

    /* números */
    const stats = [
      { label: 'Componentes', value: componentTotal },
      { label: 'Composables', value: moduleTotal },
      { label: 'Exemplos ao vivo', value: storyCount },
      { label: 'Tokens CSS --v-*', value: tokenCount },
    ]

    /* motion: as durações da lib lado a lado, com a curva à escolha.
       Os valores em ms são lidos do CSS: se a lib mudar um token, o rótulo acompanha. */
    const motionPress = ref(0)
    const spring = ref(true)
    const curve = ref('out')
    const curveOptions = [
      { value: 'out', label: 'out' },
      { value: 'in-out', label: 'in-out' },
      { value: 'spring', label: 'spring' },
    ]
    const lanes = reactive([
      { name: 'press', ms: '100 ms' },
      { name: 'hover', ms: '150 ms' },
      { name: 'enter', ms: '220 ms' },
      { name: 'layout', ms: '250 ms' },
    ])
    const laneEnd = ref(false)
    onMounted(() => {
      if (!landing.value) return
      const style = getComputedStyle(landing.value)
      for (const lane of lanes) {
        const raw = style.getPropertyValue(`--v-motion-${lane.name}`).trim()
        const n = parseFloat(raw)
        if (Number.isFinite(n)) lane.ms = `${Math.round(/ms$/.test(raw) ? n : n * 1000)} ms`
      }
    })

    /* temas: o mesmo bloco em light e dark, com divisor arrastável */
    const themeOn = ref(true)
    const themeQuota = ref(72)
    const split = ref(50)
    const splitEl = ref(null)
    const dragging = ref(false)
    const clampSplit = (value) => Math.min(94, Math.max(6, value))
    function dragSplit(event) {
      if (!dragging.value || !splitEl.value) return
      const box = splitEl.value.getBoundingClientRect()
      split.value = clampSplit(((event.clientX - box.left) / box.width) * 100)
    }
    function startSplit(event) {
      dragging.value = true
      event.currentTarget.setPointerCapture?.(event.pointerId)
      dragSplit(event)
    }
    const endSplit = () => (dragging.value = false)
    function keySplit(event) {
      const step = event.shiftKey ? 10 : 4
      if (event.key === 'ArrowLeft') split.value = clampSplit(split.value - step)
      else if (event.key === 'ArrowRight') split.value = clampSplit(split.value + step)
      else if (event.key === 'Home') split.value = 6
      else if (event.key === 'End') split.value = 94
      else return
      event.preventDefault()
    }

    /* acessibilidade */
    const a11ySeg = ref('teclado')
    const a11yOptions = [
      { value: 'teclado', label: 'Teclado' },
      { value: 'leitor', label: 'Leitor' },
      { value: 'motion', label: 'Motion' },
    ]

    /* navegação: o VSidebar com ação principal, dado no fim da linha e atalho */
    const navCollapsed = ref(false)
    const navActive = ref('site')
    const navOpen = ref(['projetos'])
    const navItems = [
      { value: 'inicio', label: 'Início', icon: 'home' },
      { value: 'entrada', label: 'Caixa de entrada', icon: 'inbox', badge: 4 },
      {
        value: 'projetos',
        label: 'Projetos',
        icon: 'projects',
        children: [
          { value: 'site', label: 'Site novo', meta: '12m' },
          { value: 'app', label: 'App de entregas', meta: '3h' },
          { value: 'docs', label: 'Documentação', meta: '2d' },
        ],
      },
      { value: 'relatorios', label: 'Relatórios', icon: 'analytics', shortcut: '⌘ R' },
      { value: 'ajustes', label: 'Ajustes', icon: 'settings' },
    ]

    const usageCode = `<script setup lang="ts">
import { VButton } from 'vueui-nova-kit'
import 'vueui-nova-kit/style.css'
</script>

<template>
  <VButton>Começar</VButton>
</template>`

    /* motion da página */
    const { reduced, paused, tween, replayReveal } = useLandingMotion(landing, {
      onEnter: {
        themes: () => tween(88, 50, 1100, (v) => (split.value = v)),
      },
      ambient: {
        stage: { every: 2000, run: nextAct },
        deploy: { every: 240, run: tickDeploy, yieldToUser: false },
        motion: { every: 1500, run: () => (laneEnd.value = !laneEnd.value), yieldToUser: false },
        nav: { every: 3600, run: () => (navCollapsed.value = !navCollapsed.value) },
        a11y: {
          every: 2800,
          run: () => {
            const i = a11yOptions.findIndex((o) => o.value === a11ySeg.value)
            a11ySeg.value = a11yOptions[(i + 1) % a11yOptions.length].value
          },
        },
      },
    })
    watch(period, (value) => tween(installs.value, (chartSets[value] ?? chartSets['7d']).total, 700, (v) => (installs.value = v)))

    /* ---- controles só desta prévia ---- */
    const display = ref('inter')
    const displayOptions = [
      { value: 'inter', label: 'Inter' },
      { value: 'serif', label: 'Serifa' },
    ]
    watch(display, (value) => {
      if (value === 'serif') document.documentElement.dataset.display = 'serif'
      else delete document.documentElement.dataset.display
    })
    function replay() {
      window.scrollTo({ top: 0, behavior: 'auto' })
      const root = landing.value
      if (!root) return
      const moving = root.querySelectorAll('.up, .word__in, .float, .stage__pause')
      moving.forEach((el) => (el.style.animation = 'none'))
      void root.offsetWidth
      moving.forEach((el) => (el.style.animation = ''))
      replayReveal()
    }

    onBeforeUnmount(() => {
      clearTimeout(copyTimer)
      clearTimeout(liveTimer)
      selectWatch?.disconnect()
    })

    return {
      landing, version, componentTotal, moduleTotal, int, go, titleLines,
      installCode, copied, copyInstall,
      plan, planOptions, inbox, tab, tabItems, tabNote,
      period, periodOptions, chartData, chartActive, installsLabel, quota,
      deployItems, deployRunning, deployProgress, deployStatus,
      selectWrap, selectOpen, live, paused, reduced,
      stats,
      motionPress, spring, curve, curveOptions, lanes, laneEnd,
      themeOn, themeQuota, split, splitEl, dragging, startSplit, dragSplit, endSplit, keySplit,
      a11ySeg, a11yOptions, usageCode,
      navCollapsed, navActive, navOpen, navItems,
      display, displayOptions, replay,
    }
  },
  render: templates.landing(Vue),
}

const app = createApp(Landing)
for (const [name, component] of Object.entries(Nova)) {
  if (/^V[A-Z]/.test(name) && component && typeof component === 'object') app.component(name, component)
}
app.component('DocLink', DocLink)
app.component('SiteLogo', SiteLogo)
app.component('SiteHeader', SiteHeader)
app.component('ThemeToggle', ThemeToggle)
app.component('CodeBlock', CodeBlock)
app.mount('#app')
