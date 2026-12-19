/** Componentes que abrem por cima da página. No docs, o exemplo só monta depois do clique. */
export const DOC_OVERLAY_COMPONENTS = new Set(['VDialog', 'VDrawer', 'VCommandPalette'])

export function isDocOverlay(name: string): boolean {
  return DOC_OVERLAY_COMPONENTS.has(name)
}
