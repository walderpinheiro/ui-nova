<script setup lang="ts">
import './VDatePicker.scss'
import { VButton } from '../VButton'
import { VIcon } from '../../primitives/VIcon'
import { useVDatePicker } from './useVDatePicker'
import type { VDatePickerProps } from './VDatePicker.types'

const props = withDefaults(defineProps<VDatePickerProps>(), {
  modelValue: null,
  range: false,
  variant: 'default',
  size: 'md',
  disabled: false,
  showToday: true,
  clearable: true,
})

const emit = defineEmits<{
  'update:modelValue': [value: Date | null]
  'update:rangeValue': [value: { start: Date | null; end: Date | null }]
  change: [value: Date | null]
  'open-change': [value: boolean]
}>()

// Teleport + useAnchoredOverlay compartilhado (mesmo padrão do VSearchField).
const {
  config,
  inputId,
  triggerRef,
  panelRef,
  open,
  focused,
  rootAttrs,
  placement,
  overlayStyle,
  displayValue,
  calendarDays,
  weekdayLabels,
  monthLabel,
  liveMessage,
  hasValue,
  toggle,
  selectDate,
  applyDone,
  clearValue,
  goToday,
  prevMonth,
  nextMonth,
  applyPreset,
  dayClasses,
  dayTestId,
  toDateKey,
} = useVDatePicker(props, emit)
</script>

<template>
  <div v-bind="rootAttrs">
    <label v-if="props.label" class="v-date-picker__label" :for="inputId">{{ props.label }}</label>

    <div ref="triggerRef" class="v-date-picker__anchor">
      <div class="v-date-picker__field" data-test-id="datepicker-input">
        <span
          v-if="config.showLeadingIcon"
          class="v-date-picker__leading-icon"
          data-test-id="datepicker-leading-icon"
          aria-hidden="true"
        >
          <VIcon :icon="config.calendarIcon" size="sm" />
        </span>

        <!-- Native button kept: it is the field's own text-trigger (flex:1 inside the input frame), not a standalone action, so VButton's chrome would break the field layout. -->
        <button
          :id="inputId"
          type="button"
          class="v-date-picker__value"
          :disabled="config.disabled || undefined"
          :aria-expanded="open"
          :aria-haspopup="'dialog'"
          @click="toggle"
          @focus="focused = true"
          @blur="focused = false"
        >
          {{ displayValue || config.placeholder }}
        </button>

        <VButton
          v-if="config.clearable && hasValue"
          variant="icon"
          size="sm"
          class="v-date-picker__clear"
          data-test-id="datepicker-clear-button"
          aria-label="Clear date"
          @click.stop="clearValue"
        >
          <template #icon>
            <VIcon :icon="config.clearIcon" size="sm" />
          </template>
        </VButton>

        <VButton
          variant="icon"
          size="sm"
          class="v-date-picker__trigger"
          data-test-id="datepicker-trigger"
          :disabled="config.disabled || undefined"
          aria-label="Open calendar"
          @click="toggle"
        >
          <template #icon>
            <VIcon :icon="open ? config.chevronUpIcon : config.chevronDownIcon" size="sm" />
          </template>
        </VButton>
      </div>

      <Teleport to="body">
        <Transition name="v-overlay">
          <div
            v-if="open"
            ref="panelRef"
            class="v-date-picker__calendar"
            :data-placement="placement"
            data-test-id="datepicker-calendar"
            role="dialog"
            aria-label="Choose date"
            :style="overlayStyle"
          >
            <div class="v-date-picker__calendar-header">
              <VButton
                variant="icon"
                size="sm"
                data-test-id="datepicker-month-prev"
                aria-label="Previous month"
                @click="prevMonth"
              >
                <template #icon>
                  <VIcon :icon="config.prevIcon" size="sm" />
                </template>
              </VButton>
              <strong>{{ monthLabel }}</strong>
              <VButton
                variant="icon"
                size="sm"
                data-test-id="datepicker-month-next"
                aria-label="Next month"
                @click="nextMonth"
              >
                <template #icon>
                  <VIcon :icon="config.nextIcon" size="sm" />
                </template>
              </VButton>
            </div>

            <div class="v-date-picker__weekdays" aria-hidden="true">
              <span v-for="day in weekdayLabels" :key="day">{{ day }}</span>
            </div>

            <!-- Native day cells kept: a 6x7 grid of gridcells; VButton's label/spinner markup per cell is overhead and it has no grid role. States via _shared/_interactive mixins in the scss. -->
            <div class="v-date-picker__days" role="grid">
              <button
                v-for="day in calendarDays"
                :key="toDateKey(day)"
                type="button"
                class="v-date-picker__day"
                :class="dayClasses(day)"
                :data-test-id="dayTestId(day)"
                :aria-selected="dayClasses(day)['v-date-picker__day--selected'] || undefined"
                :aria-disabled="dayClasses(day)['v-date-picker__day--disabled'] || undefined"
                @click="selectDate(day)"
              >
                {{ day.getDate() }}
              </button>
            </div>

            <div class="v-date-picker__footer">
              <VButton
                v-if="config.showToday"
                variant="ghost"
                size="sm"
                data-test-id="datepicker-today-button"
                @click="goToday"
              >
                Today
              </VButton>
              <VButton variant="ghost" size="sm" data-test-id="datepicker-clear-action" @click="clearValue">
                Clear
              </VButton>
              <VButton size="sm" variant="primary" data-test-id="datepicker-done-button" @click="applyDone">
                Done
              </VButton>
            </div>
          </div>
        </Transition>
      </Teleport>
    </div>

    <div v-if="config.variant === 'with-preset'" class="v-date-picker__presets">
      <VButton
        v-for="preset in config.presets"
        :key="preset.value"
        variant="ghost"
        size="sm"
        shape="pill"
        @click="applyPreset(preset.value)"
      >
        {{ preset.label }}
      </VButton>
    </div>

    <span class="v-date-picker__live" aria-live="polite">{{ liveMessage }}</span>
  </div>
</template>
