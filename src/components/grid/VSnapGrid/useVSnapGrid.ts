import { computed, ref } from 'vue'
import { boundsOf } from '../shared/snapUtils'
import { useSnapObjects } from '../shared/useSnapObjects'
import { mountVSnapGrid, rulerTicks, SNAP_GRID_RULER } from './mountVSnapGrid'
import type { VSnapGridEmits, VSnapGridObject, VSnapGridProps } from './VSnapGrid.types'

type Emit = <K extends keyof VSnapGridEmits>(event: K, ...args: VSnapGridEmits[K]) => void

export function useVSnapGrid(props: VSnapGridProps, emit: Emit) {
  const config = computed(() => mountVSnapGrid(props))
  const objects = computed(() => props.objects ?? [])
  const announcement = ref('')
  const scroll = ref({ x: 0, y: 0 })
  function onScroll(event: Event) {
    const el = event.currentTarget as HTMLElement
    scroll.value = { x: el.scrollLeft, y: el.scrollTop }
  }

  const select = (id: string | null) => {
    if (id !== (props.selected ?? null)) emit('update:selected', id)
  }

  const snap = useSnapObjects({
    objects: () => objects.value,
    options: () => ({
      gridSize: config.value.gridSize,
      snapToGrid: config.value.snap,
      snapToObjects: config.value.snapToObjects,
      threshold: config.value.threshold,
    }),
    disabled: () => Boolean(props.disabled),
    select,
    commit: (list, changed, kind) => {
      emit('update:objects', list)
      if (kind === 'resize') emit('resize', { id: changed.id, w: changed.w, h: changed.h })
      else emit('move', { id: changed.id, x: changed.x, y: changed.y })
      announcement.value = `${changed.label ?? changed.id}: x ${changed.x}, y ${changed.y}, ${changed.w} por ${changed.h}`
    },
  })

  /** Tamanho do mundo: cobre todos os objetos com folga, para rolar dentro do canvas sem estourar a página. */
  const world = computed(() => {
    const b = boundsOf(objects.value.map((o) => snap.rectOf(o)))
    return { w: Math.max(b.x + b.w + config.value.gridSize * 2, 0), h: Math.max(b.y + b.h + config.value.gridSize * 2, config.value.height - (config.value.rulers ? SNAP_GRID_RULER : 0)) }
  })

  const ticksX = computed(() => rulerTicks(Math.max(world.value.w, 1200), config.value.gridSize))
  const ticksY = computed(() => rulerTicks(world.value.h, config.value.gridSize))

  const activeRect = computed(() => {
    const id = snap.liveId.value
    const obj = id ? objects.value.find((o) => o.id === id) : null
    return obj ? snap.rectOf(obj) : null
  })

  const rootAttrs = computed(() => {
    const c = config.value
    return {
      class: [
        'v-snap-grid',
        `v-snap-grid--${c.variant}`,
        { 'v-snap-grid--rulers': c.rulers, 'v-snap-grid--disabled': props.disabled, 'v-snap-grid--no-grid': props.hideGrid },
      ],
      'data-test-id': 'v-snap-grid',
      'data-size': String(c.gridSize),
      'data-style': c.variant,
      'aria-disabled': props.disabled ? (true as const) : undefined,
      style: {
        '--v-snap-grid-size': `${c.gridSize}px`,
        '--v-snap-grid-height': `${c.height}px`,
        '--v-snap-grid-ruler': `${SNAP_GRID_RULER}px`,
      },
    }
  })

  function objectAttrs(obj: VSnapGridObject) {
    const r = snap.rectOf(obj)
    const isSel = props.selected === obj.id
    return {
      class: [
        'v-snap-grid__object',
        { 'is-selected': isSel, 'is-disabled': obj.disabled, 'is-dragging': snap.liveId.value === obj.id },
      ],
      role: 'button',
      tabindex: props.disabled || obj.disabled ? -1 : 0,
      'aria-roledescription': 'objeto arrastável',
      'aria-pressed': isSel,
      'aria-disabled': obj.disabled || props.disabled ? (true as const) : undefined,
      'aria-label': `${obj.label ?? obj.id}, x ${r.x}, y ${r.y}`,
      'data-test-id': `v-snap-grid-object-${obj.id}`,
      'data-snapping': snap.liveId.value === obj.id && snap.interaction.value === 'move' ? 'true' : undefined,
      style: { transform: `translate(${r.x}px, ${r.y}px)`, width: `${r.w}px`, height: `${r.h}px` },
    }
  }

  function onObjectKeydown(event: KeyboardEvent, obj: VSnapGridObject) {
    if (snap.onObjectKeydown(event, obj)) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (!obj.disabled && !props.disabled) select(props.selected === obj.id ? null : obj.id)
    } else if (event.key === 'Escape') {
      select(null)
    }
  }

  function onCanvasPointerDown(event: PointerEvent) {
    if (event.target === event.currentTarget || (event.target as HTMLElement).classList?.contains('v-snap-grid__world')) select(null)
  }

  return { config, objects, scroll, onScroll, world, ticksX, ticksY, activeRect, announcement, rootAttrs, objectAttrs, onObjectKeydown, onCanvasPointerDown, snap, select }
}
