/**
 * Snapping compartilhado por VSnapGrid e VCanvasGrid: encaixe na grade, encaixe nas bordas/centros
 * de outros objetos (com guias de alinhamento) e limites mínimos de tamanho.
 */
export interface VSnapObject {
  id: string
  x: number
  y: number
  w: number
  h: number
  /** Nome exibido e anunciado (ex.: "Card", "Imagem"). */
  label?: string
  /** Objeto travado: sem arrastar, redimensionar ou selecionar. */
  disabled?: boolean
}

export interface VSnapRect {
  x: number
  y: number
  w: number
  h: number
}

export interface VSnapGuides {
  /** Posições x das guias verticais. */
  v: number[]
  /** Posições y das guias horizontais. */
  h: number[]
}

export interface VSnapOptions {
  gridSize: number
  /** Encaixe na grade. */
  snapToGrid: boolean
  /** Encaixe em bordas e centros de outros objetos. */
  snapToObjects: boolean
  /** Distância (px no mundo) para atrair às guias de objetos. */
  threshold: number
}

export function snapValue(value: number, gridSize: number): number {
  if (!gridSize || gridSize <= 0) return Math.round(value)
  return Math.round(value / gridSize) * gridSize
}

function edges(start: number, size: number) {
  return [start, start + size / 2, start + size]
}

/** Melhor alinhamento de um eixo: devolve o deslocamento a aplicar e a posição da guia. */
function bestAxis(own: number[], targets: number[], threshold: number): { delta: number; at: number } | null {
  let best: { delta: number; at: number } | null = null
  for (const o of own) {
    for (const t of targets) {
      const d = t - o
      if (Math.abs(d) <= threshold && (!best || Math.abs(d) < Math.abs(best.delta))) best = { delta: d, at: t }
    }
  }
  return best
}

/**
 * Encaixa a posição de um retângulo em movimento. Guias de objetos têm prioridade sobre a grade
 * (alinhar a um vizinho é a intenção mais provável quando ele está perto).
 */
export function snapMove(rect: VSnapRect, others: VSnapRect[], opts: VSnapOptions): { x: number; y: number; guides: VSnapGuides; snapped: boolean } {
  let x = rect.x
  let y = rect.y
  const guides: VSnapGuides = { v: [], h: [] }
  let snappedX = false
  let snappedY = false
  if (opts.snapToObjects && others.length) {
    const tx = others.flatMap((o) => edges(o.x, o.w))
    const ty = others.flatMap((o) => edges(o.y, o.h))
    const bx = bestAxis(edges(x, rect.w), tx, opts.threshold)
    const by = bestAxis(edges(y, rect.h), ty, opts.threshold)
    if (bx) {
      x += bx.delta
      guides.v.push(bx.at)
      snappedX = true
    }
    if (by) {
      y += by.delta
      guides.h.push(by.at)
      snappedY = true
    }
  }
  if (opts.snapToGrid) {
    if (!snappedX) x = snapValue(x, opts.gridSize)
    if (!snappedY) y = snapValue(y, opts.gridSize)
  }
  return { x: Math.round(x), y: Math.round(y), guides, snapped: opts.snapToGrid || snappedX || snappedY }
}

/** Redimensiona por uma alça (dx/dy em -1, 0, 1), encaixando as bordas movidas na grade. */
export function snapResize(
  start: VSnapRect,
  handle: [number, number],
  delta: { x: number; y: number },
  opts: Pick<VSnapOptions, 'gridSize' | 'snapToGrid'>,
  min = 8,
): VSnapRect {
  const [hx, hy] = handle
  let left = start.x
  let top = start.y
  let right = start.x + start.w
  let bottom = start.y + start.h
  const s = (v: number) => (opts.snapToGrid ? snapValue(v, opts.gridSize) : Math.round(v))
  if (hx === -1) left = Math.min(s(start.x + delta.x), right - min)
  if (hx === 1) right = Math.max(s(right + delta.x), left + min)
  if (hy === -1) top = Math.min(s(start.y + delta.y), bottom - min)
  if (hy === 1) bottom = Math.max(s(bottom + delta.y), top + min)
  return { x: left, y: top, w: right - left, h: bottom - top }
}

/** As 8 alças de seleção (cantos e pontos médios). */
export const SNAP_HANDLES: { id: string; dir: [number, number]; label: string }[] = [
  { id: 'nw', dir: [-1, -1], label: 'superior esquerda' },
  { id: 'n', dir: [0, -1], label: 'superior' },
  { id: 'ne', dir: [1, -1], label: 'superior direita' },
  { id: 'e', dir: [1, 0], label: 'direita' },
  { id: 'se', dir: [1, 1], label: 'inferior direita' },
  { id: 's', dir: [0, 1], label: 'inferior' },
  { id: 'sw', dir: [-1, 1], label: 'inferior esquerda' },
  { id: 'w', dir: [-1, 0], label: 'esquerda' },
]

/** Caixa que envolve todos os objetos (para minimapa e tamanho do mundo). */
export function boundsOf(rects: VSnapRect[]): VSnapRect {
  if (!rects.length) return { x: 0, y: 0, w: 0, h: 0 }
  const x = Math.min(...rects.map((r) => r.x))
  const y = Math.min(...rects.map((r) => r.y))
  const r = Math.max(...rects.map((o) => o.x + o.w))
  const b = Math.max(...rects.map((o) => o.y + o.h))
  return { x, y, w: r - x, h: b - y }
}
