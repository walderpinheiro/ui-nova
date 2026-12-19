/** Markdown mínimo e seguro (escapa HTML) para descrições vindas do código-fonte. */
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export function inlineMd(s: string) {
  // Trechos entre crases saem do texto antes da ênfase: `--v-motion-*` não pode virar itálico.
  const codes: string[] = []
  return esc(s)
    .replace(/`([^`]+)`/g, (_, c: string) => `\u0000${codes.push(c) - 1}\u0000`)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
    .replace(/\u0000(\d+)\u0000/g, (_, i: string) => `<code>${codes[Number(i)]}</code>`)
}

export function md(src: string) {
  const lines = (src || '').replace(/\r/g, '').split('\n')
  const out: string[] = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) {
      i++
      continue
    }
    if (/^\s*\|/.test(line) && i + 1 < lines.length && /^\s*\|?\s*:?-{2,}/.test(lines[i + 1])) {
      const cells = (l: string) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim())
      const head = cells(line)
      i += 2
      const rows: string[][] = []
      while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(cells(lines[i++]))
      out.push(
        // roles explícitos: no celular as linhas viram blocos (display muda) e a tabela continua tabela para leitor de tela
        `<table role="table"><thead role="rowgroup"><tr role="row">${head.map((h) => `<th role="columnheader">${inlineMd(h)}</th>`).join('')}</tr></thead><tbody role="rowgroup">${rows
          .map((r) => `<tr role="row">${r.map((c) => `<td role="cell">${inlineMd(c)}</td>`).join('')}</tr>`)
          .join('')}</tbody></table>`,
      )
      continue
    }
    if (/^\s*[-*]\s+/.test(line)) {
      const items: string[] = []
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*[-*]\s+/, ''))
      out.push(`<ul>${items.map((x) => `<li>${inlineMd(x)}</li>`).join('')}</ul>`)
      continue
    }
    if (/^\s*\d+[.)]\s+/.test(line)) {
      const items: string[] = []
      while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*\d+[.)]\s+/, ''))
      out.push(`<ol>${items.map((x) => `<li>${inlineMd(x)}</li>`).join('')}</ol>`)
      continue
    }
    if (/^#{1,6}\s/.test(line)) {
      out.push(`<h4>${inlineMd(line.replace(/^#+\s*/, ''))}</h4>`)
      i++
      continue
    }
    if (/^```/.test(line)) {
      const buf: string[] = []
      i++
      while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++])
      i++
      out.push(`<pre><code>${esc(buf.join('\n'))}</code></pre>`)
      continue
    }
    const para: string[] = []
    while (i < lines.length && lines[i].trim() && !/^\s*(\||[-*]\s|\d+[.)]\s|#|```)/.test(lines[i])) para.push(lines[i++])
    if (!para.length) {
      out.push(`<p>${inlineMd(lines[i++])}</p>`)
      continue
    }
    out.push(`<p>${inlineMd(para.join(' '))}</p>`)
  }
  return out.join('\n')
}
