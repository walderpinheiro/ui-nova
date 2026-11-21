// Confere que todas as rotas da doc e os assets A2UI respondem 200. Uso: node scripts/check-routes.mjs [baseURL]
import fs from 'node:fs'
const BASE = process.argv[2] || 'http://localhost:3100'
const index = JSON.parse(fs.readFileSync('app/generated/components-index.json', 'utf8'))
const src = fs.readFileSync('app/composables/useDocsIndex.ts', 'utf8')
const pages = [...src.matchAll(/to: '([^']+)'/g)].map((m) => m[1])
const routes = new Set(['/', '/docs', ...pages, ...index.components.map((c) => `/docs/components/${c.slug}`),
  '/a2ui/catalog/v1.json', '/a2ui/catalog/gallery.json', '/a2ui/catalog/instructions.md', '/a2ui/skills/ui-nova-skills.zip'])
for (const f of fs.readdirSync('public/a2ui/examples')) routes.add(`/a2ui/examples/${f}`)
const bad = []
await Promise.all([...routes].map(async (r) => {
  const res = await fetch(BASE + r).catch((e) => ({ status: String(e) }))
  if (res.status !== 200) bad.push(`${res.status} ${r}`)
}))
console.log(`${routes.size - bad.length}/${routes.size} rotas 200`)
if (bad.length) { console.log(bad.join('\n')); process.exit(1) }
