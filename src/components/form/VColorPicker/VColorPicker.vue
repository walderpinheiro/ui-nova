<script setup lang="ts">
import './VColorPicker.scss'
import { computed } from 'vue'
import { VIcon } from '../../primitives/VIcon'
import { VButton } from '../VButton'
import { VSelect } from '../VSelect'
import { VSlider } from '../VSlider'
import { VTextInput } from '../VTextInput'
import { parseColor } from '../_shared/colorUtils'
import { useVColorPicker } from './useVColorPicker'
import type { VColorPickerProps } from './VColorPicker.types'

const props = withDefaults(defineProps<VColorPickerProps>(), {
  modelValue: '#6366F1',
  variant: 'popover',
  size: 'md',
  disabled: false,
  showAlpha: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  change: [value: string]
  'open-change': [value: boolean]
}>()

const {
  config,
  triggerRef,
  panelRef,
  open,
  rootAttrs,
  placement,
  overlayStyle,
  previewStyle,
  checkerStyle,
  saturationBg,
  satX,
  satY,
  hexInput,
  hexError,
  recent,
  liveMessage,
  hsl,
  toggle,
  setColor,
  updateFromSaturation,
  updateHue,
  updateAlpha,
  commitHex,
  clearRecent,
  onTriggerKeydown,
  rgbToHex,
  rgb,
} = useVColorPicker(props, emit)

const isSelectedColor = (color: string) => rgbToHex(parseColor(color)) === rgbToHex(rgb.value)

const ALPHA_OPTIONS = [0, 25, 50, 75, 100].map((step) => ({ value: `${step}%`, label: `${step}%` }))
// Hue usa o espectro do token; alpha degrada da cor atual até transparente (o xadrez fica no preview).
const HUE_TRACK = 'var(--v-color-picker-hue-spectrum)'
const alphaTrack = computed(() => `linear-gradient(to right, transparent, ${rgbToHex(rgb.value)})`)

function pointerPosition(event: PointerEvent | MouseEvent, element: HTMLElement) {
  const rect = element.getBoundingClientRect()
  const x = ((event.clientX - rect.left) / rect.width) * 100
  const y = ((event.clientY - rect.top) / rect.height) * 100
  return { x, y }
}

function onSaturationPointerDown(event: PointerEvent) {
  const target = event.currentTarget as HTMLElement
  const move = (moveEvent: PointerEvent) => {
    const { x, y } = pointerPosition(moveEvent, target)
    updateFromSaturation(x, y)
  }
  const up = () => {
    target.releasePointerCapture(event.pointerId)
    target.removeEventListener('pointermove', move)
    target.removeEventListener('pointerup', up)
  }
  target.setPointerCapture(event.pointerId)
  target.addEventListener('pointermove', move)
  target.addEventListener('pointerup', up)
  const { x, y } = pointerPosition(event, target)
  updateFromSaturation(x, y)
}

// Área saturação/valor continua em canvas próprio (gradientes + handle); só ela usa pointer manual.
</script>

<template>
  <div v-bind="rootAttrs">
    <span v-if="config.label" class="v-color-picker__label">{{ config.label }}</span>

    <div
      v-if="config.variant === 'inline' || config.variant === 'preset'"
      class="v-color-picker__inline-row"
    >
      <!-- Justificado: swatch de cor sólido (background dinâmico), sem equivalente em VButton. -->
      <button
        v-for="(color, index) in config.variant === 'preset' ? config.presets : config.inlineSwatches"
        :key="`${color}-${index}`"
        type="button"
        class="v-color-picker__swatch"
        :class="{ 'v-color-picker__swatch--selected': isSelectedColor(color) }"
        :style="{ backgroundColor: color }"
        :data-test-id="config.variant === 'preset' ? `v-color-picker-preset-${index}` : 'v-color-picker-trigger'"
        :disabled="config.disabled || undefined"
        :aria-label="`Select color ${color}`"
        @click="setColor(color)"
      >
        <VIcon v-if="isSelectedColor(color)" :icon="config.checkIcon" size="sm" />
      </button>
    </div>

    <template v-else>
      <div ref="triggerRef" class="v-color-picker__anchor">
      <div class="v-color-picker__trigger-row">
        <!-- Justificado: trigger com preview de cor dinâmico (background/checker inline), sem equivalente em VButton. aria-haspopup="dialog" porque abre o painel role=dialog. -->
        <button
          type="button"
          class="v-color-picker__trigger"
          data-test-id="v-color-picker-trigger"
          :style="{ color: previewStyle.color }"
          :disabled="config.disabled || undefined"
          :aria-expanded="open"
          :aria-haspopup="'dialog'"
          :aria-disabled="config.disabled || undefined"
          :aria-label="`${config.label || 'Choose color'}: ${props.modelValue}`"
          @click="toggle"
          @keydown="onTriggerKeydown"
        >
          <span class="v-color-picker__trigger-checker" :style="checkerStyle" aria-hidden="true" />
          <span class="v-color-picker__trigger-fill" :style="{ backgroundColor: previewStyle.backgroundColor }" />
          <VIcon
            v-if="props.selected"
            class="v-color-picker__trigger-selected"
            :icon="config.checkIcon"
            size="sm"
          />
        </button>

        <div
          v-if="config.variant === 'hex'"
          class="v-color-picker__hex-inline"
          @keydown.enter.prevent="commitHex"
        >
          <VTextInput
            :model-value="hexInput"
            size="sm"
            label="HEX"
            data-test-id="v-color-picker-hex-input"
            :disabled="config.disabled"
            @update:model-value="hexInput = $event"
            @blur="commitHex"
          />
        </div>

        <VButton
          class="v-color-picker__chevron"
          variant="ghost"
          size="sm"
          :disabled="config.disabled"
          aria-label="Toggle color picker"
          @click="toggle"
        >
          <VIcon :icon="open ? config.chevronUpIcon : config.chevronDownIcon" size="sm" />
        </VButton>
      </div>

        <Teleport to="body">
        <Transition name="v-overlay">
        <div
          v-if="open"
          ref="panelRef"
          class="v-color-picker__popover"
          :data-placement="placement"
          data-test-id="v-color-picker-popover"
          role="dialog"
          aria-label="Color picker"
          :style="overlayStyle"
        >
          <div
            class="v-color-picker__saturation"
            data-test-id="v-color-picker-saturation"
            :style="{ backgroundColor: saturationBg }"
            @pointerdown="onSaturationPointerDown"
          >
            <span class="v-color-picker__saturation-white" />
            <span class="v-color-picker__saturation-black" />
            <span
              class="v-color-picker__handle"
              data-test-id="v-color-picker-saturation-handle"
              :style="{ left: `${satX}%`, top: `${satY}%` }"
            />
          </div>

          <div class="v-color-picker__sliders">
            <VSlider
              class="v-color-picker__hue"
              data-test-id="v-color-picker-hue"
              size="sm"
              aria-label="Hue"
              :model-value="hsl.h / 3.6"
              :min="0"
              :max="100"
              :track-background="HUE_TRACK"
              @update:model-value="updateHue(Number($event))"
            />

            <VSlider
              v-if="config.showAlpha || config.variant === 'opacity'"
              class="v-color-picker__opacity"
              data-test-id="v-color-picker-opacity"
              size="sm"
              aria-label="Opacity"
              :model-value="hsl.a * 100"
              :min="0"
              :max="100"
              :track-background="alphaTrack"
              @update:model-value="updateAlpha(Number($event))"
            />
          </div>

          <div class="v-color-picker__fields">
            <span class="v-color-picker__preview" data-test-id="v-color-picker-preview">
              <span class="v-color-picker__trigger-checker" :style="checkerStyle" aria-hidden="true" />
              <span class="v-color-picker__trigger-fill" :style="{ backgroundColor: previewStyle.backgroundColor }" />
            </span>
            <div class="v-color-picker__hex-field" @keydown.enter.prevent="commitHex">
              <VTextInput
                :model-value="hexInput"
                size="sm"
                label="HEX"
                data-test-id="v-color-picker-hex-input"
                :disabled="config.disabled"
                @update:model-value="hexInput = $event"
                @blur="commitHex"
              />
            </div>
            <div
              v-if="config.showAlpha || config.variant === 'opacity'"
              class="v-color-picker__alpha-field"
            >
              <VSelect
                data-test-id="v-color-picker-alpha-select"
                size="sm"
                label="Opacity"
                :options="ALPHA_OPTIONS"
                :model-value="`${Math.round(hsl.a * 100)}%`"
                :disabled="config.disabled"
                @update:model-value="updateAlpha(Number($event.replace('%', '')))"
              />
            </div>
          </div>
          <p v-if="hexError" class="v-color-picker__hex-error" role="alert">{{ hexError }}</p>

          <div v-if="recent.length" class="v-color-picker__recent" data-test-id="v-color-picker-recent">
            <!-- Justificado: swatches de cor sólidos (background dinâmico), sem equivalente em VButton. -->
            <button
              v-for="color in recent"
              :key="color"
              type="button"
              class="v-color-picker__recent-swatch"
              :style="{ backgroundColor: color }"
              :aria-label="`Recent color ${color}`"
              @click="setColor(color)"
            />
            <VButton
              class="v-color-picker__recent-clear"
              variant="ghost"
              size="sm"
              data-test-id="v-color-picker-recent-clear"
              @click="clearRecent"
            >
              Clear
            </VButton>
          </div>
        </div>
        </Transition>
        </Teleport>
      </div>
    </template>

    <span class="v-color-picker__live" aria-live="polite">{{ liveMessage }}</span>
  </div>
</template>
