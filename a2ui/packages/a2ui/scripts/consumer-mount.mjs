// Monta o renderer empacotado num DOM (jsdom), como um app consumidor faria no navegador.
import { JSDOM } from 'jsdom'
import fs from 'node:fs'
const dom = new JSDOM('<!doctype html><div id="app"></div>', { pretendToBeVisual: true })
for (const k of ['window', 'document', 'navigator', 'HTMLElement', 'Element', 'Node', 'SVGElement', 'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame', 'MutationObserver', 'matchMedia'])
  if (!(k in globalThis) || k === 'navigator') {
    try {
      globalThis[k] = dom.window[k] ?? (k === 'matchMedia' ? () => ({ matches: false, addEventListener() {}, removeEventListener() {} }) : undefined)
    } catch {
      // jsdom não expõe todos os globais em todo ambiente.
    }
  }
dom.window.matchMedia ??= globalThis.matchMedia
const { createApp, h, nextTick } = await import('vue')
const { createA2uiRuntime, A2uiSurface, UI_NOVA_CATALOG_ID } = await import('@vueui-nova/a2ui')
const actions = [], errors = []
const rt = createA2uiRuntime({ onAction: (e) => actions.push(e), onError: (e) => errors.push(e) })
const ex = JSON.parse(fs.readFileSync('scripts/fixtures/01-formulario-chamado.a2ui.json', 'utf8'))
const msgs = (ex.messages ?? ex)
rt.process(msgs[0])
createApp({ render: () => h(A2uiSurface, { runtime: rt }) }).mount('#app')
await nextTick()
const html = document.querySelector('#app').innerHTML
const ok = (c, m) => { console.log(`${c ? '✓' : '✗'} ${m}`); if (!c) process.exitCode = 1 }
ok(msgs[0].createSurface.catalogId === UI_NOVA_CATALOG_ID, `exemplo usa o catalogId do pacote (${UI_NOVA_CATALOG_ID})`)
ok(html.includes('Abrir chamado de suporte'), 'VSection renderizada com o título do agente')
ok(document.querySelectorAll('input, textarea').length >= 3, `inputs V* montados (${document.querySelectorAll('input, textarea').length})`)
const btn = [...document.querySelectorAll('button')].find((b) => b.textContent.includes('Enviar chamado'))
ok(btn?.disabled, 'botão desabilitado pelos @checks')
ok(!errors.length, 'sem erros de protocolo')

// Regressões do runtime sobre o web_core: o DataModel do core não é reativo, então o render precisa
// reagir a updateDataModel; e formatString precisa enxergar o escopo do item do template.
const rt2 = createA2uiRuntime({ onError: (e) => errors.push(e) })
rt2.process({ version: '1.0', createSurface: { surfaceId: 'r', catalogId: UI_NOVA_CATALOG_ID, components: [
  { id: 'root', component: 'Column', children: ['total', 'lista'] },
  { id: 'total', component: 'Text', text: { '@call': 'formatCurrency', args: { value: { '@path': '/total' }, currency: 'BRL' } } },
  { id: 'lista', component: 'List', children: { componentId: 'rm', path: '/itens' } },
  { id: 'rm', component: 'Button', child: 'rm_txt', action: { event: { name: 'item.remover', context: { nome: { '@path': 'nome' } } } }, '@accessibility': { label: { '@call': 'formatString', args: { value: 'Remover ${nome}' } } } },
  { id: 'rm_txt', component: 'Text', text: { '@path': 'nome' } },
] } })
rt2.process({ version: '1.0', updateDataModel: { surfaceId: 'r', path: '/', value: { total: 10, itens: [{ nome: 'Jira' }] } } })
const host = document.createElement('div'); document.body.appendChild(host)
createApp({ render: () => h(A2uiSurface, { runtime: rt2 }) }).mount(host)
await nextTick()
ok([...host.querySelectorAll('button')].some((b) => b.getAttribute('aria-label') === 'Remover Jira'), 'formatString resolve ${nome} no escopo do item')
rt2.process({ version: '1.0', updateDataModel: { surfaceId: 'r', path: '/total', value: 612400 } })
await nextTick()
ok(/612\.400/.test(host.textContent), 'updateDataModel re-renderiza a surface montada')
ok(!errors.length, `sem erros de protocolo (${errors.length})`); if (errors.length) console.log(JSON.stringify(errors))
