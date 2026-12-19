import { computed, nextTick, onBeforeUnmount, ref, useId, watch, type CSSProperties } from 'vue'
import { useAnchoredOverlay } from '../../_shared/useAnchoredOverlay'
import { mountVSelect } from './mountVSelect'
import type { VSelectOption, VSelectProps, VSelectState } from './VSelect.types'

export type VSelectEmit = {
  (event: 'update:modelValue', value: string): void
  (event: 'open-change', value: boolean): void
  (event: 'change', value: string): void
  (event: 'clear'): void
}

function enabledOptions(options: VSelectOption[]) {
  return options.filter((option) => !option.disabled)
}

export function useVSelect(props: VSelectProps, emit: VSelectEmit) {
  const config = computed(() => mountVSelect(props))
  const isOpen = ref(false)
  const focused = ref(false)
  const rootRef = ref<HTMLElement | null>(null)
  const triggerRef = ref<HTMLButtonElement | null>(null)
  const panelRef = ref<HTMLDivElement | null>(null)
  // Opção destacada (teclado ou hover). Foco real fica no trigger; o painel é só referenciado via aria-activedescendant.
  const activeValue = ref<string | null>(null)
  const isExpressive = computed(() => props.motion === 'expressive')
  const generatedId = useId()
  const triggerId = computed(() => props.id ?? `v-select-${generatedId}`)
  const listboxId = computed(() => `${triggerId.value}-listbox`)
  const errorId = computed(() => `${triggerId.value}-error`)
  const optionId = (index: number) => `${listboxId.value}-option-${index}`

  // Posicionamento (flip, scroll/resize, altura útil) fica no composable compartilhado.
  const { placement, style: overlayStyle } = useAnchoredOverlay(triggerRef, panelRef, isOpen, {
    matchTriggerWidth: true,
    side: 'bottom',
    align: 'start',
  })

  const bindRootRef = (el: unknown) => {
    rootRef.value = el as HTMLElement | null
  }

  const bindTriggerRef = (el: unknown) => {
    triggerRef.value = el as HTMLButtonElement | null
  }

  const bindPanelRef = (el: unknown) => {
    panelRef.value = el as HTMLDivElement | null
  }

  const dataState = computed<VSelectState>(() => {
    if (config.value.disabled) return 'disabled'
    if (config.value.hasError) return 'invalid'
    if (isOpen.value) return 'open'
    if (config.value.hasValue) return 'filled'
    return 'default'
  })

  const describedBy = computed(() => (config.value.hasError ? errorId.value : undefined))

  const showClear = computed(
    () =>
      config.value.clearable
      && !config.value.disabled
      && props.modelValue !== undefined
      && props.modelValue !== config.value.clearValue,
  )

  const activeDescendant = computed(() => {
    if (!isOpen.value || activeValue.value === null) return undefined
    const index = config.value.options.findIndex((option) => option.value === activeValue.value)
    return index < 0 ? undefined : optionId(index)
  })

  const focusTrigger = () => {
    const trigger = triggerRef.value
    if (trigger && document.contains(trigger)) trigger.focus()
  }

  const initialActiveValue = (): string | null => {
    const selected = config.value.selectedOption
    if (selected && !selected.disabled) return selected.value
    return enabledOptions(config.value.options)[0]?.value ?? null
  }

  const setActive = (value: string | null) => {
    activeValue.value = value
  }

  const moveActive = (target: 'first' | 'last' | 1 | -1) => {
    const values = enabledOptions(config.value.options).map((option) => option.value)
    if (values.length === 0) return
    let next: number
    if (target === 'first') next = 0
    else if (target === 'last') next = values.length - 1
    else {
      const current = activeValue.value === null ? -1 : values.indexOf(activeValue.value)
      next = current < 0 ? (target > 0 ? 0 : values.length - 1) : (current + target + values.length) % values.length
    }
    setActive(values[next])
    revealActive()
  }

  // Navegação por teclado: o destaque anda e a lista só rola quando ele chega na borda
  // (`block: 'nearest'`). O hover não chama isto, então passar o mouse não move a lista.
  const revealActive = () => {
    void nextTick(() => {
      const id = activeDescendant.value
      if (!id) return
      const option = document.getElementById(id)
      if (option && panelRef.value?.contains(option) && typeof option.scrollIntoView === 'function') {
        option.scrollIntoView({ block: 'nearest' })
      }
    })
  }

  const setOpen = (open: boolean) => {
    if (config.value.disabled) return
    isOpen.value = open
    setActive(open ? initialActiveValue() : null)
    emit('open-change', open)
  }

  const toggle = () => setOpen(!isOpen.value)

  const selectOption = (option: VSelectOption) => {
    if (config.value.disabled || option.disabled) return
    emit('update:modelValue', option.value)
    emit('change', option.value)
    setOpen(false)
    void nextTick(focusTrigger)
  }

  const activeOption = () => config.value.options.find((option) => option.value === activeValue.value)

  const onTriggerKeydown = (event: KeyboardEvent) => {
    if (config.value.disabled) return

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      if (!isOpen.value) {
        setOpen(true)
        if (event.key === 'ArrowUp') moveActive('last')
        else revealActive()
      } else {
        moveActive(event.key === 'ArrowDown' ? 1 : -1)
      }
    } else if (event.key === 'Home' && isOpen.value) {
      event.preventDefault()
      moveActive('first')
    } else if (event.key === 'End' && isOpen.value) {
      event.preventDefault()
      moveActive('last')
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (!isOpen.value) {
        setOpen(true)
        return
      }
      const option = activeOption()
      if (option) selectOption(option)
    } else if (event.key === 'Escape' && isOpen.value) {
      event.preventDefault()
      setOpen(false)
      focusTrigger()
    } else if (event.key === 'Tab') {
      setOpen(false)
    }
  }

  const onClickOutside = (event: MouseEvent) => {
    const target = event.target as Node
    if (rootRef.value?.contains(target) || panelRef.value?.contains(target)) return
    setOpen(false)
  }

  const onDocumentKeydown = (event: KeyboardEvent) => {
    if (!isOpen.value || event.key !== 'Escape') return
    event.preventDefault()
    setOpen(false)
    focusTrigger()
  }

  const bindDismissListeners = () => {
    document.addEventListener('mousedown', onClickOutside)
    document.addEventListener('keydown', onDocumentKeydown)
  }

  const unbindDismissListeners = () => {
    document.removeEventListener('mousedown', onClickOutside)
    document.removeEventListener('keydown', onDocumentKeydown)
  }

  watch(isOpen, (open) => {
    if (open) void nextTick(() => bindDismissListeners())
    else unbindDismissListeners()
  })

  onBeforeUnmount(() => {
    unbindDismissListeners()
  })

  const onTriggerFocus = () => {
    focused.value = true
  }

  const onTriggerBlur = () => {
    focused.value = false
  }

  const clearSelection = () => {
    if (config.value.disabled) return
    emit('update:modelValue', config.value.clearValue)
    emit('change', config.value.clearValue)
    emit('clear')
    setOpen(false)
    void nextTick(focusTrigger)
  }

  const rootAttrs = computed(() => ({
    class: [
      'v-select',
      `v-select--${config.value.size}`,
      {
        'v-select--disabled': config.value.disabled,
        'v-select--error': config.value.hasError,
        'v-select--open': isOpen.value,
        'v-select--has-value': config.value.hasValue,
        'v-select--focused': focused.value || isOpen.value,
        'v-select--has-leading-icon': Boolean(config.value.leadingIconData),
        'v-select--expressive': isExpressive.value,
      },
    ],
    'data-test-id': 'v-select',
    'data-size': config.value.size,
    'data-state': dataState.value,
  }))

  const triggerAttrs = computed(() => ({
    id: triggerId.value,
    class: 'v-select__trigger',
    type: 'button' as const,
    role: 'combobox' as const,
    'aria-haspopup': 'listbox' as const,
    'aria-expanded': isOpen.value,
    'aria-controls': listboxId.value,
    'aria-activedescendant': activeDescendant.value,
    'aria-invalid': config.value.hasError ? true : undefined,
    'aria-describedby': describedBy.value,
    'aria-disabled': config.value.disabled || undefined,
    disabled: config.value.disabled || undefined,
    'data-test-id': 'v-select-trigger',
  }))

  const panelAttrs = computed(() => ({
    id: listboxId.value,
    class: [
      'v-select__panel',
      `v-select__panel--${placement.value}`,
      { 'v-select__panel--open': isOpen.value },
    ],
    role: 'listbox' as const,
    'aria-labelledby': props.label ? triggerId.value : undefined,
    'data-test-id': 'v-select-panel',
    'data-placement': placement.value,
    style: overlayStyle.value as CSSProperties,
  }))

  const optionAttrs = (option: VSelectOption, index: number) => {
    const isActive = option.value === activeValue.value
    return {
      id: optionId(index),
      class: [
        'v-select__option',
        {
          'v-select__option--selected': option.value === props.modelValue,
          'v-select__option--disabled': option.disabled,
        },
      ],
      role: 'option' as const,
      type: 'button' as const,
      'aria-selected': option.value === props.modelValue,
      'aria-disabled': option.disabled || undefined,
      'data-active': isActive ? 'true' : undefined,
      // Opções nunca recebem foco: navegação é feita pelo trigger via aria-activedescendant.
      tabindex: -1,
      'data-test-id': `v-select-option-${option.value}`,
      onClick: () => selectOption(option),
      onMouseenter: () => {
        if (option.disabled) return
        setActive(option.value)
      },
    }
  }

  return {
    config,
    isOpen,
    activeValue,
    bindRootRef,
    bindTriggerRef,
    bindPanelRef,
    triggerId,
    errorId,
    rootAttrs,
    triggerAttrs,
    panelAttrs,
    optionAttrs,
    toggle,
    setOpen,
    selectOption,
    onTriggerKeydown,
    onTriggerFocus,
    onTriggerBlur,
    showClear,
    clearSelection,
    placement,
    isExpressive,
  }
}
