import type { VSnapObject } from '../shared/snapUtils'

export type { VSnapGuides, VSnapObject } from '../shared/snapUtils'
export type VSnapGridObject = VSnapObject
export type VSnapGridVariant = 'visible' | 'subtle' | 'magnetic' | 'rulers'
export type VSnapGridSize = 'fine' | 'medium' | 'coarse'

export interface VSnapGridProps {
  /** Objetos posicionados no canvas (`v-model:objects`), em px. */
  objects?: VSnapGridObject[]
  /** Estilo da grade: `visible`, `subtle`, `magnetic` (só pontos de encaixe) ou `rulers` (grade com réguas). */
  variant?: VSnapGridVariant
  /** Densidade: `fine` 8px, `medium` 24px, `coarse` 48px. */
  size?: VSnapGridSize
  /** Passo da grade em px. Sobrepõe `size`. */
  gridSize?: number
  /** Encaixe magnético na grade. */
  snap?: boolean
  /** Encaixe nas bordas e centros de outros objetos. */
  snapToObjects?: boolean
  /** Mostra as guias de alinhamento durante o arrasto. */
  showGuides?: boolean
  /** Mostra as réguas (sempre ligadas em `variant="rulers"`). */
  showRulers?: boolean
  /** Esconde a grade (o encaixe continua valendo). */
  hideGrid?: boolean
  /** Distância de atração das guias (px). */
  threshold?: number
  /** Altura do canvas (px). */
  height?: number
  /** ID do objeto selecionado (`v-model:selected`). */
  selected?: string | null
  /** Desativa toda a interação. */
  disabled?: boolean
  /** Nome acessível do canvas. */
  ariaLabel?: string
}

export interface VSnapGridEmits {
  'update:objects': [objects: VSnapGridObject[]]
  'update:selected': [id: string | null]
  /** Objeto movido (arrasto ou setas). */
  move: [payload: { id: string; x: number; y: number }]
  /** Objeto redimensionado pelas alças. */
  resize: [payload: { id: string; w: number; h: number }]
}
