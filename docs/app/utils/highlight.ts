/** Realce de sintaxe mínimo (sem dependências) para vue/html, ts/js, css e bash. */
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

type Rule = [RegExp, string]

const RULES: Record<string, Rule[]> = {
  ts: [
    [/\/\/[^\n]*|\/\*[\s\S]*?\*\//y, 'c'],
    [/'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`/y, 's'],
    [/\b(?:import|from|export|default|const|let|var|function|return|if|else|new|type|interface|as|await|async|true|false|null|undefined)\b/y, 'k'],
    [/\b\d+(?:\.\d+)?\b/y, 'n'],
    [/\b[A-Z][A-Za-z0-9]*\b/y, 't'],
    [/[A-Za-z_$][\w$]*(?=\()/y, 'f'],
  ],
  css: [
    [/\/\*[\s\S]*?\*\//y, 'c'],
    [/--[\w-]+/y, 'p'],
    [/[\w-]+(?=\s*:)/y, 'a'],
    [/'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"/y, 's'],
    [/@[\w-]+/y, 'k'],
    [/#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|rem|em|ms|s|%)?/y, 'n'],
    [/[.#[:][\w-]+(?:=[\w'"-]+\])?/y, 't'],
  ],
  bash: [
    [/#[^\n]*/y, 'c'],
    [/'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"/y, 's'],
    [/^(?:npm|npx|pnpm|yarn|bun)\b|(?<=\s)(?:install|add|run|dev|build)\b/my, 'k'],
    [/\s--?[\w-]+/y, 'a'],
  ],
}

function tokenize(src: string, rules: Rule[]) {
  let out = ''
  let i = 0
  let plain = ''
  outer: while (i < src.length) {
    for (const [re, cls] of rules) {
      re.lastIndex = i
      const m = re.exec(src)
      if (m && m.index === i && m[0].length) {
        out += esc(plain)
        plain = ''
        out += `<span class="tk-${cls}">${esc(m[0])}</span>`
        i += m[0].length
        continue outer
      }
    }
    plain += src[i]
    i++
  }
  return out + esc(plain)
}

function highlightHtml(src: string) {
  // separa blocos <script>/<style> e realça tags/atributos do template
  return src.replace(
    /(<script[^>]*>)([\s\S]*?)(<\/script>)|(<style[^>]*>)([\s\S]*?)(<\/style>)|(<!--[\s\S]*?-->)|(<\/?)([A-Za-z][\w.-]*)((?:\s+[^\s=>\/]+(?:=(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*(\/?>)|([^<]+)/g,
    (m, so, sb, sc, to, tb, tc, comment, open, tag, attrs, close, text) => {
      if (so) return highlightHtml(so) + tokenize(sb, RULES.ts) + highlightHtml(sc)
      if (to) return highlightHtml(to) + tokenize(tb, RULES.css) + highlightHtml(tc)
      if (comment) return `<span class="tk-c">${esc(comment)}</span>`
      if (tag) {
        const a = (attrs || '').replace(
          /(\s+)([^\s=]+)(?:=("[^"]*"|'[^']*'|[^\s>]+))?/g,
          (_: string, sp: string, name: string, val?: string) =>
            `${sp}<span class="tk-a">${esc(name)}</span>${val ? `=<span class="tk-s">${esc(val)}</span>` : ''}`,
        )
        return `<span class="tk-p">${esc(open)}</span><span class="tk-t">${esc(tag)}</span>${a}<span class="tk-p">${esc(close.trim() === '/>' ? ' />' : close)}</span>`
      }
      return esc(text ?? m)
    },
  )
}

export function highlight(src: string, lang = 'vue') {
  if (lang === 'vue' || lang === 'html') return highlightHtml(src)
  if (lang === 'css' || lang === 'scss') return tokenize(src, RULES.css)
  if (lang === 'bash' || lang === 'sh') return tokenize(src, RULES.bash)
  return tokenize(src, RULES.ts)
}
