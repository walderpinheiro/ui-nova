<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { VIcon } from '../../primitives/VIcon'
import { VButton } from '../../form/VButton'
import { VSpinner } from '../VSpinner'
import { useVBadge } from './useVBadge'
import type { VBadgeProps } from './VBadge.types'
import './VBadge.scss'
const props = withDefaults(defineProps<VBadgeProps>(), { size: 'md', disabled: false, loading: false, interactive: false, removable: false, leaving: false, selected: undefined, live: false, animate: false })
// Counts above 99 collapse to "99+" so the pill keeps a stable width.
const countLabel = computed(() => {
  if (props.count === undefined) return ''
  const numeric = Number(props.count)
  return Number.isFinite(numeric) && numeric > 99 ? '99+' : props.count
})
// O número só anima quando muda depois de montado (entrada em tudo seria ruído).
const countTicked = ref(false)
watch(countLabel, () => {
  countTicked.value = true
})
const emit = defineEmits<{
  click: [MouseEvent]
  select: [MouseEvent]
  'update:selected': [boolean]
  remove: [MouseEvent]
}>()
const vm = useVBadge(props, emit)
</script>

<template>
  <component :is="vm.rootTag.value" v-bind="vm.rootAttrs.value" :class="{ 'v-badge--enter': props.animate }" @click="vm.handleClick">
    <VSpinner v-if="props.loading" size="xs" label="" inherit-color decorative class="v-badge__loader" data-test-id="badge-loader" />
    <span v-else-if="$slots.icon || vm.config.value.iconData" class="v-badge__icon" data-test-id="badge-icon" aria-hidden="true">
      <slot v-if="$slots.icon" name="icon" />
      <VIcon v-else-if="vm.config.value.iconData" :icon="vm.config.value.iconData" size="sm" />
    </span>
    <span v-else-if="vm.config.value.showDot" class="v-badge__dot" data-test-id="badge-dot" :style="props.dotColor ? { background: props.dotColor } : undefined" aria-hidden="true" />
    <!-- A palavra de reserva "Badge" só aparece num badge vazio: ao lado de um ícone ou de um
         contador ela viraria "Badge 2". "Count" (variante count) e "Online" (dot) continuam. -->
    <span v-if="$slots.default || !vm.config.value.genericFallback || !($slots.icon || vm.config.value.iconData || vm.config.value.showCount)" class="v-badge__label" data-test-id="badge-label"><slot>{{ vm.config.value.fallbackLabel }}</slot></span>
    <span v-if="vm.config.value.showCount" class="v-badge__count" data-test-id="badge-count"><span :key="String(countLabel)" class="v-badge__count-value" :class="{ 'v-badge__count-value--tick': countTicked }">{{ countLabel }}</span></span>
    <VButton
      v-if="vm.config.value.removable"
      v-bind="vm.removeAttrs.value"
      variant="ghost"
      size="sm"
      @click="vm.handleRemove"
    >
      <VIcon :icon="vm.config.value.removeIcon" size="sm" />
    </VButton>
  </component>
</template>
