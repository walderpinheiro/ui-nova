export type VThumbnailGridSize = 'sm' | 'md' | 'lg'
export type VThumbnailGridVariant = 'gallery' | 'files' | 'selectable' | 'compact'
export type VThumbnailGridSelection = 'none' | 'single' | 'multiple'
export type VThumbnailKind = 'image' | 'video' | 'file'
export type VThumbnailAction = 'view' | 'download' | 'more'

export interface VThumbnailItem {
  id: string
  /** Nome do arquivo ou título (vira o nome acessível da miniatura). */
  label: string
  /** Metadado: tamanho, data ou tipo (ex.: "2,4 MB · há 2 dias"). */
  meta?: string
  /** URL da imagem de pré-visualização (imagens e capas de vídeo). */
  src?: string
  /** Texto alternativo da imagem. Sem `alt`, a imagem é decorativa (o rótulo já nomeia a miniatura). */
  alt?: string
  /** Tipo de conteúdo. Default: `image` com `src`, `file` sem. */
  kind?: VThumbnailKind
  /** Extensão para o ícone de arquivo (`pdf`, `doc`, `xls`, `ppt`, `zip`...). */
  fileType?: string
  /** Mostra o esqueleto de carregamento. */
  loading?: boolean
  /** Desativa a miniatura. */
  disabled?: boolean
}

export interface VThumbnailGridProps {
  /** Miniaturas exibidas na grade. */
  items?: VThumbnailItem[]
  /** Tamanho da miniatura: `sm` 64px, `md` 96px, `lg` 128px (largura mínima da coluna proporcional). */
  size?: VThumbnailGridSize
  /** Layout: `gallery` (fotos), `files` (ícones de documento), `selectable` (seleção múltipla) ou `compact` (grade densa sem legenda visível). */
  variant?: VThumbnailGridVariant
  /** Modo de seleção. `variant="selectable"` usa `multiple` quando omitido. */
  selection?: VThumbnailGridSelection
  /** IDs selecionados (`v-model`). */
  modelValue?: string[]
  /** Mostra as ações rápidas no hover/foco (ver, baixar, mais). */
  actions?: boolean
  /** Texto exibido quando não há itens. */
  emptyLabel?: string
  /** Nome acessível da grade. */
  ariaLabel?: string
}

export interface VThumbnailGridEmits {
  'update:modelValue': [ids: string[]]
  /** Miniatura ativada (Enter, Espaço ou clique) quando não há seleção. */
  open: [item: VThumbnailItem]
  /** Ação rápida do overlay. */
  action: [payload: { item: VThumbnailItem; action: VThumbnailAction }]
}
