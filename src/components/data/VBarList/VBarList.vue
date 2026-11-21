<script setup lang="ts">
import './VBarList.scss'
import { VProgress } from '../../feedback/VProgress'
import { useVBarList } from './useVBarList'
import type { VBarListProps } from './VBarList.types'

const props = withDefaults(defineProps<VBarListProps>(), {
  layout: 'inline',
  emphasis: 'max',
  size: 'md',
  showValue: true,
})

const vm = useVBarList(props)
</script>

<template>
  <ul v-bind="vm.rootAttrs.value">
    <li
      v-for="row in vm.config.value.rows"
      :key="row.key"
      class="v-bar-list__item"
      :class="{ 'v-bar-list__item--strong': row.strong }"
      data-test-id="v-bar-list-item"
    >
      <span class="v-bar-list__label">
        <slot name="label" :item="row">
          <span class="v-bar-list__label-text">{{ row.label }}</span>
          <span v-if="row.hint" class="v-bar-list__hint">{{ row.hint }}</span>
        </slot>
      </span>
      <span
        class="v-bar-list__track"
        role="meter"
        :aria-label="row.label"
        aria-valuemin="0"
        :aria-valuemax="vm.config.value.max"
        :aria-valuenow="row.value"
        :aria-valuetext="row.text"
        data-test-id="v-bar-list-meter"
      >
        <VProgress
          class="v-bar-list__bar"
          size="sm"
          :value="row.percent"
          :label="false"
          aria-hidden="true"
          data-test-id="v-bar-list-fill"
          :style="row.color ? { '--v-progress-fill-bg': row.color } : undefined"
        />
      </span>
      <span v-if="showValue" class="v-bar-list__value" data-test-id="v-bar-list-value">
        <slot name="value" :item="row">{{ row.text }}</slot>
      </span>
    </li>
  </ul>
</template>
