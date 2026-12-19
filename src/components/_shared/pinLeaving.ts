// O item que sai vira `position: absolute`; num container flex ele pularia para o início.
// Fixamos a caixa atual antes de sair para ele sumir no lugar enquanto os vizinhos deslizam (FLIP).
export function pinLeaving(el: Element) {
  const node = el as HTMLElement
  node.style.left = `${node.offsetLeft}px`
  node.style.top = `${node.offsetTop}px`
  node.style.width = `${node.offsetWidth}px`
}
