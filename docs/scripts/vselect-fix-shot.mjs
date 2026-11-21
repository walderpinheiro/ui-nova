// Verifica o highlight do VSelect na landing (card Plano) e no playground.
// Uso: PLAYWRIGHT_BROWSERS_PATH=/home/box/.cache/ms-playwright NODE_PATH=/workspace/ui-nova/node_modules node scripts/vselect-fix-shot.mjs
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

function overlap(a, b) {
  const x = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left))
  const y = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top))
  return { x, y, area: x * y }
}

async function measurePanel(page, scopeSelector) {
  return page.evaluate((scope) => {
    const root = scope ? document.querySelector(scope) : document
    const glide = document.querySelectorAll('.v-select__glide-highlight')
    const panel = (root || document).querySelector('.v-select__panel') || document.querySelector('.v-select__panel')
    if (!panel) return { error: 'no panel', glide: glide.length }

    const options = [...panel.querySelectorAll('.v-select__option')]
    const optionRects = options.map((el) => {
      const r = el.getBoundingClientRect()
      const cs = getComputedStyle(el)
      return {
        text: (el.textContent || '').trim(),
        active: el.getAttribute('data-active') === 'true',
        selected: el.getAttribute('aria-selected') === 'true' || el.classList.contains('v-select__option--selected'),
        bg: cs.backgroundColor,
        left: r.left, top: r.top, right: r.right, bottom: r.bottom,
        width: r.width, height: r.height,
      }
    })

    const active = options.find((el) => el.getAttribute('data-active') === 'true')
    let highlight = null
    let alignment = null
    if (active) {
      const ar = active.getBoundingClientRect()
      // fundo está no próprio option; ainda assim medimos ::before/::after e filhos posicionados
      const extras = []
      for (const pseudo of ['::before', '::after']) {
        const cs = getComputedStyle(active, pseudo)
        if (cs && cs.content !== 'none' && cs.display !== 'none') {
          extras.push({ pseudo, content: cs.content, bg: cs.backgroundColor })
        }
      }
      for (const child of active.querySelectorAll('*')) {
        const r = child.getBoundingClientRect()
        extras.push({
          el: child.className,
          left: r.left, top: r.top, right: r.right, bottom: r.bottom,
        })
      }
      highlight = {
        left: ar.left, top: ar.top, right: ar.right, bottom: ar.bottom,
        width: ar.width, height: ar.height,
        bg: getComputedStyle(active).backgroundColor,
        extras,
      }
      alignment = { dx: 0, dy: 0, sameElement: true }
    }

    // overlap do option ativo com vizinhos
    const idx = optionRects.findIndex((o) => o.active)
    const neighborOverlaps = []
    if (idx >= 0) {
      const a = optionRects[idx]
      for (const [i, b] of optionRects.entries()) {
        if (i === idx) continue
        const x = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left))
        const y = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top))
        const area = x * y
        if (area > 0.5) neighborOverlaps.push({ with: b.text, x, y, area })
      }
    }

    const gaps = []
    for (let i = 1; i < optionRects.length; i++) {
      const prev = optionRects[i - 1]
      const cur = optionRects[i]
      gaps.push({ between: `${prev.text} | ${cur.text}`, gap: cur.top - prev.bottom })
    }

    return {
      glideCount: glide.length,
      optionCount: options.length,
      optionRects,
      highlight,
      alignment,
      neighborOverlaps,
      gaps,
      panelBg: getComputedStyle(panel).backgroundColor,
    }
  }, scopeSelector)
}

const browser = await chromium.launch()
const ctx = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 2,
  colorScheme: 'dark',
})
await ctx.addInitScript(() => {
  try { localStorage.setItem('v-theme', 'dark') } catch {}
})
const page = await ctx.newPage()
const consoleMsgs = []
page.on('console', (m) => {
  if (m.type() === 'error' || m.type() === 'warning') consoleMsgs.push(`${m.type()}: ${m.text()}`)
})
page.on('pageerror', (e) => consoleMsgs.push(`pageerror: ${e.message}`))

await page.goto(BASE + '/', { waitUntil: 'networkidle', timeout: 90_000 })
await page.waitForTimeout(800)

// pausa o bob/rotate animation para o print e a medição ficarem estáveis
await page.addStyleTag({
  content: `
    .float, .float * { animation: none !important; }
    .f-select { transform: rotate(var(--rot, 0deg)) !important; }
  `,
})

const card = page.locator('.f-select')
await card.waitFor({ state: 'visible', timeout: 15_000 })

