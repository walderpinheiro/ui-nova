import { computed, ref } from 'vue'
import { snapMove, snapResize, type VSnapGuides, type VSnapObject, type VSnapOptions, type VSnapRect } from './snapUtils'

export interface UseSnapObjectsOptions {
  objects: () => VSnapObject[]
  options: () => VSnapOptions
  /** Fator de escala tela → mundo (zoom do canvas). */
  scale?: () => number
  disabled?: () => boolean
  select: (id: string | null) => void
  /** Movimento/redimensionamento concluído: nova lista de objetos. */
  commit: (objects: VSnapObject[], changed: VSnapObject, kind: 'move' | 'resize' | 'nudge') => void
}

/**
 * Arrastar, redimensionar e mover pelo teclado objetos com snapping. Usado por VSnapGrid e
 * VCanvasGrid; cada componente só desenha os objetos e liga os eventos.
 */
export function useSnapObjects(o: UseSnapObjectsOptions) {
  const live = ref<{ id: string; rect: VSnapRect } | null>(null)
  const guides = ref<VSnapGuides>({ v: [], h: [] })
  const interaction = ref<'move' | 'resize' | null>(null)

  let start: { px: number; py: number; rect: VSnapRect; id: string; handle: [number, number] | null } | null = null

  const rectOf = (obj: VSnapObject): VSnapRect => (live.value && live.value.id === obj.id ? live.value.rect : obj)
  const others = (id: string) => o.objects().filter((x) => x.id !== id)

  function onPointerDown(event: PointerEvent, obj: VSnapObject, handle: [number, number] | null = null) {
    if (o.disabled?.() || obj.disabled || event.button !== 0) return
    event.stopPropagation()
    event.preventDefault()
    o.select(obj.id)
    start = { px: event.clientX, py: event.clientY, rect: { x: obj.x, y: obj.y, w: obj.w, h: obj.h }, id: obj.id, handle }
    interaction.value = handle ? 'resize' : 'move'
    ;(event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId)
  }

  function onPointerMove(event: PointerEvent) {
    if (!start) return
    const k = o.scale?.() ?? 1
    const dx = (event.clientX - start.px) / k
    const dy = (event.clientY - start.py) / k
    const opts = o.options()
    if (start.handle) {
      live.value = { id: start.id, rect: snapResize(start.rect, start.handle, { x: dx, y: dy }, opts) }
      guides.value = { v: [], h: [] }
      return
    }
    const r = snapMove({ ...start.rect, x: start.rect.x + dx, y: start.rect.y + dy }, others(start.id), opts)
    live.value = { id: start.id, rect: { ...start.rect, x: r.x, y: r.y } }
    guides.value = r.guides
  }

  function finish(kind: 'move' | 'resize' | 'nudge', id: string, rect: VSnapRect) {
    const list = o.objects().map((x) => (x.id === id ? { ...x, ...rect } : x))
    const changed = list.find((x) => x.id === id)!
    o.commit(list, changed, kind)
  }

  function onPointerUp(event: PointerEvent) {
    if (!start) return
    ;(event.currentTarget as HTMLElement).releasePointerCapture?.(event.pointerId)
    const s = start
    start = null
    const kind = s.handle ? 'resize' : 'move'
    interaction.value = null
    guides.value = { v: [], h: [] }
    const rect = live.value?.rect
    live.value = null
    if (rect && (rect.x !== s.rect.x || rect.y !== s.rect.y || rect.w !== s.rect.w || rect.h !== s.rect.h)) finish(kind, s.id, rect)
  }

  /** Setas: 1px; com Shift, um passo da grade. Devolve true quando tratou a tecla. */
  function onObjectKeydown(event: KeyboardEvent, obj: VSnapObject): boolean {
    if (o.disabled?.() || obj.disabled) return false
    const dirs: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }
    const d = dirs[event.key]
    if (!d) return false
    event.preventDefault()
    event.stopPropagation()
    const step = event.shiftKey ? o.options().gridSize : 1
    finish('nudge', obj.id, { x: Math.round(obj.x + d[0] * step), y: Math.round(obj.y + d[1] * step), w: obj.w, h: obj.h })
    return true
  }

  const liveId = computed(() => live.value?.id ?? null)

  return { live, liveId, guides, interaction, rectOf, onPointerDown, onPointerMove, onPointerUp, onObjectKeydown }
}
