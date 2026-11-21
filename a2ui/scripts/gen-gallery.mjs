#!/usr/bin/env node
/**
 * Gera catalog/gallery.a2ui.json: uma surface por componente do catálogo, a partir de scripts/gallery.samples.mjs.
 * Falha se algum componente do catálogo não tiver amostra (ou se houver amostra de componente inexistente).
 * Uso: node scripts/gen-gallery.mjs [--check]
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { SAMPLES } from './gallery.samples.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = path.join(ROOT, 'catalog/gallery.a2ui.json')
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'catalog/ui-nova.catalog.schema.json'), 'utf8'))
const names = Object.keys(catalog.components).sort()
const missing = names.filter((n) => !SAMPLES[n])
const extra = Object.keys(SAMPLES).filter((n) => !catalog.components[n])
if (missing.length || extra.length) {
  console.error('amostras da galeria desatualizadas. Sem amostra:', missing, '| fora do catálogo:', extra)
  process.exit(1)
}
const messages = names.map((n) => ({
  version: '1.0',
  createSurface: {
    surfaceId: `galeria_${n}`,
    catalogId: catalog.catalogId,
    ...(SAMPLES[n].data ? { dataModel: SAMPLES[n].data } : {}),
    components: SAMPLES[n].components,
  },
}))
const json = JSON.stringify(messages, null, 1) + '\n'
if (process.argv.includes('--check')) {
  if ((fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '') !== json) {
    console.error('catalog/gallery.a2ui.json desatualizado: rode node scripts/gen-gallery.mjs')
    process.exit(1)
  }
  console.log(`ok: galeria com ${names.length} componentes`)
} else {
  fs.writeFileSync(OUT, json)
  console.log(`✓ catalog/gallery.a2ui.json: ${names.length} surfaces (uma por componente)`)
}
