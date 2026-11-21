import type { VSnapObject } from '../shared/snapUtils'

export type VCanvasGridObject = VSnapObject
export type VCanvasGridVariant = 'lines' | 'dots' | 'dense' | 'presentation'
export type VCanvasGridSize = 'compact' | 'default' | 'wide'

export interface VCanvasGridPan {
  x: number
  y: number
}

export interface VCanvasGridProps {
  /** Objetos do canvas (`v-model:objects`), em coordenadas do mundo (px com zoom 100%). */
  objects?: VCanvasGridObject[]
  /** Estilo da grade: `lines`, `dots`, `dense` (linhas menores + maiores) ou `presentation` (espaçamento amplo). */
  variant?: VCanvasGridVariant
  /** Densidade: `compact` 8px, `default` 16px, `wide` 32px. */
  size?: VCanvasGridSize
  /** Passo da grade em px. Sobrepõe `size`. */
  gridSize?: number
  /** Encaixe na grade e nos objetos ao arrastar. */
  snap?: boolean
  /** Mostra os controles de zoom, mão (pan) e tela cheia. */
  showControls?: boolean
  /** Mostra o minimapa de navegação. */
  showMinimap?: boolean
  /** Mostra a barra flutuante de ações do objeto selecionado. */
  showToolbar?: boolean
  /** Zoom (`v-model:zoom`). 1 = 100%. */
  zoom?: number
  minZoom?: number
  maxZoom?: number
  /** Deslocamento da vista em px de tela (`v-model:pan`). */
  pan?: VCanvasGridPan
  /** ID do objeto selecionado (`v-model:selected`). */
  selected?: string | null
  /** Altura do canvas (px). */
  height?: number
  /** Desativa pan, zoom e edição. */
  disabled?: boolean
  /** Nome acessível do canvas. */
  ariaLabel?: string
}

export interface VCanvasGridEmits {
  'update:objects': [objects: VCanvasGridObject[]]
  'update:selected': [id: string | null]
  'update:zoom': [zoom: number]
  'update:pan': [pan: VCanvasGridPan]
  /** Botão de comentário da barra do objeto. */
  comment: [payload: { id: string }]
  /** Objeto movido ou redimensionado. */
  change: [payload: { object: VCanvasGridObject; kind: 'move' | 'resize' | 'nudge' | 'duplicate' | 'delete' }]
}
