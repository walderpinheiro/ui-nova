<script setup lang="ts">
import './VSelect.scss'
import { computed, mergeProps, useAttrs } from 'vue'

import { VIcon } from '../../primitives/VIcon'
import { VButton } from '../VButton'
import { V_SELECT_UI_ICONS } from './mountVSelect'
import { useVSelect } from './useVSelect'
import type { VSelectProps } from './VSelect.types'
import { V_MOTION_DEFAULT } from '../../../motion/types'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<VSelectProps>(), {
  modelValue: '',
  size: 'md',
  disabled: false,
  placeholder: 'Select option',
  motion: V_MOTION_DEFAULT,
  teleport: true,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  'open-change': [value: boolean]
  change: [value: string]
  clear: []
}>()

const {
  config,
  isOpen,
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
  onTriggerKeydown,
  onTriggerFocus,
  onTriggerBlur,
  showClear,
  clearSelection,
} = useVSelect(props, emit)

// aria-label/aria-labelledby nomeiam o combobox (o trigger); os demais attrs vão para a raiz
const attrs = useAttrs()
const LABEL_ATTRS = ['aria-label', 'aria-labelledby', 'ariaLabel', 'ariaLabelledby']
const rootBind = computed(() =>
  mergeProps(rootAttrs.value, Object.fromEntries(Object.entries(attrs).filter(([k]) => !LABEL_ATTRS.includes(k)))),
)
const triggerBind = computed(() => ({
  ...triggerAttrs.value,
  'aria-label': (attrs['aria-label'] ?? attrs.ariaLabel) as string | undefined,
  'aria-labelledby': (attrs['aria-labelledby'] ?? attrs.ariaLabelledby) as string | undefined,
}))
</script>

<template>
  <div :ref="bindRootRef" v-bind="rootBind">
    <label
      v-if="props.label"
      class="v-select__label"
      :for="triggerId"
      data-test-id="v-select-label"
    >
      {{ props.label }}
    </label>

    <div class="v-select__control-shell">
      <div class="v-select__control">
        <button
          :ref="bindTriggerRef"
          v-bind="triggerBind"
          @click="toggle"
          @keydown="onTriggerKeydown"
          @focus="onTriggerFocus"
          @blur="onTriggerBlur"
        >
          <span
            v-if="config.leadingIconData"
            class="v-select__leading-icon"
            aria-hidden="true"
          >
            <slot name="leading-icon">
              <VIcon :icon="config.leadingIconData" size="sm" />
            </slot>
          </span>

          <span
            class="v-select__value"
            :class="{ 'v-select__value--placeholder': !config.hasValue }"
            data-test-id="v-select-value"
          >
            {{ config.displayLabel }}
          </span>

          <span class="v-select__chevron-wrap" data-test-id="v-select-chevron" aria-hidden="true">
            <VIcon
              :icon="V_SELECT_UI_ICONS.chevronDown"
              size="sm"
              class="v-select__chevron"
            />
          </span>
        </button>

        <!-- Irmão do trigger (nunca filho de <button>): VButton é o único botão de limpar. -->
        <VButton
          v-if="showClear"
          class="v-select__clear"
          variant="icon"
          size="sm"
          aria-label="Clear selection"
          data-test-id="v-select-clear"
          :motion="props.motion"
          @click="clearSelection"
        >
          <VIcon :icon="V_SELECT_UI_ICONS.clear" size="sm" />
        </VButton>
      </div>

      <Teleport to="body" :disabled="!props.teleport">
        <Transition name="v-overlay">
          <div
            v-if="isOpen"
            :ref="bindPanelRef"
            v-bind="panelAttrs"
            :class="`v-select__panel--${config.size}`"
          >
            <button
              v-for="(option, index) in config.options"
              :key="option.value"
              v-bind="optionAttrs(option, index)"
            >
              <span class="v-select__option-label">{{ option.label }}</span>
              <VIcon
                v-if="option.value === props.modelValue"
                :icon="V_SELECT_UI_ICONS.check"
                size="sm"
                class="v-select__check"
                :data-test-id="`v-select-check-${option.value}`"
                aria-hidden="true"
              />
            </button>
          </div>
        </Transition>
      </Teleport>
    </div>

    <p
      v-if="config.hasError"
      :id="errorId"
      class="v-select__error"
      data-test-id="v-select-error"
      role="alert"
      aria-live="assertive"
    >
      <VIcon :icon="config.errorIcon" size="sm" class="v-select__error-icon" />
      <span>{{ props.errorMessage }}</span>
    </p>
  </div>
</template>
