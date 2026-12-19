<script setup lang="ts">
import { VIcon } from '../../primitives/VIcon'
import VAvatar from '../../images/VAvatar/VAvatar.vue'
import VButton from '../../form/VButton/VButton.vue'
import VSpinner from '../VSpinner/VSpinner.vue'
import { useVNotificationItem } from './useVNotificationItem'
import type { VNotificationItemEmit, VNotificationItemProps } from './VNotificationItem.types'
import './VNotificationItem.scss'

const props = withDefaults(defineProps<VNotificationItemProps>(), {
  size: 'md',
  variant: 'default',
  unread: false,
  disabled: false,
  loading: false,
  dismissible: false,
  showMenu: true,
  dismissLabel: 'Dismiss notification',
  menuLabel: 'Notification options',
})
const emit = defineEmits<VNotificationItemEmit>()
const vm = useVNotificationItem(props, emit)
</script>

<template>
  <div
    v-bind="vm.rootAttrs.value"
    @click="vm.onItemClick"
    @keydown="vm.onItemKeydown"
  >
    <div class="v-notification-item__leading" data-test-id="v-notification-avatar">
      <slot name="avatar">
        <VAvatar
          :src="vm.config.value.hasAvatar ? avatar : undefined"
          :alt="avatarAlt || title || 'Notification avatar'"
          size="sm"
        />
      </slot>
    </div>

    <div class="v-notification-item__content">
      <div class="v-notification-item__header">
        <p
          v-if="title || $slots.title"
          class="v-notification-item__title"
          data-test-id="v-notification-title"
        >
          <slot name="title">{{ title }}</slot>
        </p>
        <div class="v-notification-item__meta">
          <time
            v-if="time || $slots.time"
            class="v-notification-item__time"
            data-test-id="v-notification-time"
          >
            <slot name="time">{{ time }}</slot>
          </time>
          <Transition name="v-notification-item-dot">
            <span
              v-if="vm.config.value.unread"
              class="v-notification-item__unread-dot"
              data-test-id="v-notification-unread-dot"
              aria-hidden="true"
            />
          </Transition>
        </div>
      </div>

      <p
        v-if="preview || $slots.preview"
        class="v-notification-item__preview"
        data-test-id="v-notification-preview"
      >
        <slot name="preview">{{ preview }}</slot>
      </p>

      <div
        v-if="(actions && actions.length) || $slots.actions"
        class="v-notification-item__inline-actions"
      >
        <slot name="actions">
          <VButton
            v-for="action in actions"
            :key="action.key ?? action.label"
            :variant="action.variant ?? 'ghost'"
            size="sm"
            :data-test-id="`v-notification-action-${action.key ?? action.label.toLowerCase().replace(/\s+/g, '-')}`"
            :disabled="vm.config.value.disabled"
            @click="vm.onAction($event, action.key ?? action.label)"
          >
            {{ action.label }}
          </VButton>
        </slot>
      </div>
    </div>

    <div class="v-notification-item__trailing">
      <VButton
        v-if="vm.config.value.dismissible"
        variant="icon"
        size="sm"
        data-test-id="v-notification-dismiss"
        :aria-label="dismissLabel"
        :disabled="vm.config.value.disabled"
        @click="vm.onDismiss"
      >
        <VIcon :icon="vm.config.value.closeIcon" size="sm" />
      </VButton>

      <VButton
        v-if="vm.config.value.showMenu"
        variant="icon"
        size="sm"
        data-test-id="v-notification-menu"
        :aria-label="menuLabel"
        :disabled="vm.config.value.disabled"
        @click="vm.onMenu"
      >
        <VIcon :icon="vm.config.value.menuIcon" size="sm" />
      </VButton>
    </div>

    <VSpinner
      v-if="vm.config.value.loading"
      class="v-notification-item__loader"
      size="xs"
      variant="circular"
      inherit-color
      label=""
      decorative
    />
  </div>
</template>
