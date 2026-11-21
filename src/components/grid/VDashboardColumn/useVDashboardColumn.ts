import { computed, ref, useId } from 'vue'
import { clampColumnWidth, DASHBOARD_COLUMN_RESIZE_STEP, mountVDashboardColumn } from './mountVDashboardColumn'
import type { VDashboardColumnEmits, VDashboardColumnProps } from './VDashboardColumn.types'

type Emit = <K extends keyof VDashboardColumnEmits>(event: K, ...args: VDashboardColumnEmits[K]) => void

export function useVDashboardColumn(props: VDashboardColumnProps, emit: Emit) {
  const config = computed(() => mountVDashboardColumn(props))
  const uid = useId()
  const titleId = `v-dashboard-column-title-${uid}`
  const bodyId = `v-dashboard-column-body-${uid}`

  // largura viva durante o arrasto (não controlada) e a última confirmada pelo pai
  const liveWidth = ref<number | null>(null)
  const resizing = ref(false)
  const dragOver = ref(false)
  const announcement = ref('')

  const width = computed(() => liveWidth.value ?? config.value.width)
  const showDropZone = computed(() => !config.value.collapsed && !props.disabled && (Boolean(props.dropTarget) || dragOver.value))

  const rootAttrs = computed(() => {
    const c = config.value
    return {
      class: [
        'v-dashboard-column',
        `v-dashboard-column--${c.variant}`,
        `v-dashboard-column--${c.size}`,
        {
          'v-dashboard-column--collapsed': c.collapsed,
          'v-dashboard-column--selected': props.selected,
          'v-dashboard-column--disabled': props.disabled,
          'v-dashboard-column--resizing': resizing.value,
          'v-dashboard-column--drop-active': showDropZone.value,
        },
      ],
      role: 'region',
      'aria-label': props.ariaLabel ?? (props.title ? undefined : 'Coluna do dashboard'),
      'aria-labelledby': !props.ariaLabel && props.title ? titleId : undefined,
      'aria-disabled': props.disabled ? (true as const) : undefined,
      'data-test-id': 'v-dashboard-column',
      'data-variant': c.variant,
      'data-size': c.size,
      'data-state': resizing.value ? 'resizing' : c.state,
      style: {
        '--v-dashboard-column-width': c.variant === 'fluid' ? 'auto' : `${width.value}px`,
        '--v-dashboard-column-sticky-top': `${props.stickyTop ?? 0}px`,
      },
    }
  })

  function setWidth(next: number, announce = false) {
    const c = config.value
    const w = clampColumnWidth(next, c.minWidth, c.maxWidth)
    liveWidth.value = w
    emit('update:width', w)
    if (announce) announcement.value = `Largura da coluna: ${w} pixels`
  }

  function toggleCollapsed() {
    if (props.disabled) return
    const next = !props.collapsed
    emit('update:collapsed', next)
    announcement.value = next ? 'Coluna recolhida' : 'Coluna expandida'
  }

  let startX = 0
  let startWidth = 0
  function onResizeStart(event: PointerEvent) {
    if (props.disabled) return
    resizing.value = true
    startX = event.clientX
    startWidth = width.value
    ;(event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId)
    event.preventDefault()
  }
  function onResizeMove(event: PointerEvent) {
    if (!resizing.value) return
    setWidth(startWidth + (event.clientX - startX))
  }
  function onResizeEnd(event: PointerEvent) {
    if (!resizing.value) return
    resizing.value = false
    ;(event.currentTarget as HTMLElement).releasePointerCapture?.(event.pointerId)
    announcement.value = `Largura da coluna: ${width.value} pixels`
    liveWidth.value = null
  }
  function onResizeKeydown(event: KeyboardEvent) {
    if (props.disabled) return
    const step = event.shiftKey ? DASHBOARD_COLUMN_RESIZE_STEP * 3 : DASHBOARD_COLUMN_RESIZE_STEP
    const c = config.value
    let next: number | null = null
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next = width.value + step
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next = width.value - step
    else if (event.key === 'Home') next = c.minWidth
    else if (event.key === 'End') next = c.maxWidth
    if (next === null) return
    event.preventDefault()
    setWidth(next, true)
    liveWidth.value = null
  }

  // HTML5 drag and drop: dragenter/leave contam profundidade para não piscar nos filhos
  let depth = 0
  function onDragEnter(event: DragEvent) {
    if (!props.droppable || props.disabled || config.value.collapsed) return
    event.preventDefault()
    depth++
    if (!dragOver.value) announcement.value = 'Zona de largada ativa'
    dragOver.value = true
  }
  function onDragOver(event: DragEvent) {
    if (!props.droppable || props.disabled || config.value.collapsed) return
    event.preventDefault()
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'move'
  }
  function onDragLeave() {
    if (!props.droppable) return
    depth = Math.max(0, depth - 1)
    if (depth === 0) dragOver.value = false
  }
  function onDrop(event: DragEvent) {
    if (!props.droppable || props.disabled || config.value.collapsed) return
    event.preventDefault()
    depth = 0
    dragOver.value = false
    announcement.value = props.title ? `Widget solto em ${props.title}` : 'Widget solto na coluna'
    emit('drop', event)
  }

  return {
    config,
    rootAttrs,
    titleId,
    bodyId,
    width,
    resizing,
    showDropZone,
    announcement,
    toggleCollapsed,
    onResizeStart,
    onResizeMove,
    onResizeEnd,
    onResizeKeydown,
    onDragEnter,
    onDragOver,
    onDragLeave,
    onDrop,
  }
}
