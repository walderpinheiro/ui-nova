import { nextTick, type Ref } from 'vue'

/** Rola o painel só o bastante para o elemento com `id` aparecer (`block: 'nearest'`). */
export function revealNearestById(panelRef: Ref<HTMLElement | null>, id: string | null | undefined) {
  void nextTick(() => {
    if (!id) return
    const option = document.getElementById(id)
    if (option && panelRef.value?.contains(option) && typeof option.scrollIntoView === 'function') {
      option.scrollIntoView({ block: 'nearest' })
    }
  })
}

/** Rola o painel só o bastante para o item com `aria-selected="true"`. */
export function revealNearestSelected(panelRef: Ref<HTMLElement | null>) {
  void nextTick(() => {
    const selected = panelRef.value?.querySelector<HTMLElement>('[aria-selected="true"]')
    if (selected && typeof selected.scrollIntoView === 'function') {
      selected.scrollIntoView({ block: 'nearest' })
    }
  })
}
