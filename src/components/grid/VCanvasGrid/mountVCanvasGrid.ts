import type { IconifyIcon } from '@iconify/types'
import plusIcon from '@iconify-icons/keyline-icons/plus'
import minusIcon from '@iconify-icons/keyline-icons/minus'
import handIcon from '@iconify-icons/keyline-icons/hand-open'
import fullscreenIcon from '@iconify-icons/keyline-icons/fullscreen'
import fullscreenExitIcon from '@iconify-icons/keyline-icons/fullscreen-exit'
import messageIcon from '@iconify-icons/keyline-icons/message'
import copyIcon from '@iconify-icons/keyline-icons/copy'
import binIcon from '@iconify-icons/keyline-icons/bin'
import type { VCanvasGridPan, VCanvasGridProps, VCanvasGridSize } from './VCanvasGrid.types'

export const CANVAS_GRID_UI_ICONS = {
  zoomIn: plusIcon,
  zoomOut: minusIcon,
  pan: handIcon,
  fullscreen: fullscreenIcon,
  fullscreenExit: fullscreenExitIcon,
  comment: messageIcon,
  duplicate: copyIcon,
  delete: binIcon,
} satisfies Record<string, IconifyIcon>

/** Passo da grade (px) por densidade. */
export const CANVAS_GRID_SIZES: Record<VCanvasGridSize, number> = { compact: 8, default: 16, wide: 32 }

/** Degraus dos botões de zoom. */
export const CANVAS_ZOOM_STEPS = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 3, 4]

export const CANVAS_PAN_STEP = 40

export function clampZoom(z: number, min = 0.25, max = 4) {
  return Math.round(Math.min(Math.max(z, min), max) * 100) / 100
}

export function nextZoomStep(z: number, dir: 1 | -1, min = 0.25, max = 4) {
  const steps = CANVAS_ZOOM_STEPS.filter((s) => s >= min && s <= max)
  const n = dir > 0 ? steps.find((s) => s > z + 0.001) : [...steps].reverse().find((s) => s < z - 0.001)
  return clampZoom(n ?? z, min, max)
}

/** Novo pan para que o ponto de tela (cx, cy) continue sobre o mesmo ponto do mundo após o zoom. */
export function zoomAround(pan: VCanvasGridPan, zoom: number, next: number, cx: number, cy: number): VCanvasGridPan {
  const wx = (cx - pan.x) / zoom
  const wy = (cy - pan.y) / zoom
  return { x: Math.round(cx - wx * next), y: Math.round(cy - wy * next) }
}

export function mountVCanvasGrid(props: VCanvasGridProps) {
  const size = props.size ?? 'default'
  const variant = props.variant ?? 'lines'
  const gridSize = Math.max(2, props.gridSize ?? CANVAS_GRID_SIZES[size])
  const minZoom = props.minZoom ?? 0.25
  const maxZoom = props.maxZoom ?? 4
  return {
    size,
    variant,
    gridSize,
    minZoom,
    maxZoom,
    /** Espaçamento visual da grade (a apresentação desenha 1 linha a cada 4 passos). */
    visualGrid: variant === 'presentation' ? gridSize * 4 : gridSize,
    snap: props.snap !== false,
    height: props.height ?? 360,
  } as const
}
