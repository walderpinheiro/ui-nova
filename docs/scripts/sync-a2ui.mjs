#!/usr/bin/env node
/**
 * Copia (vendoriza) os artefatos do plano A2UI para dentro da docs, em a2ui/.
 * A docs nunca depende de ../a2ui em build ou runtime: rode isto só quando o plano mudar
 *   A2UI_PATH=../a2ui node scripts/sync-a2ui.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SRC = path.resolve(ROOT, process.env.A2UI_PATH || '../a2ui')
const DEST = path.join(ROOT, 'a2ui')
if (!fs.existsSync(path.join(SRC, 'PLANO.md'))) {
  console.error(`[sync-a2ui] não achei ${SRC}/PLANO.md`)
  process.exit(1)
}
fs.rmSync(DEST, { recursive: true, force: true })
const copy = (rel) => fs.cpSync(path.join(SRC, rel), path.join(DEST, rel), { recursive: true })
for (const rel of ['PLANO.md', 'catalog/ui-nova.catalog.schema.json', 'catalog/instructions.md', 'catalog/gallery.a2ui.json', 'catalog/vendor', 'examples', 'skills']) copy(rel)
let rev = ''
try {
  rev = fs.readFileSync(path.join(SRC, '.git/HEAD'), 'utf8').trim()
  if (rev.startsWith('ref:')) rev = fs.readFileSync(path.join(SRC, '.git', rev.slice(5).trim()), 'utf8').trim()
} catch {}
fs.writeFileSync(path.join(DEST, 'SOURCE.json'), JSON.stringify({ from: 'ui-nova-a2ui', commit: rev.slice(0, 7), syncedAt: new Date().toISOString() }, null, 1))
console.log(`[sync-a2ui] copiado de ${SRC} (${rev.slice(0, 7)}) para a2ui/`)
