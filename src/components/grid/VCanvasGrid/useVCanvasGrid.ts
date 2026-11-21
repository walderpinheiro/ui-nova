import { computed, onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue'
import { boundsOf } from '../shared/snapUtils'
import { useSnapObjects } from '../shared/useSnapObjects'
import { CANVAS_PAN_STEP, clampZoom, mountVCanvasGrid, nextZoomStep, zoomAround } from './mountVCanvasGrid'
import type { VCanvasGridEmits, VCanvasGridObject, VCanvasGridPan, VCanvasGridProps } from './VCanvasGrid.types'

type Emit = <K extends keyof VCanvasGridEmits>(event: K, ...args: VCanvasGridEmits[K]) => void

export const MINIMAP_SIZE = { w: 160, h: 100 }

export function useVCanvasGrid(props: VCanvasGridProps, emit: Emit, rootEl: Ref<HTMLElement | null>, viewportEl: Ref<HTMLElement | null>) {
  const config = computed(() => mountVCanvasGrid(props))
  const objects = computed(() => props.objects ?? [])
  const zoom = ref(clampZoom(props.zoom ?? 1, config.value.minZoom, config.value.maxZoom))
  const pan = ref<VCanvasGridPan>({ ...(props.pan ?? { x: 0, y: 0 }) })
  watch(() => props.zoom, (z) => z !== undefined && (zoom.value = clampZoom(z, config.value.minZoom, config.value.maxZoom)))
  watch(() => props.pan, (p) => p && (pan.value = { ...p }), { deep: true })

  const viewport = ref({ w: 800, h: config.value.height })
  const panMode = ref(false)
  const spaceHeld = ref(false)
  const panning = ref(false)
  const animating = ref(false)
  const fullscreen = ref(false)
  const announcement = ref('')

  const select = (id: string | null) => {
    if (id !== (props.selected ?? null)) emit('update:selected', id)
  }

  const snap = useSnapObjects({
    objects: () => objects.value,
    options: () => ({ gridSize: config.value.gridSize, snapToGrid: config.value.snap, snapToObjects: config.value.snap, threshold: 6 / zoom.value }),
    scale: () => zoom.value,
    disabled: () => Boolean(props.disabled) || panMode.value || spaceHeld.value,
    select,
    commit: (list, changed, kind) => {
      emit('update:objects', list)
      emit('change', { object: changed, kind })
      announcement.value = `${changed.label ?? changed.id}: x ${changed.x}, y ${changed.y}, ${changed.w} por ${changed.h}`
    },
  })

  function setZoom(next: number, cx = viewport.value.w / 2, cy = viewport.value.h / 2, animate = false) {
    const z = clampZoom(next, config.value.minZoom, config.value.maxZoom)
    if (z === zoom.value) return
    pan.value = zoomAround(pan.value, zoom.value, z, cx, cy)
    zoom.value = z
    animating.value = animate
    emit('update:zoom', z)
    emit('update:pan', { ...pan.value })
    announcement.value = `Zoom ${Math.round(z * 100)}%`
  }
  const zoomIn = () => setZoom(nextZoomStep(zoom.value, 1, config.value.minZoom, config.value.maxZoom), undefined, undefined, true)
  const zoomOut = () => setZoom(nextZoomStep(zoom.value, -1, config.value.minZoom, config.value.maxZoom), undefined, undefined, true)
  const resetZoom = () => setZoom(1, undefined, undefined, true)

  function setPan(next: VCanvasGridPan, animate = false) {
    pan.value = { x: Math.round(next.x), y: Math.round(next.y) }
    animating.value = animate
    emit('update:pan', { ...pan.value })
  }

  // ---- pan com arrasto (modo mão, Espaço segurado ou botão do meio)
  let panStart: { x: number; y: number; px: number; py: number } | null = null
  function onViewportPointerDown(event: PointerEvent) {
    if (props.disabled) return
    const onBackground = event.target === event.currentTarget || (event.target as HTMLElement).classList?.contains('v-canvas-grid__world')
    if (panMode.value || spaceHeld.value || event.button === 1) {
      event.preventDefault()
      panning.value = true
      panStart = { x: event.clientX, y: event.clientY, px: pan.value.x, py: pan.value.y }
      ;(event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId)
      return
    }
    if (onBackground) select(null)
  }
  function onViewportPointerMove(event: PointerEvent) {
    if (!panStart) return
    setPan({ x: panStart.px + event.clientX - panStart.x, y: panStart.py + event.clientY - panStart.y })
  }
  function onViewportPointerUp(event: PointerEvent) {
    if (!panStart) return
    panStart = null
    panning.value = false
    ;(event.currentTarget as HTMLElement).releasePointerCapture?.(event.pointerId)
  }

  // ---- roda: Ctrl/⌘ + roda (ou pinça do trackpad) dá zoom no cursor; sem modificador a página rola
  function onWheel(event: WheelEvent) {
    if (props.disabled || !(event.ctrlKey || event.metaKey)) return
    event.preventDefault()
    const rect = viewportEl.value?.getBoundingClientRect()
    const cx = rect ? event.clientX - rect.left : viewport.value.w / 2
    const cy = rect ? event.clientY - rect.top : viewport.value.h / 2
    setZoom(zoom.value * Math.exp(-event.deltaY * 0.01), cx, cy)
  }

  // ---- teclado
  function onRootKeydown(event: KeyboardEvent) {
    if (props.disabled) return
    const mod = event.ctrlKey || event.metaKey
    if (mod && (event.key === '=' || event.key === '+')) {
      event.preventDefault()
      zoomIn()
    } else if (mod && event.key === '-') {
      event.preventDefault()
      zoomOut()
    } else if (mod && event.key === '0') {
      event.preventDefault()
      resetZoom()
    }
  }
  function onViewportKeydown(event: KeyboardEvent) {
    if (props.disabled || event.target !== event.currentTarget) return
    const step = event.shiftKey ? CANVAS_PAN_STEP * 4 : CANVAS_PAN_STEP
    const dirs: Record<string, [number, number]> = { ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }
    const d = dirs[event.key]
    if (d) {
      event.preventDefault()
      setPan({ x: pan.value.x + d[0] * step, y: pan.value.y + d[1] * step }, true)
      return
    }
    if (event.key === ' ' && !event.repeat) {
      event.preventDefault()
      spaceHeld.value = true
    } else if (event.key === 'Escape') {
      select(null)
    }
  }
  function onViewportKeyup(event: KeyboardEvent) {
    if (event.key === ' ') spaceHeld.value = false
  }

  function onObjectKeydown(event: KeyboardEvent, obj: VCanvasGridObject) {
    if (snap.onObjectKeydown(event, obj)) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (!obj.disabled && !props.disabled) select(props.selected === obj.id ? null : obj.id)
    } else if (event.key === 'Escape') {
      event.preventDefault()
      select(null)
      viewportEl.value?.focus()
    } else if ((event.key === 'Delete' || event.key === 'Backspace') && props.selected === obj.id && !obj.disabled) {
      event.preventDefault()
      removeSelected()
    }
  }

  // ---- ações do objeto selecionado
  const selectedObject = computed(() => objects.value.find((o) => o.id === props.selected) ?? null)
  function duplicateSelected() {
    const s = selectedObject.value
    if (!s || props.disabled) return
    let i = 2
    while (objects.value.some((o) => o.id === `${s.id}-${i}`)) i++
    const copy = { ...s, id: `${s.id}-${i}`, label: s.label ? `${s.label} (cópia)` : undefined, x: s.x + config.value.gridSize, y: s.y + config.value.gridSize }
    emit('update:objects', [...objects.value, copy])
    emit('change', { object: copy, kind: 'duplicate' })
    emit('update:selected', copy.id)
    announcement.value = `${s.label ?? s.id} duplicado`
  }
  function removeSelected() {
    const s = selectedObject.value
    if (!s || props.disabled) return
    emit('update:objects', objects.value.filter((o) => o.id !== s.id))
    emit('change', { object: s, kind: 'delete' })
    emit('update:selected', null)
    announcement.value = `${s.label ?? s.id} excluído`
    viewportEl.value?.focus()
  }
  function commentSelected() {
    const s = selectedObject.value
    if (s) emit('comment', { id: s.id })
  }

  const toolbarPos = computed(() => {
    const s = selectedObject.value
    if (!s) return null
    const r = snap.rectOf(s)
    const left = pan.value.x + r.x * zoom.value
    const top = pan.value.y + r.y * zoom.value - 44
    return { left: Math.max(8, Math.min(left, viewport.value.w - 140)), top: Math.max(8, top) }
  })

  // ---- minimapa
  const minimap = computed(() => {
    const view = { x: -pan.value.x / zoom.value, y: -pan.value.y / zoom.value, w: viewport.value.w / zoom.value, h: viewport.value.h / zoom.value }
    const all = boundsOf([...objects.value.map((o) => snap.rectOf(o)), view])
    const pad = 40
    const box = { x: all.x - pad, y: all.y - pad, w: all.w + pad * 2, h: all.h + pad * 2 }
    const k = Math.min(MINIMAP_SIZE.w / box.w, MINIMAP_SIZE.h / box.h)
    const map = (r: { x: number; y: number; w: number; h: number }) => ({ x: (r.x - box.x) * k, y: (r.y - box.y) * k, w: Math.max(2, r.w * k), h: Math.max(2, r.h * k) })
    return { box, k, view: map(view), items: objects.value.map((o) => ({ id: o.id, ...map(snap.rectOf(o)) })) }
  })
  function onMinimapPointerDown(event: PointerEvent) {
    if (props.disabled) return
    const el = event.currentTarget as HTMLElement
    const rect = el.getBoundingClientRect()
    const m = minimap.value
    const wx = m.box.x + (event.clientX - rect.left) / m.k
    const wy = m.box.y + (event.clientY - rect.top) / m.k
    setPan({ x: viewport.value.w / 2 - wx * zoom.value, y: viewport.value.h / 2 - wy * zoom.value }, true)
  }

  // ---- tela cheia
  function toggleFullscreen() {
    if (typeof document === 'undefined') return
    if (document.fullscreenElement) void document.exitFullscreen?.()
    else void rootEl.value?.requestFullscreen?.()
  }
  const onFullscreenChange = () => {
    fullscreen.value = typeof document !== 'undefined' && document.fullscreenElement === rootEl.value
  }

  let ro: ResizeObserver | null = null
  onMounted(() => {
    const el = viewportEl.value
    if (el) {
      viewport.value = { w: el.clientWidth || viewport.value.w, h: el.clientHeight || viewport.value.h }
      if (typeof ResizeObserver !== 'undefined') {
        ro = new ResizeObserver(() => (viewport.value = { w: el.clientWidth, h: el.clientHeight }))
        ro.observe(el)
      }
    }
    document.addEventListener('fullscreenchange', onFullscreenChange)
  })
  onBeforeUnmount(() => {
    ro?.disconnect()
    if (typeof document !== 'undefined') document.removeEventListener('fullscreenchange', onFullscreenChange)
  })

  const rootAttrs = computed(() => {
    const c = config.value
    return {
      class: [
        'v-canvas-grid',
        `v-canvas-grid--${c.variant}`,
        {
          'v-canvas-grid--disabled': props.disabled,
          'v-canvas-grid--fullscreen': fullscreen.value,
        },
      ],
      'data-test-id': 'v-canvasgrid',
      'data-variant': c.variant,
      'data-size': String(c.gridSize),
      'aria-disabled': props.disabled ? (true as const) : undefined,
      style: { '--v-canvas-grid-height': `${c.height}px` },
    }
  })

  const viewportAttrs = computed(() => {
    const g = config.value.visualGrid * zoom.value
    return {
      class: [
        'v-canvas-grid__viewport',
        { 'is-pan-mode': panMode.value || spaceHeld.value, 'is-panning': panning.value },
      ],
      role: 'application',
      'aria-roledescription': 'canvas',
      'aria-label': props.ariaLabel ?? 'Canvas',
      tabindex: props.disabled ? -1 : 0,
      style: {
        '--_g': `${g}px`,
        '--_g4': `${g * 4}px`,
        '--_px': `${pan.value.x}px`,
        '--_py': `${pan.value.y}px`,
      },
    }
  })

  const worldStyle = computed(() => ({ transform: `translate(${pan.value.x}px, ${pan.value.y}px) scale(${zoom.value})` }))

  function objectAttrs(obj: VCanvasGridObject) {
    const r = snap.rectOf(obj)
    const isSel = props.selected === obj.id
    return {
      class: ['v-canvas-grid__object', { 'is-selected': isSel, 'is-disabled': obj.disabled, 'is-dragging': snap.liveId.value === obj.id }],
      role: 'button',
      tabindex: props.disabled || obj.disabled ? -1 : 0,
      'aria-roledescription': 'objeto do canvas',
      'aria-pressed': isSel,
      'aria-disabled': obj.disabled || props.disabled ? (true as const) : undefined,
      'aria-label': `${obj.label ?? obj.id}, x ${r.x}, y ${r.y}`,
      'data-test-id': `v-canvasgrid-object-${obj.id}`,
      'data-object-id': obj.id,
      style: { transform: `translate(${r.x}px, ${r.y}px)`, width: `${r.w}px`, height: `${r.h}px` },
    }
  }

  return {
    config,
    objects,
    zoom,
    pan,
    panMode,
    spaceHeld,
    fullscreen,
    animating,
    announcement,
    snap,
    selectedObject,
    toolbarPos,
    minimap,
    rootAttrs,
    viewportAttrs,
    worldStyle,
    objectAttrs,
    zoomIn,
    zoomOut,
    resetZoom,
    setZoom,
    setPan,
    toggleFullscreen,
    duplicateSelected,
    removeSelected,
    commentSelected,
    onViewportPointerDown,
    onViewportPointerMove,
    onViewportPointerUp,
    onWheel,
    onRootKeydown,
    onViewportKeydown,
    onViewportKeyup,
    onObjectKeydown,
    onMinimapPointerDown,
  }
}
