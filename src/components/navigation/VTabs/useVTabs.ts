import { computed, nextTick, onMounted, onUnmounted, ref, useId, watch } from 'vue'
import type { VTabItem, VTabsProps } from './VTabs.types'
import { mountVTabs } from './mountVTabs'

export function useVTabs(props: VTabsProps, emit?: (event: 'update:modelValue', value: string) => void) {
  const config = computed(() => mountVTabs(props))
  const uid = useId()
  const triggerId = (value: string) =>
    props.items?.find((item) => item.value === value)?.id ?? `${uid}-tab-${value}`
  const panelId = (value: string) => `${uid}-panel-${value}`
  const inner = ref<string>(props.modelValue ?? config.value.selected)

  watch(
    () => props.modelValue,
    (value) => {
      if (value !== undefined) inner.value = value
    },
  )

  const selected = computed(() => props.modelValue ?? inner.value)
  const listRef = ref<HTMLElement | null>(null)
  const hasOverflow = ref(false)
  const hiddenValues = ref<string[]>([])
  const indicatorStyle = ref<Record<string, string>>({ opacity: '0' })
  // Vira true após o 1º frame: antes disso o indicador não tem transição (sem fade/slide na montagem).
  const ready = ref(false)

  // Indicador só anima transform (translate + scale); largura/altura nunca transitam.
  // Caixa base 1×1 px (underline usa altura fixa via CSS); medidas chegam por variáveis.
  const updateIndicator = async () => {
    await nextTick()
    const list = listRef.value
    if (!list) return
    const active = list.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]')
    if (!active) {
      indicatorStyle.value = { opacity: '0' }
      return
    }
    indicatorStyle.value = {
      opacity: '1',
      '--v-tabs-indicator-x': `${active.offsetLeft}px`,
      '--v-tabs-indicator-y': `${active.offsetTop}px`,
      '--v-tabs-indicator-h': `${active.offsetHeight}px`,
      '--v-tabs-indicator-sx': `${active.offsetWidth}`,
      '--v-tabs-indicator-sy': `${active.offsetHeight}`,
    }
  }

  const checkOverflow = () => {
    const list = listRef.value
    if (!list) return
    hasOverflow.value = list.scrollWidth > list.clientWidth + 1
    if (!hasOverflow.value) {
      hiddenValues.value = []
      return
    }
    // Abas cuja caixa sai da área visível da lista (fora à direita ou rolada para fora).
    const box = list.getBoundingClientRect()
    hiddenValues.value = Array.from(list.querySelectorAll<HTMLElement>('[role="tab"]'))
      .filter((el) => {
        const rect = el.getBoundingClientRect()
        return rect.left < box.left - 1 || rect.right > box.right + 1
      })
      .map((el) => el.dataset.value ?? '')
      .filter(Boolean)
  }

  const overflowItems = computed<VTabItem[]>(() =>
    config.value.items.filter((item) => hiddenValues.value.includes(item.value)),
  )

  let resizeObserver: ResizeObserver | undefined

  onMounted(() => {
    void updateIndicator().then(() => {
      if (typeof requestAnimationFrame === 'undefined') ready.value = true
      else requestAnimationFrame(() => (ready.value = true))
    })
    checkOverflow()
    if (typeof ResizeObserver !== 'undefined' && listRef.value) {
      resizeObserver = new ResizeObserver(() => {
        void updateIndicator()
        checkOverflow()
      })
      resizeObserver.observe(listRef.value)
    }
    window.addEventListener('resize', checkOverflow)
  })

  onUnmounted(() => {
    resizeObserver?.disconnect()
    window.removeEventListener('resize', checkOverflow)
  })

  watch(selected, () => {
    void updateIndicator()
  })

  watch(
    () => [config.value.variant, config.value.size, config.value.items.length],
    () => {
      void updateIndicator()
      checkOverflow()
    },
  )

  const rootAttrs = computed(() => ({
    class: [
      'v-tabs',
      `v-tabs--${config.value.size}`,
      `v-tabs--${config.value.variant}`,
      { 'v-tabs--overflow': hasOverflow.value, 'v-tabs--ready': ready.value },
    ],
    'data-test-id': 'v-tabs',
    'data-variant': config.value.variant,
    'data-size': config.value.size,
  }))

  const vmConfig = computed(() => ({ ...config.value, selected: selected.value }))

  const select = (value: string, disabled = false) => {
    if (config.value.disabled || disabled) return
    inner.value = value
    emit?.('update:modelValue', value)
    void updateIndicator()
  }

  // Listener único na lista (ref local): só afeta a instância que contém o foco.
  const onKeydown = (event: KeyboardEvent) => {
    const list = listRef.value
    if (!list) return
    const tabs = Array.from(list.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)'))
    const current = tabs.indexOf(event.target as HTMLButtonElement)
    if (tabs.length === 0 || current === -1) return
    let next: number | null = null
    if (event.key === 'ArrowRight') next = (current + 1) % tabs.length
    else if (event.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = tabs.length - 1
    if (next === null) return
    event.preventDefault()
    const target = tabs[next]
    if (target.dataset.value) select(target.dataset.value)
    target.focus()
  }

  return {
    config: vmConfig,
    rootAttrs,
    listRef,
    indicatorStyle,
    ready,
    hasOverflow,
    overflowItems,
    triggerId,
    panelId,
    select,
    onKeydown,
    updateIndicator,
  }
}
