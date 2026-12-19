<script setup lang="ts">
import { computed } from 'vue'
import { VIcon } from '../../primitives/VIcon'
import { VKbd } from '../../primitives/VKbd'
import { VSpinner } from '../../feedback/VSpinner'
import { VButton } from '../VButton'
import { V_MOTION_DEFAULT } from '../../../motion/types'
import { useVSearchField } from './useVSearchField'
import type { VSearchFieldProps } from './VSearchField.types'
import './VSearchField.scss'

const props = withDefaults(defineProps<VSearchFieldProps>(), {
  modelValue: '',
  size: 'md',
  disabled: false,
  loading: false,
  shortcut: false,
  clearable: true,
  suggestions: () => [],
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  clear: []
  search: [value: string]
  select: [suggestion: import('./VSearchField.types').VSearchFieldSuggestion]
  focus: [payload: FocusEvent]
  blur: [payload: FocusEvent]
  shortcut: []
}>()

const {
  config,
  inputRef,
  controlRef,
  panelRef,
  rootAttrs,
  controlAttrs,
  inputAttrs,
  listboxId,
  filteredSuggestions,
  showPanel,
  showClear,
  clearAriaLabel,
  selectedIndex,
  placement,
  overlayStyle,
  onInput,
  onFocus,
  onBlur,
  clear,
  onInputKeydown,
  selectSuggestion,
  onShortcutClick,
} = useVSearchField(props, emit)

// extraInputAttrs é aplicado por último; class é concatenada, não substituída.
const mergedInputAttrs = computed<Record<string, unknown>>(() => {
  const extra = props.extraInputAttrs ?? {}
  return { ...inputAttrs.value, ...extra, class: [inputAttrs.value.class, extra.class] }
})

// Expõe o <input> nativo para o pai (ex.: foco automático ao abrir).
defineExpose({ inputEl: inputRef })
</script>

<template>
  <div v-bind="rootAttrs">
    <label
      v-if="props.label"
      class="v-searchfield__label"
      :for="inputAttrs.id"
      data-test-id="v-searchfield-label"
    >
      {{ props.label }}
    </label>

    <div class="v-searchfield__control-shell">
      <div ref="controlRef" v-bind="controlAttrs">
        <span
          v-if="!config.loading"
          class="v-searchfield__icon"
          data-test-id="v-searchfield-icon"
          aria-hidden="true"
        >
          <slot name="icon">
            <VIcon :icon="config.leadingIcon" size="sm" />
          </slot>
        </span>

        <span
          v-else
          class="v-searchfield__loading"
          data-test-id="v-searchfield-loading"
          aria-hidden="true"
        >
          <VSpinner variant="inline" size="sm" label="" aria-label="Searching" />
        </span>

        <input
          ref="inputRef"
          v-bind="mergedInputAttrs"
          @input="onInput"
          @focus="onFocus"
          @blur="onBlur"
          @keydown="onInputKeydown"
        />

        <div class="v-searchfield__trailing" data-test-id="v-searchfield-trailing">
          <!-- Irmão do input (nunca filho de outro botão): VButton é o único botão de limpar. -->
          <VButton
            v-if="showClear"
            class="v-searchfield__clear"
            variant="ghost"
            size="sm"
            :aria-label="clearAriaLabel"
            :data-test-id="props.clearTestId ?? 'v-searchfield-clear'"
            :motion="V_MOTION_DEFAULT"
            @click="clear"
          >
            <VIcon :icon="config.clearIcon" size="sm" />
          </VButton>

          <VKbd
            v-if="config.showShortcut"
            class="v-searchfield__shortcut"
            :data-test-id="props.shortcutTestId ?? 'v-searchfield-shortcut'"
            aria-hidden="true"
            :keys="config.shortcutKeys"
            size="sm"
            @click="onShortcutClick"
          />
        </div>
      </div>

      <Teleport to="body">
        <Transition name="v-overlay">
          <div
            v-if="showPanel"
            :id="listboxId"
            ref="panelRef"
            class="v-searchfield__panel"
            :class="`v-searchfield__panel--${config.size}`"
            :style="overlayStyle"
            :data-placement="placement"
            data-test-id="v-searchfield-panel"
            role="listbox"
            @mousedown.prevent
          >
            <div
              v-for="(suggestion, index) in filteredSuggestions"
              :id="`${inputAttrs.id}-option-${index}`"
              :key="`${suggestion.value}-${index}`"
              class="v-searchfield__option"
              role="option"
              tabindex="-1"
              :aria-selected="selectedIndex === index"
              :data-active="selectedIndex === index ? 'true' : undefined"
              :data-test-id="`v-searchfield-option-${index}`"
              @click="selectSuggestion(suggestion, index)"
              @mouseenter="selectedIndex = index"
            >
              <span v-if="suggestion.icon" class="v-searchfield__option-icon" aria-hidden="true">
                <VIcon
                  v-if="typeof suggestion.icon !== 'string'"
                  :icon="suggestion.icon"
                  size="sm"
                />
              </span>
              <span class="v-searchfield__option-label">{{ suggestion.label }}</span>
              <span v-if="suggestion.category" class="v-searchfield__option-category">
                {{ suggestion.category }}
              </span>
            </div>
          </div>
        </Transition>
      </Teleport>
    </div>
  </div>
</template>
