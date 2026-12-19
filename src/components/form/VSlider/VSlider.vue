<script setup lang="ts">
import { useVSlider } from './useVSlider'
import { VTooltip } from '../../feedback/VTooltip'
import type { VSliderProps } from './VSlider.types'
import { V_MOTION_DEFAULT } from '../../../motion/types'
import './VSlider.scss'

const props = withDefaults(defineProps<VSliderProps>(), {
  modelValue: 0,
  min: 0,
  max: 100,
  step: 1,
  range: false,
  orientation: 'horizontal',
  disabled: false,
  size: 'md',
  showValue: true,
  showTooltip: true,
  snapToMarks: false,
  motion: V_MOTION_DEFAULT,
})

const emit = defineEmits<{
  'update:modelValue': [value: number | [number, number]]
  change: [value: number | [number, number]]
}>()

const {
  config,
  trackRef,
  rootAttrs,
  fillStyle,
  trackStyle,
  singleValue,
  minValue,
  maxValue,
  valueLabel,
  dragging,
  activeThumb,
  showThumbTooltip,
  tooltipPlacement,
  thumbStyle,
  thumbAttrs,
  onTrackPointerDown,
  onTrackPointerMove,
  onTrackPointerUp,
  wakeIntensity,
  isExpressive,
} = useVSlider(props, emit)
</script>

<template>
  <div v-bind="rootAttrs">
    <span
      v-if="config.showValue"
      class="v-slider__value"
      data-test-id="v-slider-value"
    >
      {{ valueLabel }}
    </span>

    <div class="v-slider__control">
      <div
        :ref="(el) => { trackRef = el as HTMLElement | null }"
        class="v-slider__track"
        data-test-id="v-slider-track"
        :style="trackStyle"
        @pointerdown="onTrackPointerDown"
        @pointermove="onTrackPointerMove"
        @pointerup="onTrackPointerUp"
        @pointercancel="onTrackPointerUp"
      >
        <div
          class="v-slider__fill"
          data-test-id="v-slider-fill"
          :style="fillStyle"
        />

        <div
          v-if="isExpressive"
          class="v-slider__wake"
          aria-hidden="true"
          :style="{ opacity: wakeIntensity }"
        >
          <span
            v-for="bar in 5"
            :key="bar"
            class="v-slider__wake-bar"
            :style="{ '--v-slider-wake-index': String(bar) }"
          />
        </div>

        <VTooltip
          v-if="!config.range"
          class="v-slider__thumb-anchor"
          size="sm"
          :content="String(singleValue)"
          :placement="tooltipPlacement"
          :motion="motion"
          :open="showThumbTooltip('single')"
          :style="thumbStyle(singleValue)"
        >
          <!-- Justificado: thumb com role=slider e aria-value* via thumbAttrs, alvo de arraste e teclado; o VButton não tem semântica de slider. -->
          <button
            type="button"
            class="v-slider__thumb"
            :class="{ 'v-slider__thumb--dragging': dragging && activeThumb === 'single' }"
            v-bind="thumbAttrs('single', singleValue)"
          />
        </VTooltip>

        <template v-else>
          <VTooltip
            class="v-slider__thumb-anchor"
            size="sm"
            :content="String(minValue)"
            :placement="tooltipPlacement"
            :motion="motion"
            :open="showThumbTooltip('min')"
            :style="thumbStyle(minValue)"
          >
            <!-- Justificado: thumb com role=slider e aria-value* via thumbAttrs, alvo de arraste e teclado; o VButton não tem semântica de slider. -->
            <button
              type="button"
              class="v-slider__thumb v-slider__thumb--min"
              :class="{ 'v-slider__thumb--dragging': dragging && activeThumb === 'min' }"
              v-bind="thumbAttrs('min', minValue)"
            />
          </VTooltip>
          <VTooltip
            class="v-slider__thumb-anchor"
            size="sm"
            :content="String(maxValue)"
            :placement="tooltipPlacement"
            :motion="motion"
            :open="showThumbTooltip('max')"
            :style="thumbStyle(maxValue)"
          >
            <!-- Justificado: thumb com role=slider e aria-value* via thumbAttrs, alvo de arraste e teclado; o VButton não tem semântica de slider. -->
            <button
              type="button"
              class="v-slider__thumb v-slider__thumb--max"
              :class="{ 'v-slider__thumb--dragging': dragging && activeThumb === 'max' }"
              v-bind="thumbAttrs('max', maxValue)"
            />
          </VTooltip>
        </template>
      </div>

      <div
        v-if="config.marks.length"
        class="v-slider__marks"
        aria-hidden="true"
      >
        <span
          v-for="mark in config.marks"
          :key="mark.value"
          class="v-slider__mark"
          :data-test-id="`v-slider-mark-${mark.value}`"
          :style="thumbStyle(mark.value)"
        >
          <span class="v-slider__mark-dot" />
          <span v-if="mark.label" class="v-slider__mark-label">{{ mark.label }}</span>
          <span v-else class="v-slider__mark-label">{{ mark.value }}</span>
        </span>
      </div>
    </div>
  </div>
</template>
