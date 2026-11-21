/** Markdown inline mínimo e seguro (escapa HTML antes) para o primitivo Text. Links passam pela política de URL. */
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const httpsOnly = (u: string) => /^https:\/\//i.test(u)

export function inlineMd(s: string, allowUrl: (url: string) => boolean = httpsOnly): string {
  return esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label: string, url: string) => {
      const raw = url.replace(/&amp;/g, '&')
      return allowUrl(raw) ? `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>` : label
    })
}
