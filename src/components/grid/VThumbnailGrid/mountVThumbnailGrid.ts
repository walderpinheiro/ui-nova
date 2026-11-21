import type { IconifyIcon } from '@iconify/types'
import eyeIcon from '@iconify-icons/keyline-icons/eye'
import downloadIcon from '@iconify-icons/keyline-icons/download'
import moreIcon from '@iconify-icons/keyline-icons/more-horizontal'
import checkIcon from '@iconify-icons/keyline-icons/check'
import playIcon from '@iconify-icons/keyline-icons/play'
import imageIcon from '@iconify-icons/keyline-icons/image'
import fileIcon from '@iconify-icons/keyline-icons/file'
import fileTextIcon from '@iconify-icons/keyline-icons/file-text'
import fileSpreadsheetIcon from '@iconify-icons/keyline-icons/file-spreadsheet'
import fileImageIcon from '@iconify-icons/keyline-icons/file-image'
import fileZipIcon from '@iconify-icons/keyline-icons/file-zip'
import type { VThumbnailGridProps, VThumbnailGridSelection, VThumbnailGridSize, VThumbnailItem, VThumbnailKind } from './VThumbnailGrid.types'

export const THUMBNAIL_GRID_UI_ICONS = {
  view: eyeIcon,
  download: downloadIcon,
  more: moreIcon,
  check: checkIcon,
  play: playIcon,
  image: imageIcon,
  file: fileIcon,
} satisfies Record<string, IconifyIcon>

/** Lado da miniatura (px) por tamanho. */
export const THUMBNAIL_SIZES: Record<VThumbnailGridSize, number> = { sm: 64, md: 96, lg: 128 }

type FileTone = 'error' | 'info' | 'success' | 'warning' | 'neutral'
const FILE_TYPES: Record<string, { icon: IconifyIcon; tone: FileTone }> = {
  pdf: { icon: fileTextIcon, tone: 'error' },
  doc: { icon: fileTextIcon, tone: 'info' },
  docx: { icon: fileTextIcon, tone: 'info' },
  txt: { icon: fileTextIcon, tone: 'neutral' },
  md: { icon: fileTextIcon, tone: 'neutral' },
  xls: { icon: fileSpreadsheetIcon, tone: 'success' },
  xlsx: { icon: fileSpreadsheetIcon, tone: 'success' },
  csv: { icon: fileSpreadsheetIcon, tone: 'success' },
  ppt: { icon: fileTextIcon, tone: 'warning' },
  pptx: { icon: fileTextIcon, tone: 'warning' },
  png: { icon: fileImageIcon, tone: 'info' },
  jpg: { icon: fileImageIcon, tone: 'info' },
  svg: { icon: fileImageIcon, tone: 'info' },
  zip: { icon: fileZipIcon, tone: 'neutral' },
}

export function resolveThumbnailKind(item: VThumbnailItem): VThumbnailKind {
  return item.kind ?? (item.src ? 'image' : 'file')
}

/** Ícone e tom do arquivo, pela extensão de `fileType` ou do rótulo. */
export function resolveFileVisual(item: VThumbnailItem) {
  const ext = (item.fileType ?? item.label.split('.').pop() ?? '').toLowerCase()
  const known = FILE_TYPES[ext]
  return { ext: ext && ext !== item.label.toLowerCase() ? ext.toUpperCase() : '', icon: known?.icon ?? fileIcon, tone: known?.tone ?? 'neutral' }
}

export function resolveThumbnailSelection(props: VThumbnailGridProps): VThumbnailGridSelection {
  return props.selection ?? (props.variant === 'selectable' ? 'multiple' : 'none')
}

/** Próximo índice da navegação por setas numa grade de `cols` colunas, pulando itens desativados. */
export function nextThumbnailIndex(
  current: number,
  key: string,
  count: number,
  cols: number,
  isDisabled: (i: number) => boolean = () => false,
): number {
  if (count === 0) return -1
  const step: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols }
  if (key === 'Home' || key === 'End') {
    const order = key === 'Home' ? [...Array(count).keys()] : [...Array(count).keys()].reverse()
    return order.find((i) => !isDisabled(i)) ?? current
  }
  const d = step[key]
  if (!d) return current
  let i = current + d
  while (i >= 0 && i < count) {
    if (!isDisabled(i)) return i
    i += d > 0 ? 1 : -1
  }
  return current
}

export function mountVThumbnailGrid(props: VThumbnailGridProps) {
  const size = props.size ?? 'md'
  const variant = props.variant ?? 'gallery'
  return {
    size,
    variant,
    px: THUMBNAIL_SIZES[size],
    selection: resolveThumbnailSelection(props),
    items: props.items ?? [],
  } as const
}
