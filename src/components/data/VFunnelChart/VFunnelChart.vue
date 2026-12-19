<script setup lang="ts">
import arrowRightIcon from '@iconify-icons/keyline-icons/arrow-right'
import { VIcon } from '../../primitives/VIcon'
import { VBadge } from '../../feedback/VBadge'
import { useVFunnelChart } from './useVFunnelChart'
import type { VFunnelChartProps } from './VFunnelChart.types'
import './VFunnelChart.scss'

const props = withDefaults(defineProps<VFunnelChartProps>(), {
  height: 120,
  showConversion: true,
  showDropoff: false,
  shareLabel: 'of entry',
  tone: 'primary',
})

const vm = useVFunnelChart(props)
</script>

<template>
  <div v-bind="vm.rootAttrs.value">
    <div
      v-for="column in vm.config.value.columns"
      :key="column.key"
      class="v-funnel-chart__stage"
      role="listitem"
      data-test-id="v-funnel-chart-stage"
    >
      <div class="v-funnel-chart__head">
        <span class="v-funnel-chart__label">{{ column.label }}</span>
        <span class="v-funnel-chart__value">{{ column.text }}</span>
        <span v-if="column.caption" class="v-funnel-chart__caption">{{ column.caption }}</span>
        <span v-if="showDropoff && column.share !== null" class="v-funnel-chart__dropoff" data-test-id="v-funnel-chart-dropoff">
          <span v-if="column.dropoff !== null && column.dropoff !== 0" class="v-funnel-chart__delta" :class="{ 'v-funnel-chart__delta--up': column.dropoff > 0 }">{{ column.dropoff > 0 ? '+' : '−' }}{{ Math.abs(column.dropoff) }}%</span>
          <span class="v-funnel-chart__share">{{ column.share }}% {{ shareLabel }}</span>
        </span>
      </div>
      <div class="v-funnel-chart__capsule" aria-hidden="true">
        <span class="v-funnel-chart__fill" :style="{ height: `${column.percent}%` }" />
      </div>
      <VBadge
        v-if="showConversion && column.conversion !== null"
        class="v-funnel-chart__conversion"
        variant="neutral"
        size="sm"
        dataTestId="v-funnel-chart-conversion"
        :ariaLabel="`${column.conversion}% convert to the next stage`"
      >
        <template #icon>
          <VIcon :icon="arrowRightIcon" size="sm" />
        </template>
        {{ column.conversion }}%
      </VBadge>
    </div>
  </div>
</template>
