/**
 * Guardas de design system: varredura estática de src/components.
 *
 * (a) Durações literais (ms/s) em transition/animation/duration fora de
 *     `@media (prefers-reduced-motion ...)`. Tokens (--v-motion-*) são via var(),
 *     então não disparam. src/tokens não é varrido (fica fora de src/components).
 * (b) `@keyframes` com "spin" no nome fora de VSpinner (o spinner oficial).
 * (c) `<button` cru em composites .vue (fora de primitives/ e de VButton), com
 *     ALLOWLIST explícita. Entradas da allowlist são justificadas; violações
 *     reais NÃO entram na allowlist e fazem o teste falhar.
 * (d) Em cada .vue, o `import './X.scss'` do próprio componente vem depois dos
 *     imports dos componentes filhos. A classe de elemento do pai (ex.
 *     `v-command-item__shortcut`) vai na raiz do filho (`v-kbd`) com a mesma
 *     especificidade; quem carrega por último vence. Com o estilo próprio por
 *     último, o pai vence em qualquer ordem de carga (bundle, Storybook, docs).
 * (e) Nada de coluna de grid com largura mínima fixa grande (`minmax(240px, …)`):
 *     ela não encolhe nem quebra, e em tela estreita empurra o conteúdo para fora
 *     do pai. Use `minmax(min(240px, 100%), 1fr)` com `auto-fit`, ou flex com wrap.
 *
 * Só node:fs/node:path, sem dependências novas.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { describe, expect, it } from 'vitest'

// Vitest roda a partir da raiz do repo; import.meta.url não é file: no jsdom.
const COMPONENTS_DIR = join(process.cwd(), 'src', 'components')

/**
 * Composites com `<button>` cru que foram revisados e são justificados.
 * Chave: caminho relativo a src/components. Valor: motivo.
 * Qualquer `<button` novo em composite fora desta lista quebra o teste.
 * Entradas obsoletas (arquivo sumiu ou não tem mais `<button`) também quebram,
 * para a lista não virar depósito.
 */
const RAW_BUTTON_ALLOWLIST: Record<string, string> = {
  'form/VSelect/VSelect.vue':
    'trigger do próprio select; VButton só é usado para limpar (irmão do trigger, ver comentário no código)',
  'navigation/VDropdownMenu/VDropdownMenu.vue':
    'trigger de fallback quando não há slot, e itens role=menuitem do menu',
  'navigation/VContextMenu/VContextMenu.vue':
    'menu aberto por contextmenu no ponteiro, com typeahead e submenu próprios; VDropdownMenu é trigger-based',
  'navigation/VMenuBar/VMenuBar.vue': 'barra de menu: triggers e itens role=menuitem',
  'navigation/VCommandItem/VCommandItem.vue': 'item da paleta de comandos (role=option)',
  'navigation/VSidebar/VSidebarNode.vue': 'nó de árvore da sidebar (role=treeitem)',
  'navigation/VTabs/VTabs.vue': 'abas role=tab com roving tabindex próprio',
  'navigation/VSegmentedControl/VSegmentedControl.vue':
    'segmentos role=radio com roving tabindex próprio',
  'feedback/VAccordion/VAccordionItem.vue': 'cabeçalho de disclosure do próprio VAccordion',
  'form/VColorPicker/VColorPicker.vue':
    'swatches e trigger com background dinâmico, sem equivalente em VButton (comentário no código)',
  'form/VDatePicker/VDatePicker.vue':
    'campo-texto do picker e células do grid role=gridcell (comentários no código)',
  'form/VSlider/VSlider.vue': 'handles do slider (role=slider) posicionados por JS',
  'images/VAvatar/VAvatar.vue': 'avatar interativo, botão só quando config.interactive',
  'images/VImageGallery/VImageGallery.vue':
    'miniaturas em que o conteúdo é a própria imagem (comentário no código)',
  'grid/VThumbnailGrid/VThumbnailGrid.vue':
    'miniatura cujo conteúdo é a própria pré-visualização com legenda, como no VImageGallery (comentário no código); as ações rápidas usam VButton',
  'table/VTable/internal/VSortableHeader.vue':
    'cabeçalho de ordenação dentro de th (semântica columnheader)',
}

type SourceFile = { file: string; rel: string; text: string }

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) walk(full, out)
    else if (/\.(scss|vue)$/.test(name)) out.push(full)
  }
  return out
}

const toRel = (file: string) => relative(COMPONENTS_DIR, file).split(sep).join('/')

/** Substitui os trechos por espaços, preservando quebras de linha (mesmas posições). */
function blank(text: string, ranges: Array<[number, number]>): string {
  const chars = text.split('')
  for (const [start, end] of ranges) {
    for (let i = start; i < end; i++) if (chars[i] !== '\n') chars[i] = ' '
  }
  return chars.join('')
}

function matchRanges(text: string, re: RegExp): Array<[number, number]> {
  return [...text.matchAll(re)].map((m) => [m.index!, m.index! + m[0].length])
}

