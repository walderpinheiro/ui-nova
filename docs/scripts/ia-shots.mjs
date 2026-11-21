// Verificação da seção IA e da nova taxonomia: console sem erros, renderer A2UI funcionando, galeria,
// axe nos exemplos e na galeria, mobile 390 px sem overflow, capturas.
// Uso: node scripts/ia-shots.mjs [baseURL]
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
  { name: 'ia', url: '/docs/ia' },
  { name: 'ia-a2ui', url: '/docs/ia/a2ui' },
  { name: 'ia-catalogo', url: '/docs/ia/a2ui/catalogo' },
  { name: 'ia-exemplos', url: '/docs/ia/a2ui/exemplos' },
  { name: 'ia-galeria', url: '/docs/ia/a2ui/galeria' },
  { name: 'ia-skills', url: '/docs/ia/a2ui/skills' },
  { name: 'ia-decisoes', url: '/docs/ia/a2ui/decisoes' },
  { name: 'docs-index', url: '/docs' },
  { name: 'vtoolbarbutton', url: '/docs/components/vtoolbarbutton' },
]
const problems = []
const checks = []
const _push = checks.push.bind(checks)
checks.push = (c) => (console.log(`${c[1] ? '✓' : '✗'} ${c[0]}`), _push(c))
const browser = await chromium.launch()
const AXE = fs.readFileSync(path.resolve(ROOT, '../a2ui/packages/a2ui/node_modules/axe-core/axe.min.js'), 'utf8')
async function axe(page, selector) {
  await page.addScriptTag({ content: AXE })
  // contraste medido em repouso: espera as transições finitas (fade/entrada) terminarem
  await page.evaluate(() => Promise.all(document.getAnimations()
    .filter((a) => a.effect?.getComputedTiming?.().iterations !== Infinity)
    .map((a) => a.finished.catch(() => {}))))
  return page.evaluate(async (sel) => {
    const r = await window.axe.run(sel, { resultTypes: ['violations'] })
    return r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => `${v.id} (${v.nodes.length}): ${v.nodes[0]?.target}`)
  }, selector)
}

async function open(theme, url) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, colorScheme: theme })
  await ctx.addInitScript((t) => localStorage.setItem('v-theme', t), theme)
  const page = await ctx.newPage()
  const errs = []
  page.on('console', (m) => m.type() === 'error' && errs.push(m.text()))
  page.on('pageerror', (e) => errs.push(String(e)))
  await page.goto(BASE + url, { waitUntil: 'networkidle' })
  await page.waitForTimeout(600)
  return { ctx, page, errs }
}

