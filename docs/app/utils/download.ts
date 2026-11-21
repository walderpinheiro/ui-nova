/** Baixa um arquivo estático da docs (ex.: /a2ui/catalog/v1.json) a partir de um VButton. */
export function downloadFile(url: string, name?: string) {
  const a = document.createElement('a')
  a.href = url
  a.download = name ?? url.split('/').pop() ?? ''
  document.body.appendChild(a)
  a.click()
  a.remove()
}

export function openTab(url: string) {
  window.open(url, '_blank', 'noopener')
}
