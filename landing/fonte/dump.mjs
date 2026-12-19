// Monta a página num DOM sem tela e grava o HTML já montado, com o CSS embutido, para diagramar fora do navegador.
// uso: node dump.mjs <saida.html> [dark]
import { readFileSync, writeFileSync } from 'node:fs'
import { Window } from 'happy-dom'
const [out, themeArg] = process.argv.slice(2)
const win = new Window({ url: 'https://example.test/', width: 1280, height: 800 })
const html = readFileSync(new URL('./out/index.html', import.meta.url), 'utf8')
win.document.write(html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<link[^>]*>/g, ''))
win.IntersectionObserver = class {
  constructor(cb) { this.cb = cb }
  observe(target) { setTimeout(() => this.cb([{ isIntersecting: true, target }], this), 0) }
  unobserve() {}
  disconnect() {}
}
const skip = new Set(['window', 'self', 'globalThis', 'global', 'console', 'process', 'performance', 'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'queueMicrotask', 'Function', 'Object', 'Array', 'Promise', 'Symbol', 'Error', 'Map', 'Set', 'JSON', 'Math', 'Date', 'RegExp', 'URL'])
globalThis.window = win
for (const key of Object.getOwnPropertyNames(win)) {
  if (skip.has(key) || key in globalThis) continue
  try { Object.defineProperty(globalThis, key, { get: () => win[key], set: (v) => { win[key] = v }, configurable: true }) } catch { /* ignore */ }
}
for (const key of ['document', 'navigator', 'matchMedia', 'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame', 'IntersectionObserver', 'MutationObserver', 'localStorage', 'innerWidth', 'innerHeight', 'scrollY', 'HTMLElement', 'Element', 'Node', 'SVGElement', 'ShadowRoot', 'Event', 'CustomEvent', 'KeyboardEvent', 'ResizeObserver', 'addEventListener', 'removeEventListener', 'scrollTo']) {
  const v = win[key]
  Object.defineProperty(globalThis, key, { get: () => (typeof v === 'function' && !/^[A-Z]/.test(key) ? v.bind(win) : win[key]), configurable: true })
}
console.warn = () => {}
if (themeArg === 'dark') win.document.documentElement.setAttribute('data-theme', 'dark')
win.eval(readFileSync(new URL('./out/render.js', import.meta.url), 'utf8'))
globalThis.__tpl = win.__tpl
await import('./out/app.js')
await new Promise((r) => setTimeout(r, 1500))
const css = ['nova.css', 'base.css', 'landing.css'].map((f) => readFileSync(new URL('./out/' + f, import.meta.url), 'utf8')).join('\n')
const doc = win.document
const body = doc.body.innerHTML
writeFileSync(out, `<!doctype html><html lang="pt-BR" data-theme="${themeArg === 'dark' ? 'dark' : 'light'}"><head><meta charset="utf-8"><style>${css}</style></head><body>${body}</body></html>`)
console.log('gravado', out, body.length)
process.exit(0)