for (const theme of ['dark', 'light']) {
  for (const p of pages) {
    const { ctx, page, errs } = await open(theme, p.url)
    if (p.name === 'ia') {
      // demo do chat: envia uma mensagem e espera a resposta simulada
      const input = page.locator('[data-test="ia-chat-demo"] textarea, [data-test="ia-chat-demo"] input[type="text"]').first()
      await input.fill('Resuma os erros de hoje')
      await input.press('Enter')
      await page.waitForTimeout(2200)
      const txt = await page.locator('[data-test="ia-chat-demo"]').innerText()
      checks.push([`${theme} chat responde`, txt.includes('Anotado')])
    }
    if (p.name === 'ia-galeria') {
      const cards = page.locator('[data-test="a2ui-gallery"] .a2g__card')
      const n = await cards.count()
      const stats = await page.evaluate(() => {
        const out = { stages: 0, empty: [] }
        for (const st of document.querySelectorAll('[data-test="a2ui-gallery"] .a2g__stage')) {
          out.stages++
          const card = st.closest('.a2g__card')
          const opener = st.querySelector(':scope > .v-button, :scope > button')
          const surf = st.querySelector('.a2-surface')
          if (!surf || (!opener && !surf.textContent.trim() && !surf.querySelector('img,svg,input,canvas,[role]'))) out.empty.push(card.dataset.component + '/' + st.dataset.stage)
        }
        return out
      })
      checks.push([`${theme} galeria com 73 componentes`, n === 73])
      checks.push([`${theme} galeria: 146 renderizações (light + dark)`, stats.stages === 146])
      checks.push([`${theme} galeria: nenhuma renderização vazia${stats.empty.length ? ' → ' + stats.empty.join(', ') : ''}`, stats.empty.length === 0])
      const sheet = page.locator('.a2g__card[data-component="Sheet"] .a2g__stage[data-stage="light"]')
      await sheet.getByRole('button', { name: 'Abrir Sheet' }).click()
      await page.waitForTimeout(500)
      checks.push([`${theme} galeria: Sheet abre pelo data model`, (await page.getByText('Conteúdo lateral.').count()) > 0])
      await page.keyboard.press('Escape')
      await page.waitForTimeout(400)
      const v = await axe(page, '[data-test="a2ui-gallery"]')
      checks.push([`${theme} axe galeria: 0 violações sérias${v.length ? ' → ' + v.join(' · ') : ''}`, v.length === 0])
    }
    if (p.name === 'ia-exemplos' && theme === 'light') {
      const v = await axe(page, '[data-test="a2ui-preview"]')
      checks.push([`light axe exemplo 1: 0 violações sérias${v.length ? ' → ' + v.join(' · ') : ''}`, v.length === 0])
    }
    if (p.name === 'ia-exemplos' && theme === 'dark') {
      const pv = page.locator('[data-test="a2ui-preview"]')
      const ax1 = await axe(page, '[data-test="a2ui-preview"]')
      checks.push([`dark axe exemplo 1: 0 violações sérias${ax1.length ? ' → ' + ax1.join(' · ') : ''}`, ax1.length === 0])
      // exemplo 1: preenche e envia
      checks.push(['ex1 renderiza Section', (await pv.innerText()).includes('Abrir chamado de suporte')])
      const enviarDisabled = await pv.getByRole('button', { name: 'Enviar chamado' }).isDisabled()
      checks.push(['ex1 botão desabilitado por @checks', enviarDisabled])
      await pv.getByLabel('Nome').fill('Ana Souza')
      await pv.getByLabel('E-mail').fill('ana@example.com')
      await pv.locator('.v-select').first().click()
      await page.getByRole('option', { name: 'Acesso e login' }).click()
      await pv.getByLabel('Descrição').fill('Depois de trocar a senha o SSO volta para a tela inicial.')
      await page.waitForTimeout(200)
      await pv.getByRole('button', { name: 'Enviar chamado' }).click()
      await page.waitForTimeout(300)
      const log = await page.locator('.a2p').innerText()
      checks.push(['ex1 action chamado.enviar com context', log.includes('chamado.enviar') && log.includes('Ana Souza') && log.includes('"acesso"')])
      await page.screenshot({ path: path.join(OUT, 'ia-exemplos-ex1-action-dark.png'), fullPage: true })
      await page.getByRole('button', { name: 'Aplicar todas' }).click()
      await page.waitForTimeout(400)
      checks.push(['ex1 Alert de sucesso com protocolo', (await pv.innerText()).includes('SUP-20931')])
      // exemplo 2
      await page.getByRole('tab', { name: /Dashboard/ }).click()
      await page.waitForTimeout(500)
      const t2 = await pv.innerText()
      checks.push(['ex2 StatCard formatCurrency', /R\$\s?1\.843\.200/.test(t2)])
      checks.push(['ex2 Table com linhas', t2.includes('Atlas Logística')])
      const ax2 = await axe(page, '[data-test="a2ui-preview"]')
      checks.push([`axe exemplo 2: 0 violações sérias${ax2.length ? ' → ' + ax2.join(' · ') : ''}`, ax2.length === 0])
      await page.getByRole('button', { name: 'Aplicar todas' }).click()
      await page.waitForTimeout(400)
      checks.push(['ex2 updateDataModel /kpis', /R\$\s?612\.400/.test(await pv.innerText())])
      await page.screenshot({ path: path.join(OUT, 'ia-exemplos-ex2-dark.png'), fullPage: true })
      // exemplo 3
      await page.getByRole('tab', { name: /Lista de integrações/ }).click()
      await page.waitForTimeout(500)
      const t3 = await pv.innerText()
      checks.push(['ex3 template List com 3 itens', t3.includes('Slack') && t3.includes('Google Drive') && t3.includes('Jira')])
      const ax3 = await axe(page, '[data-test="a2ui-preview"]')
      checks.push([`axe exemplo 3: 0 violações sérias${ax3.length ? ' → ' + ax3.join(' · ') : ''}`, ax3.length === 0])
      await pv.getByRole('button', { name: 'Remover Jira' }).click()
      await page.waitForTimeout(300)
      checks.push(['ex3 action pedirRemocao', (await page.locator('.a2p').innerText()).includes('integracao.pedirRemocao')])
      await page.getByRole('button', { name: 'Aplicar próxima mensagem' }).click()
      await page.getByRole('button', { name: 'Aplicar próxima mensagem' }).click()
      await page.waitForTimeout(600)
      checks.push(['ex3 Modal aberto', await page.locator('.v-dialog--open').isVisible().catch(() => false)])
      await page.screenshot({ path: path.join(OUT, 'ia-exemplos-ex3-modal-dark.png') })
      await page.locator('.v-dialog--open').getByRole('button', { name: 'Remover', exact: true }).click()
      await page.waitForTimeout(500)
      checks.push(['ex3 action integracao.remover (confirmAction do Modal)', (await page.locator('.a2p').innerText()).includes('integracao.remover')])
      await page.getByRole('button', { name: 'Aplicar todas' }).click()
      await page.waitForTimeout(600)
      checks.push(['ex3 Jira removido', !(await pv.innerText()).includes('Jira')])
      // decisões D3/D4/D5/D10/D11: JSONL manual com surface do catálogo básico e uma com o URN antigo
      const jsonl = [
        { version: '1.0', createSurface: { surfaceId: 'compat', catalogId: 'https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json', components: [
          { id: 'root', component: 'Column', children: ['tf'] },
          { id: 'tf', component: 'TextField', label: 'Cidade compat' },
        ] } },
        { version: '1.0', createSurface: { surfaceId: 'sensivel', catalogId: 'https://ui-nova.example.com/a2ui/catalog/v1.json', components: [
          { id: 'root', component: 'PasswordInput', label: 'Senha' },
        ] } },
        { version: '1.0', createSurface: { surfaceId: 'tabela', catalogId: 'https://ui-nova.example.com/a2ui/catalog/v1.json', components: [
          { id: 'root', component: 'Table', columns: [{ key: 'nome', label: 'Nome' }, { key: 'xyz', label: 'Inexistente' }], rows: [{ id: 'a', nome: 'Linha A' }] },
        ] } },
        { version: '1.0', createSurface: { surfaceId: 'legado', catalogId: 'urn:vueui-nova-kit:a2ui:catalog:v1', components: [{ id: 'root', component: 'Text', text: 'URN legado aceito' }] } },
      ].map((m) => JSON.stringify(m)).join('\n')
      await page.getByText('Enviar uma mensagem manual').click()
      await page.waitForTimeout(300)
      await page.locator('.a2p__manual textarea').fill(jsonl)
      await page.getByRole('button', { name: 'Processar' }).click()
      await page.waitForTimeout(600)
      const tm = await pv.innerText()
      const lg = await page.locator('.a2p').innerText()
      checks.push(['D5 JSONL processado + D4 TextField→TextInput', (await pv.getByLabel('Cidade compat').count()) > 0])
      checks.push(['D3 URN legado aceito', tm.includes('URN legado aceito')])
      checks.push(['D11 PasswordInput bloqueado sem opt-in do host', !tm.includes('Senha') && lg.includes('D11')])
      checks.push(['D10 coluna inexistente vira error', lg.includes('coluna \\"xyz\\"') || lg.includes('coluna "xyz"')])
      await page.screenshot({ path: path.join(OUT, 'ia-exemplos-decisoes-dark.png'), fullPage: true })
      await page.getByRole('tab', { name: /Formulário/ }).click()
      await page.waitForTimeout(500)
    }
    await page.screenshot({ path: path.join(OUT, `${p.name}-${theme}.png`), fullPage: true })
    if (p.name === 'docs-index' && theme === 'dark') {
      const side = page.locator('.docs__side')
      await page.setViewportSize({ width: 1280, height: 2600 })
      await page.waitForTimeout(300)
      await page.evaluate(() => {
        const s = document.querySelector('.docs__side')
        if (s) s.style.height = 'auto'
        const n = document.querySelector('.sb__nav')
        if (n) n.style.overflow = 'visible'
      })
      await side.screenshot({ path: path.join(OUT, 'taxonomy-sidebar.png') })
    }
    if (errs.length) problems.push(`${p.name}/${theme}: ${errs.join(' | ')}`)
    console.log(`${errs.length ? '✗' : '✓'} ${p.name} ${theme}`)
    await ctx.close()
  }
}
// mobile 390 px: nenhuma página da seção IA rola na horizontal (o corte à esquerda vinha disso)
for (const theme of ['light', 'dark']) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, colorScheme: theme })
  await ctx.addInitScript((t) => localStorage.setItem('v-theme', t), theme)
  const page = await ctx.newPage()
  for (const p of pages.filter((x) => x.name.startsWith('ia'))) {
    await page.goto(BASE + p.url, { waitUntil: 'networkidle' })
    await page.waitForTimeout(500)
    const m = await page.evaluate(() => ({ W: document.documentElement.clientWidth, sw: document.documentElement.scrollWidth }))
    checks.push([`${theme} 390px ${p.url} sem overflow horizontal (scrollWidth ${m.sw})`, m.sw <= m.W])
    await page.screenshot({ path: path.join(OUT, `m390-${p.name}-${theme}.png`) })
  }
  await ctx.close()
}
await browser.close()
console.log(`${checks.filter(([, v]) => v).length}/${checks.length} verificações ok`)
if (problems.length) console.log('Erros de console:\n  ' + problems.join('\n  '))
process.exit(problems.length || checks.some(([, v]) => !v) ? 1 : 0)
