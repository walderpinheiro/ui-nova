<script setup lang="ts">
import { computed } from 'vue'
import { VBadge } from '../../feedback/VBadge'
import { VButton } from '../../form/VButton'
import { VDateRangePicker } from '../../form/VDateRangePicker'
import type { VDateRangeValue } from '../../form/VDateRangePicker'
import { VSearchField } from '../../form/VSearchField'
import { VSelect } from '../../form/VSelect'
import { VIcon } from '../../primitives/VIcon'
import { V_FILTER_BAR_ICONS } from './mountVFilterBar'
import { useVFilterBar } from './useVFilterBar'
import type { VFilterBarProps } from './VFilterBar.types'
import './VFilterBar.scss'

const props = withDefaults(defineProps<VFilterBarProps>(), {
  chips: () => [],
  selects: () => [],
  size: 'md',
  variant: 'basic',
  sticky: false,
  loading: false,
  disabled: false,
  searchShortcut: true,
})

const emit = defineEmits<{
  'update:search': [string]
  'update:filters': [Record<string, string>]
  'update:dateRange': [string]
  'update:chips': [import('./VFilterBar.types').VFilterChip[]]
  change: []
  clear: []
  'chip-remove': [string]
}>()

const vm = useVFilterBar(props, emit)

// O item que sai vira `position: absolute`; num container flex ele pularia para o início.
// Fixamos a caixa atual antes de sair para ele sumir no lugar enquanto os vizinhos deslizam (FLIP).
function pinLeaving(el: Element) {
  const node = el as HTMLElement
  node.style.left = `${node.offsetLeft}px`
  node.style.top = `${node.offsetTop}px`
  node.style.width = `${node.offsetWidth}px`
}

// VDateRangePicker trabalha com Date; o contrato do VFilterBar segue string ("<início> – <fim>").
// O modelo do picker é derivado do estado do composable (`dateRangeValue`), que acompanha a prop
// `dateRange` e é zerado por `clearAll()`.
const DATE_RANGE_SEPARATOR = ' – '
const dateFormatter = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' })

function parseDateRange(value: string): VDateRangeValue | null {
  if (!value) return null
  const [startText, endText] = value.split(DATE_RANGE_SEPARATOR)
  const start = startText ? new Date(startText) : null
  const end = endText ? new Date(endText) : null
  return {
    start: start && !Number.isNaN(start.getTime()) ? start : null,
    end: end && !Number.isNaN(end.getTime()) ? end : null,
  }
}

function formatDateRange(start: Date, end: Date) {
  return `${dateFormatter.format(start)}${DATE_RANGE_SEPARATOR}${dateFormatter.format(end)}`
}

const dateRangeModel = computed<VDateRangeValue | null>({
  get: () => parseDateRange(vm.dateRangeValue.value),
  set: (value) => {
    if (!value?.start || !value?.end) {
      vm.onDateRangeInput('')
      return
    }
    vm.onDateRangeInput(formatDateRange(value.start, value.end))
  },
})

</script>

<template>
  <section v-bind="vm.rootAttrs.value">
    <header v-if="title" class="v-filter-bar__title">{{ title }}</header>

    <div class="v-filter-bar__controls">
      <div class="v-filter-bar__controls-primary">
        <div class="v-filter-bar__search" data-test-id="filter-bar-search">
          <VSearchField
            :model-value="vm.searchValue.value"
            :disabled="disabled"
            :loading="loading"
            :size="size"
            :shortcut="searchShortcut"
            :clearable="true"
            :placeholder="variant === 'advanced' ? 'Search products, orders, or anything…' : 'Search tasks, owners, or keywords…'"
            @update:model-value="vm.onSearchInput"
          />
        </div>

        <div
          v-for="select in vm.config.value.selects"
          :key="select.id"
          class="v-filter-bar__select"
          :data-test-id="`filter-bar-select--${select.id}`"
        >
          <VSelect
            :model-value="vm.selectValues.value[select.id] ?? select.value"
            :label="select.label"
            :options="select.options"
            :disabled="disabled"
            :size="size"
            clearable
            :clear-value="select.value"
            @update:model-value="(value) => vm.onSelectChange(select.id, value)"
          />
        </div>

        <VBadge
          v-if="vm.showActiveCountInToolbar.value"
          variant="neutral"
          size="sm"
          class="v-filter-bar__active-count"
          data-test-id="filter-bar-active-count"
        >
          {{ activeCount }} active
        </VBadge>
      </div>

      <div
        v-if="variant === 'advanced' || variant === 'basic'"
        class="v-filter-bar__controls-secondary"
      >
        <div class="v-filter-bar__date-range" data-test-id="filter-bar-date-range">
          <VDateRangePicker
            v-model="dateRangeModel"
            variant="inline"
            :size="size"
            :disabled="disabled"
            placeholder="Jan 1 2026 – Jan 31 2026"
          />
        </div>
      </div>
    </div>

    <TransitionGroup
      v-if="vm.config.value.hasChips || variant === 'chips'"
      tag="div"
      name="v-filter-bar-chip"
      class="v-filter-bar__chips"
      @before-leave="pinLeaving"
    >
      <VBadge
        v-for="chip in vm.visibleChips.value"
        :key="chip.id"
        removable
        :variant="vm.chipBadgeVariant(chip.severity)"
        :dot="chip.dot"
        :size="size === 'lg' ? 'md' : 'sm'"
        :dataTestId="`filter-bar-chip--${chip.id}`"
        :removeLabel="`Remove filter ${chip.label}`"
        @remove="vm.removeChip(chip.id)"
      >
        {{ chip.label }}
      </VBadge>

      <VBadge
        v-if="vm.overflowChipCount.value > 0"
        key="v-filter-bar-overflow"
        variant="neutral"
        :size="size === 'lg' ? 'md' : 'sm'"
        data-test-id="filter-bar-overflow-count"
      >
        +{{ vm.overflowChipCount.value }}
      </VBadge>

      <VButton
        key="v-filter-bar-clear"
        variant="ghost"
        size="sm"
        class="v-filter-bar__clear"
        data-test-id="filter-bar-clear"
        @click="vm.clearAll()"
      >
        <VIcon :icon="V_FILTER_BAR_ICONS.refresh" size="sm" aria-hidden="true" />
        Clear all
      </VButton>
    </TransitionGroup>

    <footer class="v-filter-bar__footer">
      <VBadge
        v-if="vm.showActiveCountInFooter.value"
        variant="neutral"
        size="sm"
        data-test-id="filter-bar-active-count"
      >
        {{ activeCount }} active
      </VBadge>
      <span
        class="v-filter-bar__results"
        :class="{ 'v-filter-bar__results--loading': loading }"
        data-test-id="filter-bar-results-count"
      >{{ vm.config.value.resultsLabel }}</span>
    </footer>
  </section>
</template>
