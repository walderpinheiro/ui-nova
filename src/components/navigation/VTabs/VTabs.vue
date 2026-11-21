<script setup lang="ts">
import './VTabs.scss'
import { ref, watch } from 'vue'
import { VIcon } from '../../primitives/VIcon'
import { VButton } from '../../form/VButton'
import { VDropdownMenu } from '../VDropdownMenu'
import { resolveDropdownIcon } from '../VDropdownMenu/mountVDropdownMenu'
import { useVTabs } from './useVTabs'
import type { VTabsProps } from './VTabs.types'

const moreHorizontalIcon = resolveDropdownIcon('more-horizontal')

const props = withDefaults(defineProps<VTabsProps>(), {
  size: 'md',
  variant: 'underline',
  disabled: false,
  dividers: false,
  panels: true,
})
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
const vm = useVTabs(props, (event, value) => emit(event as 'update:modelValue', value))

// Navigation direction (next = to the right / later tab) drives panel motion.
const direction = ref<'next' | 'prev'>('next')
watch(
  () => vm.config.value.selected,
  (value, oldValue) => {
    const items = vm.config.value.items
    const from = items.findIndex((item) => item.value === oldValue)
    const to = items.findIndex((item) => item.value === value)
    if (from !== -1 && to !== -1) direction.value = to >= from ? 'next' : 'prev'
  },
  { flush: 'sync' },
)
</script>

<template>
  <div v-bind="vm.rootAttrs.value">
    <div class="v-tabs__bar">
      <div class="v-tabs__scroller">
        <div
          v-if="vm.hasOverflow.value"
          class="v-tabs__fade"
          aria-hidden="true"
        />
        <div
          :ref="(el) => { vm.listRef.value = el as HTMLElement | null }"
          class="v-tabs__list"
          role="tablist"
          :aria-label="ariaLabel"
          data-test-id="v-tabs-list"
          @keydown="vm.onKeydown"
        >
          <span
            class="v-tabs__indicator"
            data-test-id="v-tabs-indicator"
            :style="vm.indicatorStyle.value"
            aria-hidden="true"
          />
          <template
            v-for="(item, index) in vm.config.value.items"
            :key="item.value"
          >
            <button
              type="button"
              role="tab"
              class="v-tabs__tab"
              :class="{ 'v-tabs__tab--active': item.value === vm.config.value.selected }"
              :aria-selected="item.value === vm.config.value.selected"
              :aria-disabled="item.disabled || vm.config.value.disabled || undefined"
              :aria-controls="panels ? vm.panelId(item.value) : undefined"
              :id="vm.triggerId(item.value)"
              :data-value="item.value"
              :tabindex="item.value === vm.config.value.selected ? 0 : -1"
              :disabled="item.disabled || vm.config.value.disabled || undefined"
              :data-test-id="item.testId ?? `v-tabs-tab-${item.value}`"
              @click="vm.select(item.value, item.disabled)"
            >
              <VIcon
                v-if="vm.config.value.showIcons && item.iconData"
                :icon="item.iconData"
                size="sm"
                class="v-tabs__icon"
              />
              <span class="v-tabs__label">{{ item.label }}</span>
            </button>
            <span
              v-if="vm.config.value.dividers && index < vm.config.value.items.length - 1"
              class="v-tabs__divider"
              aria-hidden="true"
            />
          </template>
        </div>
      </div>
      <div
        v-if="vm.hasOverflow.value"
        class="v-tabs__overflow-wrap"
      >
        <VDropdownMenu
          trigger-style="icon"
          icon="more-horizontal"
          variant="ghost"
          size="sm"
          aria-label="More tabs"
          :items="vm.overflowItems.value.map((item) => ({ value: item.value, label: item.label, disabled: item.disabled || vm.config.value.disabled }))"
          @select="vm.select"
        >
          <template #trigger="{ attrs, bindRef }">
            <VButton
              v-bind="attrs"
              :ref="bindRef"
              variant="ghost"
              size="sm"
              aria-label="More tabs"
              data-test-id="v-tabs-overflow"
            >
              <template #icon>
                <VIcon :icon="moreHorizontalIcon" size="sm" aria-hidden="true" />
              </template>
            </VButton>
          </template>
        </VDropdownMenu>
      </div>
      <div v-if="$slots.actions" class="v-tabs__actions" data-test-id="v-tabs-actions">
        <slot name="actions" />
      </div>
    </div>
    <div v-if="panels" class="v-tabs__panels" :data-direction="direction">
    <Transition name="v-tabs-slide">
      <div
        :key="vm.config.value.selected"
        class="v-tabs__panel"
        role="tabpanel"
        :id="vm.panelId(vm.config.value.selected)"
        :aria-labelledby="vm.triggerId(vm.config.value.selected)"
        tabindex="0"
        :data-test-id="`v-tabs-panel-${vm.config.value.selected}`"
      >
        <slot>{{ vm.config.value.selected }}</slot>
      </div>
    </Transition>
    </div>
  </div>
</template>