// o select da landing abre sozinho no mount; se não, clica no gatilho
const panelInCard = card.locator('.v-select__panel')
if (!(await panelInCard.isVisible().catch(() => false))) {
  await card.locator('.v-select__trigger, button[aria-haspopup]').first().click()
  await panelInCard.waitFor({ state: 'visible', timeout: 10_000 })
}

// hover + garantir seleção de "Pro"
const proOpt = card.locator('.v-select__option', { hasText: 'Pro' }).first()
await proOpt.hover()
await proOpt.click()
// reabre para mostrar o highlight no item selecionado
await card.locator('.v-select__trigger, button[aria-haspopup]').first().click()
await panelInCard.waitFor({ state: 'visible', timeout: 10_000 })
await proOpt.hover()
await page.waitForTimeout(300)

const landingShot = path.join(OUT, 'vselect-fix-landing-plano.png')
await card.screenshot({ path: landingShot, animations: 'disabled' })
console.log('✓', landingShot)

const landingMeasure = await measurePanel(page, '.f-select')
console.log('LANDING_MEASURE', JSON.stringify(landingMeasure, null, 2))

const landingFull = path.join(OUT, 'vselect-fix-landing-full.png')
await page.screenshot({ path: landingFull, animations: 'disabled' })
console.log('✓', landingFull)

// playground
await page.goto(BASE + '/docs/components/vselect', { waitUntil: 'networkidle', timeout: 90_000 })
await page.waitForTimeout(800)

// rola até o playground
const playground = page.locator('.pg, [id="playground"]').first()
if (await playground.count()) {
  await playground.scrollIntoViewIfNeeded()
}
await page.waitForTimeout(400)

const trigger = page.locator('.pg__stage .v-select__trigger, .pg .v-select__trigger, #playground ~ * .v-select__trigger, .v-select__trigger').first()
await trigger.waitFor({ state: 'visible', timeout: 15_000 })
await trigger.click()
const docsPanel = page.locator('.v-select__panel').first()
await docsPanel.waitFor({ state: 'visible', timeout: 10_000 })

const docsOptions = docsPanel.locator('.v-select__option')
const docsCount = await docsOptions.count()
const targetIdx = Math.min(1, Math.max(0, docsCount - 1))
const target = docsOptions.nth(targetIdx)
await target.hover()
await page.waitForTimeout(200)

const playgroundShot = path.join(OUT, 'vselect-fix-playground.png')
// tenta recortar o palco; cai no painel+controle
const stage = page.locator('.pg__stage, .pg').first()
if (await stage.count()) {
  await stage.screenshot({ path: playgroundShot, animations: 'disabled' })
} else {
  await docsPanel.screenshot({ path: playgroundShot, animations: 'disabled' })
}
console.log('✓', playgroundShot)

const docsMeasure = await measurePanel(page, null)
console.log('DOCS_MEASURE', JSON.stringify(docsMeasure, null, 2))

const playgroundFull = path.join(OUT, 'vselect-fix-playground-full.png')
await page.screenshot({ path: playgroundFull, animations: 'disabled', fullPage: false })
console.log('✓', playgroundFull)

await browser.close()

const report = {
  landing: landingMeasure,
  playground: docsMeasure,
  consoleMsgs,
  shots: [landingShot, landingFull, playgroundShot, playgroundFull],
}
fs.writeFileSync(path.join(OUT, 'vselect-fix-measure.json'), JSON.stringify(report, null, 2))

function failReason(label, m) {
  const reasons = []
  if (!m || m.error) reasons.push(`${label}: ${m?.error || 'missing measure'}`)
  if (m?.glideCount) reasons.push(`${label}: still has ${m.glideCount} .v-select__glide-highlight`)
  if (m?.neighborOverlaps?.length) reasons.push(`${label}: active overlaps neighbors ${JSON.stringify(m.neighborOverlaps)}`)
  // opções não devem se sobrepor (além de um subpixel)
  if (m?.gaps?.some((g) => g.gap < -0.5)) reasons.push(`${label}: option rects overlap ${JSON.stringify(m.gaps)}`)
  const active = m?.optionRects?.find((o) => o.active)
  if (!active) reasons.push(`${label}: no data-active option`)
  else if (active.bg === 'rgba(0, 0, 0, 0)' || active.bg === 'transparent') reasons.push(`${label}: active option has no background (${active.bg})`)
  return reasons
}

const reasons = [...failReason('landing', landingMeasure), ...failReason('playground', docsMeasure)]
if (reasons.length) {
  console.error('FAIL\n' + reasons.join('\n'))
  process.exit(1)
}
console.log('PASS: highlight is the option background; no glide; no overlap into neighbors')
