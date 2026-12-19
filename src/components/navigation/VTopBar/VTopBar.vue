<script setup lang="ts">
import VButton from '../../form/VButton/VButton.vue'
import VSpinner from '../../feedback/VSpinner/VSpinner.vue'
import { useVTopBar } from './useVTopBar'
import { useVTopBarOverflow } from './useVTopBarOverflow'
import type { VTopBarEmits, VTopBarProps } from './VTopBar.types'
import './VTopBar.scss'

const props = withDefaults(defineProps<VTopBarProps>(), {
  size: 'md',
  variant: 'default',
  disabled: false,
  loading: false,
  bordered: true,
  sticky: false,
  items: () => [],
})

const emit = defineEmits<VTopBarEmits>()
const vm = useVTopBar(props, emit)
const {
  navRef,
  contentRef,
  overflowStart,
  overflowEnd,
  contentOverflowStart,
  contentOverflowEnd,
  updateOverflow,
} = useVTopBarOverflow(vm.activeItem)
</script>

<template>
  <header v-bind="vm.rootAttrs.value">
    <span
      v-if="loading"
      class="v-top-bar__loader"
      data-test-id="v-top-bar-loader"
      aria-hidden="true"
    >
      <VSpinner size="xs" variant="circular" inherit-color label="" />
    </span>

    <div
      v-if="vm.hasLeading.value || $slots.leading"
      class="v-top-bar__leading"
      data-test-id="v-top-bar-leading"
    >
      <slot name="leading" />
    </div>

    <div
      ref="contentRef"
      class="v-top-bar__content"
      :data-overflow-start="contentOverflowStart || undefined"
      :data-overflow-end="contentOverflowEnd || undefined"
      data-test-id="v-top-bar-content"
      @scroll.passive="updateOverflow"
    >
      <nav
        v-if="vm.config.value.items.length"
        ref="navRef"
        class="v-top-bar__nav"
        :data-overflow-start="overflowStart || undefined"
        :data-overflow-end="overflowEnd || undefined"
        @scroll.passive="updateOverflow"
        data-test-id="v-top-bar-nav"
        aria-label="Primary"
      >
        <VButton
          v-for="item in vm.config.value.items"
          :key="item.value"
          variant="ghost"
          size="sm"
          class="v-top-bar__nav-item"
          :class="{ 'v-top-bar__nav-item--active': vm.activeItem.value === item.value }"
          :aria-current="vm.activeItem.value === item.value ? 'page' : undefined"
          :data-test-id="`v-top-bar-nav-item-${item.value}`"
          :disabled="vm.config.value.disabled || undefined"
          @click="vm.selectNav(item.value)"
        >
          {{ item.label }}
        </VButton>
      </nav>
      <slot>
        <h1
          v-if="title"
          class="v-top-bar__title"
          data-test-id="v-top-bar-title"
        >
          {{ title }}
        </h1>
      </slot>
    </div>

    <div
      v-if="vm.hasActions.value || $slots.actions"
      class="v-top-bar__actions"
      data-test-id="v-top-bar-actions"
    >
      <slot name="actions" />
    </div>
  </header>
</template>
