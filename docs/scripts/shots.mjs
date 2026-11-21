// Capturas de tela das páginas principais nos temas light e dark.
// Uso: PLAYWRIGHT_BROWSERS_PATH=/home/box/.cache/ms-playwright node scripts/shots.mjs [baseURL]
// Usa o Playwright instalado em /workspace/ui-nova/node_modules (somente leitura).
import { createRequire } from 'node:module'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

process.env.PLAYWRIGHT_BROWSERS_PATH ||= '/home/box/.cache/ms-playwright'
const require = createRequire(path.resolve(ROOT, '../package.json'))
const { chromium } = require('playwright')

const BASE = process.argv[2] || 'http://localhost:3100'
const OUT = path.resolve('.shots')
fs.mkdirSync(OUT, { recursive: true })

const pages = [
  { name: 'landing', url: '/', full: true },
  { name: 'docs', url: '/docs', full: true },
  { name: 'busca', url: '/docs', search: true },
  { name: 'vselect', url: '/docs/components/vselect', full: true },
  { name: 'vbutton', url: '/docs/components/vbutton', full: true },
  { name: 'vtabs', url: '/docs/components/vtabs', full: true },
]
const themes = ['light', 'dark']
const extra = [{ name: 'landing-mobile', url: '/', full: true, viewport: { width: 390, height: 844 } }]

const errors = []
const browser = await chromium.launch()

// Vigia: se uma captura passar de 2 min (ex.: elemento animado nunca "estável"), encerra tudo.
const STEP_LIMIT_MS = 120_000
let watchdog
const arm = (label) => {
  clearTimeout(watchdog)
  watchdog = setTimeout(() => {
    console.error(`✗ tempo esgotado (${STEP_LIMIT_MS / 1000}s) em ${label}`)
    process.exit(2)
  }, STEP_LIMIT_MS)
  watchdog.unref()
}

async function capture(p, theme) {
  arm(`${p.name}/${theme}`)
  const ctx = await browser.newContext({
    viewport: p.viewport || { width: 1440, height: 900 },
    deviceScaleFactor: 1,
    colorScheme: theme,
  })
  await ctx.addInitScript((t) => {
    try {
      localStorage.setItem('v-theme', t)
    } catch {}
  }, theme)
  const page = await ctx.newPage()
  page.on('console', (m) => {
    if (m.type() === 'error' || m.type() === 'warning') errors.push(`[${p.name}/${theme}] console.${m.type()}: ${m.text()}`)
  })
  page.on('pageerror', (e) => errors.push(`[${p.name}/${theme}] pageerror: ${e.message}`))

  await page.goto(BASE + p.url, { waitUntil: 'networkidle', timeout: 90_000 })
  await page.waitForTimeout(800)

  if (p.full) {
    // rola até o fim para disparar os reveals (IntersectionObserver) e voltar ao topo
    await page.evaluate(async () => {
      const step = Math.max(400, Math.floor(innerHeight * 0.7))
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        scrollTo({ top: y, behavior: 'instant' })
        await new Promise((r) => setTimeout(r, 120))
      }
      scrollTo({ top: 0, behavior: 'instant' })
    })
    await page.waitForTimeout(1600)
  }
  if (p.search) {
    await page.keyboard.press('Control+k')
    await page.waitForTimeout(400)
    await page.keyboard.type('sel', { delay: 60 })
    await page.waitForTimeout(700)
  }
  const file = path.join(OUT, `${p.name}-${theme}.png`)
  await page.screenshot({ path: file, fullPage: !!p.full, timeout: 60_000, animations: 'disabled' })
  console.log('✓', path.relative(process.cwd(), file))
  await ctx.close()
}

for (const p of pages) for (const t of themes) await capture(p, t)
for (const p of extra) await capture(p, 'light')
clearTimeout(watchdog)
await browser.close()

const uniq = [...new Set(errors)]
fs.writeFileSync(path.join(OUT, 'console.txt'), uniq.join('\n') + '\n')
console.log(uniq.length ? `\n${uniq.length} mensagens de console:\n` + uniq.join('\n') : '\nSem erros/avisos de console.')
