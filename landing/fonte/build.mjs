// Monta a página de proposta em ./out a partir de ./src e do build da lib em ../preview-v11 (pacote v11 dos componentes).
// Os templates são compilados aqui, para a página não depender de eval no navegador.
import { readFileSync, writeFileSync, copyFileSync, mkdirSync } from 'node:fs'
import { Window } from 'happy-dom'

const SRC = new URL('./src/', import.meta.url)
const OUT = new URL('./out/', import.meta.url)
const LIB = new URL('../preview-v11/', import.meta.url)
mkdirSync(OUT, { recursive: true })

const win = new Window()
for (const key of ['window', 'document', 'navigator', 'Element', 'HTMLElement', 'Node', 'SVGElement']) {
  if (!(key in globalThis)) Object.defineProperty(globalThis, key, { value: key === 'window' ? win : win[key], configurable: true })
}

const Vue = await import(new URL('vue.js', LIB).href)
const RealFunction = globalThis.Function
let captured
function FakeFunction(...args) {
  captured = args
  return RealFunction(...args)
}
FakeFunction.prototype = RealFunction.prototype

const names = ['landing', 'header', 'logo', 'toggle', 'code']
let render = '/* Templates pré-compilados (fonte: src/*.html). Gerado por build.mjs; não edite à mão. */\nwindow.__tpl = {};\n'
for (const name of names) {
  const template = readFileSync(new URL(`${name}.html`, SRC), 'utf8')
  captured = null
  globalThis.Function = FakeFunction
  try {
    Vue.compile(template, {
      onError(error) {
        throw new Error(`${name}.html: ${error.message}`)
      },
    })
  } finally {
    globalThis.Function = RealFunction
  }
  if (!captured || captured[0] !== 'Vue') throw new Error(`${name}.html: nada compilado`)
  render += `\nwindow.__tpl.${name} = function (Vue) {\n${captured[1]}\n};\n`
}
writeFileSync(new URL('render.js', OUT), render)

for (const file of ['app.js', 'base.css', 'landing.css', 'index.html']) copyFileSync(new URL(file, SRC), new URL(file, OUT))
copyFileSync(new URL('nova.css', LIB), new URL('nova.css', OUT))
copyFileSync(new URL('vue.js', LIB), new URL('vue.js', OUT))
// a lib importa "vue"; na página o módulo é um arquivo ao lado
const nova = readFileSync(new URL('nova.js', LIB), 'utf8')
const fixed = nova.replace(/from\s*"vue"/, 'from "./vue.js"')
if (fixed === nova) throw new Error('import de vue não encontrado em nova.js')
writeFileSync(new URL('nova.js', OUT), fixed)
console.log('ok', render.length)
process.exit(0)