function stripComments(text: string): string {
  return blank(text, [
    ...matchRanges(text, /\/\*[\s\S]*?\*\//g),
    ...matchRanges(text, /<!--[\s\S]*?-->/g),
    // `//` de comentário de linha; ignora `https://` (precedido de ':' ou letra).
    ...matchRanges(text, /(?<![:\w])\/\/[^\n]*/g),
  ])
}

/** Remove blocos `@media (prefers-reduced-motion ...) { ... }` com balanceamento de chaves. */
function stripReducedMotion(text: string): string {
  const ranges: Array<[number, number]> = []
  for (const m of text.matchAll(/@media[^{;]*prefers-reduced-motion[^{]*\{/g)) {
    const start = m.index!
    const open = start + m[0].length - 1
    let depth = 0
    let end = text.length
    for (let i = open; i < text.length; i++) {
      if (text[i] === '{') depth++
      else if (text[i] === '}') {
        depth--
        if (depth === 0) {
          end = i + 1
          break
        }
      }
    }
    ranges.push([start, end])
  }
  return blank(text, ranges)
}

const lineOf = (text: string, index: number) => text.slice(0, index).split('\n').length

function loadSources(): SourceFile[] {
  return walk(COMPONENTS_DIR).map((file) => {
    const raw = readFileSync(file, 'utf8')
    return {
      file,
      rel: toRel(file),
      text: stripReducedMotion(stripComments(raw)),
    }
  })
}

const sources = loadSources()

const isUnder = (rel: string, folder: string) => rel.startsWith(`${folder}/`)

describe('design guards', () => {
  it('(a) sem durações literais em transition/animation/duration fora de reduced-motion', () => {
    const DECL_RE = /(?<![\w-])(transition|animation)(?:-duration|-delay)?\s*:([^;{}]*)/g
    const TIME_RE = /\b\d+(?:\.\d+)?m?s\b/
    const violations: string[] = []

    for (const src of sources) {
      for (const m of src.text.matchAll(DECL_RE)) {
        // Tokens de motion (var(--v-motion-*)) são permitidos; só o restante é checado.
        const value = m[2].replace(/var\([^()]*\)/g, '')
        const literal = value.match(TIME_RE)
        if (literal) {
          violations.push(`${src.rel}:${lineOf(src.text, m.index!)} ${m[1]} usa literal "${literal[0]}"`)
        }
      }
    }

    expect(violations).toEqual([])
  })

  it('(b) @keyframes com "spin" só em VSpinner', () => {
    const violations: string[] = []
    for (const src of sources) {
      if (isUnder(src.rel, 'feedback/VSpinner')) continue
      for (const m of src.text.matchAll(/@keyframes\s+([\w-]*spin[\w-]*)/g)) {
        violations.push(`${src.rel}:${lineOf(src.text, m.index!)} @keyframes ${m[1]}`)
      }
    }

    expect(violations).toEqual([])
  })

  it('(c) composites não usam <button> cru fora da allowlist', () => {
    const composites = sources.filter(
      (src) =>
        src.file.endsWith('.vue') &&
        !isUnder(src.rel, 'primitives') &&
        !isUnder(src.rel, 'form/VButton'),
    )

    const violations: string[] = []
    const withRawButton = new Set<string>()

    for (const src of composites) {
      const m = /<button[\s>]/.exec(src.text)
      if (!m) continue
      withRawButton.add(src.rel)
      if (!(src.rel in RAW_BUTTON_ALLOWLIST)) {
        violations.push(`${src.rel}:${lineOf(src.text, m.index)} <button> cru fora da allowlist`)
      }
    }

    // Entradas obsoletas: arquivo removido ou sem <button> cru mesmo na allowlist.
    const stale = Object.keys(RAW_BUTTON_ALLOWLIST)
      .filter((rel) => !withRawButton.has(rel))
      .map((rel) => `${rel}: entrada obsoleta na allowlist (sem <button> cru ou arquivo inexistente)`)

    expect([...violations, ...stale]).toEqual([])
  })

  it('(d) o estilo próprio do componente é importado depois dos componentes filhos', () => {
    const violations: string[] = []
    for (const src of sources) {
      if (!src.file.endsWith('.vue')) continue
      const lines = src.text.split('\n')
      let lastOwnStyle = -1
      let lastChild = -1
      lines.forEach((line, i) => {
        if (/^import\s+['"]\.[^'"]*\.scss['"]/.test(line)) lastOwnStyle = i
        else if (/from\s+['"]\.[^'"]*['"]/.test(line) && !/^import\s+type\b/.test(line)) lastChild = i
      })
      if (lastOwnStyle !== -1 && lastChild > lastOwnStyle) {
        violations.push(`${src.rel}:${lastOwnStyle + 1} import do .scss antes de um import de componente filho`)
      }
    }
    expect(violations).toEqual([])
  })

  it('(e) coluna de grid não tem largura mínima fixa que não cabe num celular', () => {
    const violations: string[] = []
    for (const src of sources) {
      if (!src.file.endsWith('.scss')) continue
      src.text.split('\n').forEach((line, i) => {
        if (/^\s*\/\//.test(line)) return
        // mínimo literal, ou literal como reserva de uma variável: minmax(var(--x, 280px), …)
        for (const m of line.matchAll(/minmax\(\s*(?:var\([^,()]+,\s*)?(\d+(?:\.\d+)?)(px|rem)/g)) {
          const px = Number(m[1]) * (m[2] === 'rem' ? 16 : 1)
          if (px >= 200) violations.push(`${src.rel}:${i + 1} ${line.trim()}`)
        }
      })
    }
    expect(violations).toEqual([])
  })

  it('(f) grades automáticas limitam o mínimo do item à largura do pai', () => {
    const scss = readFileSync(join(COMPONENTS_DIR, 'grid/VAutoLayoutGrid/VAutoLayoutGrid.scss'), 'utf8')
    expect(scss).toContain('minmax(min(var(--v-grid-min-item-width, 280px), 100%), 1fr)')
  })
})
