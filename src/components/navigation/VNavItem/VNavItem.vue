<script setup lang="ts">
import { VIcon } from '../../primitives/VIcon'
import VBadge from '../../feedback/VBadge/VBadge.vue'
import VSpinner from '../../feedback/VSpinner/VSpinner.vue'
import VTag from '../../primitives/VTag/VTag.vue'
import { useVNavItem } from './useVNavItem'
import type { VNavItemEmits, VNavItemProps } from './VNavItem.types'
import './VNavItem.scss'

const props = withDefaults(defineProps<VNavItemProps>(), {
  size: 'md',
  variant: 'default',
  disabled: false,
  loading: false,
  active: false,
  collapsed: false,
})

const emit = defineEmits<VNavItemEmits>()
const vm = useVNavItem(props, emit)
</script>

<template>
  <component
    :is="vm.config.value.isLink ? 'a' : 'button'"
    v-bind="vm.itemAttrs.value"
    @click="vm.onClick"
    @keydown="vm.onKeydown"
  >
    <span
      v-if="loading"
      class="v-nav-item__loader"
      data-test-id="v-nav-item-loader"
      aria-hidden="true"
    >
      <VSpinner size="xs" variant="circular" inherit-color label="" />
    </span>

    <span
      v-if="vm.hasIcon.value || $slots.icon"
      class="v-nav-item__icon"
      :class="{ 'v-nav-item__icon--swatch': vm.config.value.iconColor }"
      :style="vm.config.value.iconColor ? { '--v-nav-item-swatch': vm.config.value.iconColor } : undefined"
      data-test-id="v-nav-item-icon"
      aria-hidden="true"
    >
      <slot name="icon">
        <VIcon
          v-if="vm.config.value.iconData"
          :icon="vm.config.value.iconData"
          size="sm"
        />
      </slot>
    </span>

    <span
      v-if="!collapsed && (label || $slots.default)"
      class="v-nav-item__label"
      data-test-id="v-nav-item-label"
    >
      <slot>{{ label }}</slot>
    </span>

    <VBadge
      v-if="!collapsed && vm.config.value.showBadge"
      size="sm"
      :variant="vm.config.value.badgeTone === 'primary' ? 'primary' : 'neutral'"
      class="v-nav-item__badge"
      data-test-id="v-nav-item-badge"
    >
      {{ badge }}
    </VBadge>

    <VTag
      v-if="!collapsed && vm.config.value.tag"
      size="sm"
      variant="soft"
      class="v-nav-item__tag"
      data-test-id="v-nav-item-tag"
      :interactive="false"
    >
      {{ vm.config.value.tag }}
    </VTag>

    <span v-if="!collapsed && meta" class="v-nav-item__meta" data-test-id="v-nav-item-meta">{{ meta }}</span>

    <kbd v-if="!collapsed && shortcut" class="v-nav-item__shortcut" data-test-id="v-nav-item-shortcut">{{ shortcut }}</kbd>

    <span
      v-if="!collapsed && $slots.trailing"
      class="v-nav-item__trailing"
      data-test-id="v-nav-item-trailing"
    >
      <slot name="trailing" />
    </span>
  </component>
</template>
