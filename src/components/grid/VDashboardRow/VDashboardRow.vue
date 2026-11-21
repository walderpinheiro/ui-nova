<script setup lang="ts">
import './VDashboardRow.scss'
import { computed, useSlots } from 'vue'
import { useVDashboardRow } from './useVDashboardRow'
import type { VDashboardRowEmits, VDashboardRowProps } from './VDashboardRow.types'

const props = withDefaults(defineProps<VDashboardRowProps>(), {
  variant: 'standard',
  wrap: false,
  divider: false,
  as: 'div',
  selectable: false,
  selected: false,
  dropTarget: false,
  disabled: false,
})

const emit = defineEmits<VDashboardRowEmits>()
const slots = useSlots()
const vm = useVDashboardRow(props, (selected) => emit('update:selected', selected))
const hasLead = computed(() => Boolean(props.title || props.subtitle || slots.title))
const HeadingTag = computed(() => (props.as === 'section' ? 'h2' : 'p'))
</script>

<template>
  <component :is="as" v-bind="vm.rootAttrs.value" @click="vm.onClick" @keydown="vm.onKeydown">
    <div v-if="hasLead" class="v-dashboard-row__lead">
      <slot name="title">
        <component :is="HeadingTag" v-if="title" :id="vm.titleId" class="v-dashboard-row__title" data-test-id="v-dashboard-row-title">{{ title }}</component>
        <p v-if="subtitle" class="v-dashboard-row__subtitle" data-test-id="v-dashboard-row-subtitle">{{ subtitle }}</p>
      </slot>
    </div>
    <div v-if="$slots.default" class="v-dashboard-row__items">
      <slot />
    </div>
    <div v-if="$slots.actions" class="v-dashboard-row__actions" data-test-id="v-dashboard-row-actions">
      <slot name="actions" />
    </div>
    <span v-if="dropTarget" class="v-dashboard-row__drop-indicator" data-test-id="v-dashboard-row-drop-target" aria-hidden="true" />
  </component>
</template>
