// Monta a página num DOM sem tela (happy-dom) para pegar erros de template e de execução.
import { readFileSync } from 'node:fs'
import { Window } from 'happy-dom'

const reduce = process.argv.includes('--reduce')
const win = new Window({ url: 'https://example.test/', width: 1280, height: 800 })
const html = readFileSync(new URL('./out/index.html', import.meta.url), 'utf8')
win.document.write(html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<link[^>]*>/g, ''))
if (reduce) {
  const real = win.matchMedia.bind(win)
  win.matchMedia = (q) => (q.includes('reduced-motion') ? { matches: true, addEventListener() {}, removeEventListener() {} } : real(q))
}
if (process.argv.includes('--play')) {
  win.IntersectionObserver = class {
    constructor(cb) { this.cb = cb }
    observe(target) { setTimeout(() => this.cb([{ isIntersecting: true, target }], this), 0) }
    unobserve() {}
    disconnect() {}
  }
}
const play = process.argv.includes('--play')
const skip = new Set(['window', 'self', 'globalThis', 'global', 'console', 'process', 'performance', 'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'queueMicrotask', 'Function', 'Object', 'Array', 'Promise', 'Symbol', 'Error', 'Map', 'Set', 'JSON', 'Math', 'Date', 'RegExp', 'URL'])
globalThis.window = win
for (const key of Object.getOwnPropertyNames(win)) {
  if (skip.has(key) || key in globalThis) continue
  try {
    Object.defineProperty(globalThis, key, { get: () => win[key], set: (v) => { win[key] = v }, configurable: true })
  } catch { /* ignore */ }
}
for (const key of ['document', 'navigator', 'matchMedia', 'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame', 'IntersectionObserver', 'MutationObserver', 'localStorage', 'innerWidth', 'innerHeight', 'scrollY', 'HTMLElement', 'Element', 'Node', 'SVGElement', 'ShadowRoot', 'Event', 'CustomEvent', 'KeyboardEvent', 'ResizeObserver', 'addEventListener', 'removeEventListener', 'scrollTo']) {
  const v = win[key]
  Object.defineProperty(globalThis, key, { get: () => (typeof v === 'function' && !/^[A-Z]/.test(key) ? v.bind(win) : win[key]), configurable: true })
}
const errors = []
console.warn = (...a) => { errors.push('warn: ' + a.map(String).join(' ').slice(0, 400)); }
console.error = (...a) => { errors.push('error: ' + a.map((x) => (x && x.stack) || String(x)).join(' ').slice(0, 1200)); }
process.on('unhandledRejection', (e) => errors.push('rejection: ' + ((e && e.stack) || e)))
process.on('uncaughtException', (e) => errors.push('exception: ' + ((e && e.stack) || e)))

win.eval(readFileSync(new URL('./out/render.js', import.meta.url), 'utf8'))
globalThis.__tpl = win.__tpl
await import('./out/app.js')
await new Promise((r) => setTimeout(r, 400))
const doc = win.document
const q = (s) => doc.querySelectorAll(s).length
console.log('mounted:', !!doc.querySelector('.landing'), 'ready:', doc.querySelector('.landing')?.className)
console.log({ floats: q('.float'), words: q('.word__in'), stats: q('.spec'), lanes: q('.lane'), panes: q('.split__pane'), reveal: q('[data-reveal]'), revealIn: q('[data-reveal].is-in'), buttons: q('.v-button, button'), hdrLinks: q('.hdr__link'), code: q('.code__pre .tk-t'), selectOpen: q('.f-select__wrap.is-open'), panel: q('.v-select__panel'), icons: q('.tt svg') })
console.log('title:', doc.querySelector('.hero__title .visually-hidden')?.textContent, '|', [...doc.querySelectorAll('.word__in')].map((e) => e.textContent).join(' '))
console.log('stats:', [...doc.querySelectorAll('.spec')].map((e) => e.textContent.trim().replace(/\s+/g, ' ')).join(' / '))
// interações: tema, títulos, repetir, pausar, copiar
const click = (sel) => { const el = doc.querySelector(sel); if (!el) { errors.push('missing ' + sel); return } el.click() }
click('.tt'); await new Promise((r) => setTimeout(r, 50)); console.log('theme after click:', doc.documentElement.getAttribute('data-theme'))
click('.tt')
if (!play) click('.stage__pause'); await new Promise((r) => setTimeout(r, 50)); console.log('pause label:', doc.querySelector('.stage__pause')?.textContent.trim(), '| stage:', doc.querySelector('.stage').className)
click('.lab__btn')
const seg = [...doc.querySelectorAll('.lab button, .lab [role=radio], .lab input')]; console.log('lab controls:', seg.length, seg.map((e) => e.tagName + ':' + (e.textContent || e.value).trim()).join(','))
await new Promise((r) => setTimeout(r, reduce ? 300 : play ? 21000 : 4600))
console.log('after wait → tab note:', doc.querySelector('.f-tabs__body')?.textContent.trim(), '| installs:', doc.querySelector('.f-chart__value')?.textContent, '| speed:', doc.querySelector('.demo-card__meta')?.textContent.trim())
console.log('revealIn:', q('[data-reveal].is-in'), 'plan:', doc.querySelector('.v-select__value')?.textContent.trim(), 'lanes end:', q('.lanes.is-end'), 'a11y note:', doc.querySelector('.demo-card__note')?.textContent.trim(), 'builds:', doc.querySelector('.dock')?.textContent.trim().replace(/\s+/g,' '))
console.log('novo → deploy:', doc.querySelector('.f-deploy__status')?.textContent, '| passos:', [...doc.querySelectorAll('.f-deploy .v-timeline__item')].map((e) => (e.className.match(/--(complete|current|upcoming)/) || [])[1]).join('/'), '| cota:', doc.querySelector('.f-quota__value')?.textContent, '| blocos:', q('.f-quota [class*=segment]'), '| meta do gráfico:', doc.querySelector('.v-bar-chart__threshold-label')?.textContent, '| sidebar itens:', q('.nav-demo .v-sidebar a, .nav-demo .v-sidebar button'), '| recolhido:', q('.nav-demo [class*=collapsed]') > 0, '| raias:', [...doc.querySelectorAll('.lane')].map((e) => e.textContent.trim().replace(/\s+/g, ' ')).join(', '))
console.log(errors.length ? 'PROBLEMS:\n' + [...new Set(errors)].join('\n') : 'no errors or warnings')
process.exit(0)
