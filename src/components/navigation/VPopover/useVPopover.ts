import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import { useAnchoredOverlay, type OverlaySide } from '../../_shared/useAnchoredOverlay'
import type { VPopoverCloseReason, VPopoverEmits, VPopoverProps } from './VPopover.types'
import { mountVPopover } from './mountVPopover'

type VPopoverEmitFn = <K extends keyof VPopoverEmits>(event: K, ...args: VPopoverEmits[K]) => void

const focusableSelector = [
  'button:not([disabled])',
  '[href]:not([aria-disabled="true"])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ')

export function useVPopover(props: VPopoverProps, emit: VPopoverEmitFn) {
  const config = computed(() => mountVPopover(props))
  const instanceId = useId()
  const panelId = `v-popover-panel-${instanceId}`
  const titleId = `v-popover-title-${instanceId}`
  const triggerRef = ref<HTMLElement | null>(null)
  const panelRef = ref<HTMLElement | null>(null)
  const open = ref(Boolean(props.open ?? props.modelValue))
  let hoverTimer: ReturnType<typeof setTimeout> | null = null
  let previousFocus: HTMLElement | null = null

  // Posicionamento e flip vêm do composable compartilhado (resize/scroll/ResizeObserver incluídos).
  // Lado e gap são getters: mudanças em placement/showArrow (ex.: Controls) recalculam a posição.
  const anchored = useAnchoredOverlay(triggerRef, panelRef, open, {
    side: () => props.placement ?? 'bottom',
    align: 'center',
    gap: () => ((props.showArrow ?? true) ? 16 : 8),
  })
  // Lado efetivo após flip (ex.: 'top' sem espaço acima vira 'bottom').
  const resolvedSide = computed(() => anchored.placement.value.split('-')[0] as OverlaySide)

  watch(
    () => props.open,
    (value) => {
      if (value !== undefined) open.value = value
    },
  )

  watch(
    () => props.modelValue,
    (value) => {
      if (value !== undefined) open.value = value
    },
  )

  const labelledBy = computed(() => props.ariaLabelledby ?? (props.title ? titleId : undefined))
  const describedBy = computed(() => props.ariaDescribedby)

  const rootAttrs = computed(() => ({
    class: ['v-popover', `v-popover--${config.value.size}`, `v-popover--${resolvedSide.value}`],
    'data-test-id': 'v-popover',
    'data-size': config.value.size,
    'data-placement': resolvedSide.value,
    'data-trigger': config.value.trigger,
    'data-state': config.value.disabled ? 'disabled' : open.value ? 'open' : 'closed',
  }))

  const triggerAttrs = computed(() => ({
    class: ['v-popover__trigger', { 'v-popover__trigger--open': open.value }],
    'data-test-id': 'v-popover-trigger',
    'aria-haspopup': 'dialog' as const,
    'aria-expanded': open.value,
    'aria-controls': open.value ? panelId : undefined,
    'aria-disabled': config.value.disabled || undefined,
  }))

  const panelAttrs = computed(() => ({
    id: panelId,
    class: [
      'v-popover__container',
      `v-popover__container--${resolvedSide.value}`,
      `v-popover__container--${config.value.size}`,
    ],
    role: 'dialog' as const,
    'aria-modal': 'false' as const,
    'aria-label': props.ariaLabel,
    'aria-labelledby': labelledBy.value,
    'aria-describedby': describedBy.value,
    tabindex: -1,
    'data-test-id': 'v-popover-container',
    'data-placement': resolvedSide.value,
    style: anchored.style.value,
  }))

  const clearHoverTimer = () => {
    if (hoverTimer) {
      clearTimeout(hoverTimer)
      hoverTimer = null
    }
  }

  const setOpen = (value: boolean, reason?: VPopoverCloseReason) => {
    if (config.value.disabled) return
    open.value = value
    emit('update:open', value)
    emit('update:modelValue', value)
    emit('open-change', value)
    if (!value && reason) {
      emit('close', reason)
      if (reason !== 'close') emit('dismiss', reason)
    }
  }

  const openPanel = () => {
    if (config.value.disabled || open.value) return
    previousFocus = document.activeElement as HTMLElement | null
    setOpen(true)
  }

  const close = (reason: VPopoverCloseReason = 'close') => {
    if (!open.value) return
    setOpen(false, reason)
  }

  // O span do gatilho não tem role: leitores de tela só anunciam aria-expanded/haspopup
  // no controle focável de dentro do slot, então os atributos são espelhados nele.
  const syncTriggerAria = () => {
    const control = triggerRef.value?.querySelector<HTMLElement>(focusableSelector)
    if (!control) return
    control.setAttribute('aria-haspopup', 'dialog')
    control.setAttribute('aria-expanded', String(open.value))
    if (open.value) control.setAttribute('aria-controls', panelId)
    else control.removeAttribute('aria-controls')
  }

  const focusInitialElement = async () => {
    await nextTick()
    const panel = panelRef.value
    if (!panel) return
    const focusable = panel.querySelector<HTMLElement>(focusableSelector)
    ;(focusable ?? panel).focus()
  }

  const restoreFocus = () => {
    const target = previousFocus
    previousFocus = null
    if (!target || !document.contains(target)) return
    // Só devolve o foco se ele ainda está no painel (ou em lugar nenhum): se a pessoa
    // já focou outra coisa, fechar o popover não pode puxar o foco de volta.
    const active = document.activeElement
    const focusIsFree = !active || active === document.body || panelRef.value?.contains(active)
    if (focusIsFree) target.focus()
  }

  const onDocumentPointerDown = (event: PointerEvent) => {
    if (!open.value) return
    const target = event.target as Node
    if (triggerRef.value?.contains(target) || panelRef.value?.contains(target)) return
    close('outside')
  }

  const onDocumentKeydown = (event: KeyboardEvent) => {
    if (!open.value || event.key !== 'Escape') return
    event.preventDefault()
    close('escape')
  }

  const bindGlobalListeners = () => {
    document.addEventListener('pointerdown', onDocumentPointerDown)
    document.addEventListener('keydown', onDocumentKeydown)
  }

  const unbindGlobalListeners = () => {
    document.removeEventListener('pointerdown', onDocumentPointerDown)
    document.removeEventListener('keydown', onDocumentKeydown)
  }

  const onTriggerClick = () => {
    if (config.value.disabled || config.value.trigger !== 'click') return
    if (open.value) close('trigger')
    else openPanel()
  }

  const onTriggerMouseEnter = () => {
    if (config.value.disabled || config.value.trigger !== 'hover') return
    clearHoverTimer()
    openPanel()
  }

  const onTriggerMouseLeave = () => {
    if (config.value.trigger !== 'hover') return
    clearHoverTimer()
    hoverTimer = setTimeout(() => close('hover'), 120)
  }

  const onPanelMouseEnter = () => {
    if (config.value.trigger === 'hover') clearHoverTimer()
  }

  const onPanelMouseLeave = () => {
    if (config.value.trigger !== 'hover') return
    clearHoverTimer()
    hoverTimer = setTimeout(() => close('hover'), 120)
  }

  const onTriggerFocusIn = () => {
    if (config.value.disabled || config.value.trigger !== 'focus') return
    openPanel()
  }

  const onTriggerFocusOut = (event: FocusEvent) => {
    if (config.value.trigger !== 'focus') return
    const next = event.relatedTarget as Node | null
    if (panelRef.value?.contains(next) || triggerRef.value?.contains(next)) return
    close('focus')
  }

  const onCloseClick = () => close('close')

  const onPanelKeydown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      close('escape')
    }
  }

  watch(open, async (openValue) => {
    syncTriggerAria()
    if (openValue) {
      bindGlobalListeners()
      // Hover e focus abrem sem a pessoa pedir foco: mover o foco para o painel
      // tiraria o cursor do campo/botão que ela está usando.
      if (config.value.trigger === 'click') await focusInitialElement()
      return
    }
    unbindGlobalListeners()
    restoreFocus()
  })

  onMounted(syncTriggerAria)

  onBeforeUnmount(() => {
    clearHoverTimer()
    unbindGlobalListeners()
  })

  return {
    config,
    open,
    titleId,
    triggerRef,
    panelRef,
    rootAttrs,
    triggerAttrs,
    panelAttrs,
    onTriggerClick,
    onTriggerMouseEnter,
    onTriggerMouseLeave,
    onPanelMouseEnter,
    onPanelMouseLeave,
    onTriggerFocusIn,
    onTriggerFocusOut,
    onCloseClick,
    onPanelKeydown,
    resolvedSide,
    updatePosition: anchored.update,
  }
}
