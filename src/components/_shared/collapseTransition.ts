// Hooks de <Transition> para um bloco com v-if abrir e fechar sem salto no
// conteúdo de baixo. Na saída a altura atual é fixada e recolhe até 0 (junto com
// padding, margem e borda); na entrada o caminho é o inverso, de 0 até a altura
// natural. Durações e curvas vêm do CSS (classes -enter-active / -leave-active),
// então com movimento reduzido (tokens em 0) tudo resolve na hora.
// Usado por VAlert (saída) e VThoughtLine (entrada e saída).

const COLLAPSED_PROPS = [
  'height',
  'paddingTop',
  'paddingBottom',
  'marginTop',
  'marginBottom',
  'borderTopWidth',
  'borderBottomWidth',
] as const

export function onCollapseBeforeLeave(el: Element) {
  const node = el as HTMLElement
  node.style.height = `${node.offsetHeight}px`
  node.style.overflow = 'hidden'
}

export function onCollapseLeave(el: Element) {
  const node = el as HTMLElement
  // Força o reflow para a altura fixada valer como ponto de partida da transição.
  void node.offsetHeight
  for (const prop of COLLAPSED_PROPS) node.style[prop] = '0px'
}

export function onCollapseAfterLeave(el: Element) {
  const node = el as HTMLElement
  node.style.overflow = ''
  for (const prop of COLLAPSED_PROPS) node.style[prop] = ''
}

export function onExpandEnter(el: Element) {
  const node = el as HTMLElement
  const height = node.offsetHeight
  // Ponto de partida em 0 sem animar: a transição fica suspensa só neste trecho.
  node.style.transition = 'none'
  node.style.overflow = 'hidden'
  for (const prop of COLLAPSED_PROPS) node.style[prop] = '0px'
  void node.offsetHeight
  node.style.transition = ''
  for (const prop of COLLAPSED_PROPS) node.style[prop] = ''
  node.style.height = `${height}px`
}

export function onExpandAfterEnter(el: Element) {
  const node = el as HTMLElement
  node.style.overflow = ''
  node.style.height = ''
}
