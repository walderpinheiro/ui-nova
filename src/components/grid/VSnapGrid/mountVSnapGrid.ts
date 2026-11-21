import type { VSnapGridProps, VSnapGridSize } from './VSnapGrid.types'

/** Passo da grade (px) por densidade. */
export const SNAP_GRID_SIZES: Record<VSnapGridSize, number> = { fine: 8, medium: 24, coarse: 48 }

export const SNAP_GRID_RULER = 20

export function mountVSnapGrid(props: VSnapGridProps) {
  const size = props.size ?? 'medium'
  const variant = props.variant ?? 'visible'
  const gridSize = Math.max(2, props.gridSize ?? SNAP_GRID_SIZES[size])
  const rulers = variant === 'rulers' || Boolean(props.showRulers)
  return {
    size,
    variant,
    gridSize,
    rulers,
    snap: props.snap !== false,
    snapToObjects: props.snapToObjects !== false,
    showGuides: props.showGuides !== false,
    threshold: props.threshold ?? 6,
    height: props.height ?? 320,
  } as const
}

/** Marcas da régua: a cada 4 passos de grade, arredondado para múltiplos legíveis. */
export function rulerTicks(length: number, gridSize: number): number[] {
  const raw = gridSize * 4
  const step = raw <= 50 ? 50 : raw <= 100 ? 100 : 200
  const out: number[] = []
  for (let v = 0; v <= length; v += step) out.push(v)
  return out
}
