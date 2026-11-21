import { computed, ref, watch, type Ref } from 'vue'
import { mountVThumbnailGrid, nextThumbnailIndex } from './mountVThumbnailGrid'
import type { VThumbnailGridEmits, VThumbnailGridProps, VThumbnailItem } from './VThumbnailGrid.types'

type Emit = <K extends keyof VThumbnailGridEmits>(event: K, ...args: VThumbnailGridEmits[K]) => void

export function useVThumbnailGrid(props: VThumbnailGridProps, emit: Emit, rootEl: Ref<HTMLElement | null>) {
  const config = computed(() => mountVThumbnailGrid(props))
  const selected = computed(() => new Set(props.modelValue ?? []))
  const activeIndex = ref(0)
  const announcement = ref('')
  const loaded = ref<Record<string, boolean>>({})

  const isDisabled = (i: number) => {
    const it = config.value.items[i]
    return !it || Boolean(it.disabled || it.loading)
  }

  // mantém o item ativo do roving tabindex num índice válido e habilitado
  watch(
    () => config.value.items.map((i) => `${i.id}:${i.disabled ? 1 : 0}:${i.loading ? 1 : 0}`).join('|'),
    () => {
      const n = config.value.items.length
      if (activeIndex.value >= n || isDisabled(activeIndex.value)) {
        activeIndex.value = Math.max(0, nextThumbnailIndex(-1, 'Home', n, 1, isDisabled))
      }
    },
    { immediate: true },
  )

  const rootAttrs = computed(() => {
    const c = config.value
    return {
      class: ['v-thumbnail-grid', `v-thumbnail-grid--${c.variant}`, `v-thumbnail-grid--${c.size}`],
      'data-test-id': 'v-thumbnail-grid',
      'data-size': c.size,
      'data-variant': c.variant,
      'data-selectable': String(c.selection !== 'none'),
      style: { '--v-thumbnail-size': `${c.px}px` },
    }
  })

  const listAttrs = computed(() => ({
    class: 'v-thumbnail-grid__list',
    role: 'list',
    'aria-label': props.ariaLabel ?? 'Miniaturas',
  }))

  function columns(): number {
    const el = rootEl.value
    if (!el) return 1
    const tiles = Array.from(el.querySelectorAll<HTMLElement>('.v-thumbnail'))
    if (tiles.length < 2) return 1
    const top = tiles[0]!.offsetTop
    const n = tiles.findIndex((t) => t.offsetTop !== top)
    return n === -1 ? tiles.length : Math.max(1, n)
  }

  function focusIndex(i: number) {
    activeIndex.value = i
    const btn = rootEl.value?.querySelectorAll<HTMLElement>('.v-thumbnail__main')[i]
    btn?.focus()
  }

  function onKeydown(event: KeyboardEvent, index: number) {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    const next = nextThumbnailIndex(index, event.key, config.value.items.length, columns(), isDisabled)
    if (next >= 0) focusIndex(next)
  }

  function activate(item: VThumbnailItem, index: number) {
    if (item.disabled || item.loading) return
    activeIndex.value = index
    const mode = config.value.selection
    if (mode === 'none') {
      emit('open', item)
      return
    }
    const current = props.modelValue ?? []
    const isOn = selected.value.has(item.id)
    const next = mode === 'single' ? (isOn ? [] : [item.id]) : isOn ? current.filter((id) => id !== item.id) : [...current, item.id]
    emit('update:modelValue', next)
    announcement.value = `${item.label} ${isOn ? 'desmarcado' : 'selecionado'}. ${next.length} ${next.length === 1 ? 'item selecionado' : 'itens selecionados'}.`
  }

  function onImageLoad(id: string) {
    loaded.value = { ...loaded.value, [id]: true }
  }

  return { config, rootAttrs, listAttrs, selected, activeIndex, announcement, loaded, onKeydown, activate, onImageLoad }
}
