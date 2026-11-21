// Renderiza no servidor (SSR) todos os componentes exportados e todas as stories, para garantir que nada
// toca window/document/requestAnimationFrame fora do navegador. Uso: npm run test:ssr
import fs from 'node:fs'
import path from 'node:path'
import { createServer } from 'vite'

const { createSSRApp, h, defineComponent } = await import('vue')
const { renderToString } = await import('vue/server-renderer')
const vite = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom', logLevel: 'error' })
const Nova = await vite.ssrLoadModule('/src/index.ts')

const fails = []
async function ssr(label, root) {
  const errs = []
  const app = createSSRApp(root)
  app.config.errorHandler = (e) => errs.push(e)
  app.config.warnHandler = () => {}
  for (const [k, v] of Object.entries(Nova)) if (/^V[A-Z]/.test(k) && v && typeof v === 'object' && (v.setup || v.render)) app.component(k, v)
  let html = ''
  try {
    html = await Promise.race([renderToString(app), new Promise((_, r) => setTimeout(() => r(new Error('timeout (3s)')), 3000))])
  } catch (e) {
    errs.push(e)
  }
  if (errs.length) {
    const e = errs[0]
    const frame = String(e?.stack || '').split('\n').find((l) => l.includes('/src/')) || ''
    fails.push(`${label}: ${e?.message || e} ${frame.trim().replace(/.*\/src\//, 'src/').replace(/\)$/, '')}`)
  }
  return html
}

// 1) cada componente exportado, aberto e sem props (pior caso)
const names = Object.keys(Nova).filter((k) => /^V[A-Z]/.test(k) && Nova[k] && typeof Nova[k] === 'object' && (Nova[k].setup || Nova[k].render))
for (const n of names) await ssr(n, { render: () => h(Nova[n], { open: true }) })

// 2) cada story (CSF): args do meta + da story, render próprio quando houver
const files = []
;(function walk(d) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f)
    if (fs.statSync(p).isDirectory()) walk(p)
    else if (f.endsWith('.stories.ts')) files.push(p)
  }
})('src/components')
let stories = 0
for (const file of files) {
  let mod
  try {
    mod = await vite.ssrLoadModule('/' + file)
  } catch (e) {
    fails.push(`${file}: não carregou (${e.message})`)
    continue
  }
  const meta = mod.default || {}
  for (const [key, story] of Object.entries(mod)) {
    if (key === 'default' || !story || typeof story !== 'object') continue
    stories++
    const args = { ...(meta.args || {}), ...(story.args || {}) }
    const render = story.render || meta.render
    const label = `${path.basename(file, '.stories.ts')}/${key}`
    let out = null
    if (render) {
      try {
        out = render(args, { args, argTypes: {}, globals: {}, parameters: {} })
      } catch {
        out = null // story usa hooks do Storybook (useArgs): cai no componente com os args
      }
    }
    if (out) {
      await ssr(label, typeof out === 'object' && !out.__v_isVNode ? defineComponent(out) : { render: () => out })
    } else if (meta.component) {
      await ssr(label, { render: () => h(meta.component, args) })
    }
  }
}
await vite.close()
console.log(`[ssr] ${names.length} componentes e ${stories} stories renderizados no servidor, ${fails.length} com erro`)
if (fails.length) console.log('  ' + fails.join('\n  '))
process.exit(fails.length ? 1 : 0)
