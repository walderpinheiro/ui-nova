// Playwright nas 6 páginas das grades novas (1280 e 390, dark): erros de console e overflow. Saída: .shots/new-*.png
// Uso: PLAYWRIGHT_BROWSERS_PATH=/home/box/.cache/ms-playwright NODE_PATH=/workspace/ui-nova/node_modules node scripts/new-grid-shots.mjs
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const { chromium } = createRequire(process.env.NODE_PATH + '/')('playwright')
const slugs = ['vcanvasgrid','vdashboardcolumn','vdashboardrow','vsnapgrid','vthumbnailgrid','vwidgetcell']
const widths = [1280, 390]
const browser = await chromium.launch()
const results = []
for (const slug of slugs) for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, colorScheme: 'dark' })
  await ctx.addInitScript(() => localStorage.setItem('v-theme', 'dark'))
  const page = await ctx.newPage()
  const errors = []
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message))
  const res = await page.goto(`http://localhost:3100/docs/components/${slug}`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1500)
  const info = await page.evaluate(() => {
    const de = document.documentElement
    const vw = de.clientWidth
    const offenders = []
    for (const el of document.querySelectorAll('main *')) {
      const r = el.getBoundingClientRect()
      if (r.width && r.right > vw + 1) {
        // ignore elements inside a horizontally scrollable ancestor
        let p = el.parentElement, clipped = false
        while (p && p !== document.body) { const cs = getComputedStyle(p); if (/(auto|scroll|hidden|clip)/.test(cs.overflowX)) { const pr = p.getBoundingClientRect(); if (pr.right <= vw + 1) { clipped = true; break } } p = p.parentElement }
        if (!clipped) offenders.push(el.tagName.toLowerCase() + '.' + (el.className?.baseVal ?? el.className).toString().split(' ').slice(0,2).join('.'))
      }
    }
    return { theme: de.getAttribute('data-theme'), scrollW: de.scrollWidth, vw, offenders: offenders.slice(0, 5),
      planned: /planejad|Ainda não implementado/i.test(document.body.innerText),
      playground: !!document.querySelector('#playground, [id^="playground"]'), previewErr: document.body.innerText.includes('Falha') }
  })
  const file = `.shots/new-${slug}-${w}.png`
  await page.screenshot({ path: path.join(ROOT, file), fullPage: true })
  results.push({ slug, w, status: res.status(), errors, ...info, file })
  await ctx.close()
}
await browser.close()
for (const r of results) console.log(JSON.stringify(r))
const bad = results.filter((r) => r.status !== 200 || r.errors.length || r.scrollW > r.vw || r.offenders.length || r.theme !== 'dark' || r.planned)
console.log(bad.length ? `FALHAS: ${bad.length}` : 'OK: 12/12 sem erros de console e sem overflow')
