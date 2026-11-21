// Teste de fumaça do pacote construído (dist): runtime, compat e exports. O teste de montagem com a lib
// roda num app consumidor, com os dois pacotes instalados de tarball (ver README).
import fs from 'node:fs'
import { createA2uiRuntime, A2uiSurface, renderSurface, parseJsonl, rendererCapabilities, UI_NOVA_CATALOG_ID } from '../dist/index.js'

const assert = (ok, msg) => {
  if (!ok) throw new Error(`✗ ${msg}`)
  console.log(`✓ ${msg}`)
}
const errors = []
const actions = []
const rt = createA2uiRuntime({ compat: true, onError: (e) => errors.push(e), onAction: (e) => actions.push(e) })
const example = JSON.parse(fs.readFileSync(new URL('./fixtures/01-formulario-chamado.a2ui.json', import.meta.url), 'utf8'))
const msgs = example.messages ?? example
rt.process(msgs[0])
assert(Object.keys(rt.surfaces).length === 1, 'createSurface cria a surface')
assert(rendererCapabilities().supportedCatalogIds.includes(UI_NOVA_CATALOG_ID), 'capabilities anunciam o catálogo')
for (const env of parseJsonl('{"version":"1.0","createSurface":{"surfaceId":"b","catalogId":"https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json","components":[{"id":"root","component":"TextField","label":"Cidade"}]}}'))
  rt.process(env)
assert(rt.surfaces.b?.components.root?.component === 'TextInput', 'compat traduz TextField → TextInput (D4)')
assert(typeof A2uiSurface.setup === 'function' && typeof renderSurface === 'function', 'exports do renderer presentes')
assert(!errors.length, 'sem erros de protocolo')
