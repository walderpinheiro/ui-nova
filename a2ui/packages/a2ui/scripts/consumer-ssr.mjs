// SSR de verdade (sem stubs): os exemplos completos, cada componente do catálogo numa surface própria e a galeria do pacote.
import fs from 'node:fs'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createA2uiRuntime, A2uiSurface, UI_NOVA_CATALOG_ID } from '@vueui-nova/a2ui'
import catalog from '@vueui-nova/a2ui/catalog.json' with { type: 'json' }
import gallery from '@vueui-nova/a2ui/gallery.json' with { type: 'json' }

let fails = 0
const ok = (c, m) => { console.log(`${c ? '✓' : '✗'} ${m}`); if (!c) fails++ }
async function ssr(rt) {
  const errs = []
  const app = createSSRApp({ render: () => h(A2uiSurface, { runtime: rt }) })
  app.config.errorHandler = (e) => errs.push(e)
  app.config.warnHandler = () => {}
  const html = await renderToString(app)
  return { html, errs }
}
// 1) exemplos, mensagem a mensagem
const FX = process.argv[2] || 'fx' // pasta com os exemplos *.a2ui.json
for (const f of fs.readdirSync(FX).filter((n) => n.endsWith('.a2ui.json'))) {
  const msgs = JSON.parse(fs.readFileSync(`${FX}/${f}`, 'utf8'))
  const list = msgs.messages ?? msgs
  const protocolErrors = []
  const rt = createA2uiRuntime({ onError: (e) => protocolErrors.push(e) })
  let all = true, size = 0
  for (const [i, m] of list.entries()) {
    rt.process(m)
    const { html, errs } = await ssr(rt)
    size = html.length
    if (errs.length) { all = false; console.log(`   ${f} msg ${i}: ${errs[0].message}`) }
  }
  ok(all && !protocolErrors.length, `${f}: ${list.length} mensagens renderizadas no servidor (${size} bytes, ${protocolErrors.length} erros de protocolo)`)
}
// 2) cada componente do catálogo como root de uma surface
const sample = (schema, name) => {
  if (!schema) return 'x'
  if (schema.$ref?.endsWith('ComponentId')) return 'filho'
  if (schema.$ref?.endsWith('ChildList')) return ['filho']
  if (schema.$ref?.endsWith('IconName')) return 'star'
  if (schema.$ref?.endsWith('ColorToken')) return 'primary'
  if (schema.$ref?.endsWith('Action')) return { event: { name: 'teste' } }
  if (schema.$ref?.includes('Dynamic')) return schema.$ref.endsWith('Number') ? 1 : schema.$ref.endsWith('Boolean') ? false : schema.$ref.endsWith('StringList') ? [] : 'Texto'
  if (schema.enum) return schema.enum[0]
  if (schema.const) return schema.const
  if (schema.oneOf) return sample(schema.oneOf[0], name)
  if (schema.type === 'array') return []
  if (schema.type === 'number' || schema.type === 'integer') return 1
  if (schema.type === 'boolean') return false
  if (schema.type === 'object') return {}
  return 'Texto'
}
let compOk = 0
const compFails = []
for (const [name, def] of Object.entries(catalog.components)) {
  const own = def.allOf ? def.allOf.find((x) => x.properties) : def
  const props = { id: 'root', component: name }
  for (const r of own.required || []) if (r !== 'component') props[r] = sample(own.properties[r], r)
  if (name === 'Tabs') props.tabs = [{ value: 'a', label: 'A', child: 'filho' }]
  const protocolErrors = []
  const rt = createA2uiRuntime({ allowSensitive: true, onError: (e) => protocolErrors.push(e) })
  rt.process({ version: '1.0', createSurface: { surfaceId: 's_' + name, catalogId: UI_NOVA_CATALOG_ID, components: [props, { id: 'filho', component: 'Text', text: 'filho' }] } })
  const { html, errs } = await ssr(rt)
  if (errs.length || !html.includes('a2-surface')) compFails.push(`${name}: ${errs[0]?.message ?? 'sem surface'} ${protocolErrors[0] ? '| ' + protocolErrors[0].error?.message : ''}`)
  else compOk++
}
ok(compFails.length === 0, `${compOk}/${Object.keys(catalog.components).length} componentes do catálogo renderizados no servidor`)
if (compFails.length) console.log('   ' + compFails.join('\n   '))
// 3) galeria publicada no pacote: uma surface realista por componente
const galFails = []
for (const msg of gallery) {
  const protocolErrors = []
  const rt = createA2uiRuntime({ allowSensitive: true, onError: (e) => protocolErrors.push(e) })
  rt.process(msg)
  const { html, errs } = await ssr(rt)
  if (errs.length || protocolErrors.length || !html.includes('a2-surface')) galFails.push(`${msg.createSurface.surfaceId}: ${errs[0]?.message ?? protocolErrors[0]?.error?.message ?? 'sem surface'}`)
}
ok(galFails.length === 0 && gallery.length === Object.keys(catalog.components).length, `galeria: ${gallery.length - galFails.length}/${gallery.length} surfaces renderizadas no servidor`)
if (galFails.length) console.log('   ' + galFails.join('\n   '))
process.exit(fails ? 1 : 0)
