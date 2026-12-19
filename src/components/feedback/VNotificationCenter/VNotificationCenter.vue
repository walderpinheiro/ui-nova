<script setup lang="ts">
import { VIcon } from '../../primitives/VIcon'
import VEmptyState from '../VEmptyState/VEmptyState.vue'
import { VButton } from '../../form/VButton'
import { VBadge } from '../VBadge'
import { VSearchField } from '../../form/VSearchField'
import { VSegmentedControl } from '../../navigation/VSegmentedControl'
import VNotificationItem from '../VNotificationItem/VNotificationItem.vue'
import { V_NOTIFICATION_IN_LIST } from '../VNotificationItem/useVNotificationItem'
import { provide } from 'vue'
import { useVNotificationCenter } from './useVNotificationCenter'
import type { VNotificationCenterEmit, VNotificationCenterProps } from './VNotificationCenter.types'
import { V_MOTION_DEFAULT } from '../../../motion/types'
import './VNotificationCenter.scss'

// os itens ficam dentro do role=list da central
provide(V_NOTIFICATION_IN_LIST, true)

const props = withDefaults(defineProps<VNotificationCenterProps>(), {
  size: 'md',
  variant: 'default',
  placement: 'bottom-end',
  activeTab: 'all',
  searchQuery: '',
  disabled: false,
  loading: false,
  notifications: () => [],
  motion: V_MOTION_DEFAULT,
})
const emit = defineEmits<VNotificationCenterEmit>()
const vm = useVNotificationCenter(props, emit)
</script>

<template>
  <div v-bind="vm.rootAttrs.value">
    <span
      :id="vm.liveId"
      class="v-notification-center__sr-only"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      {{ vm.liveMessage.value }}
    </span>

    <VButton
      v-if="vm.config.value.showTrigger"
      :ref="vm.setTriggerRef"
      variant="ghost"
      shape="default"
      v-bind="vm.triggerAttrs.value"
      :disabled="vm.config.value.disabled"
      @click="vm.toggleOpen"
    >
      <span class="v-notification-center__bell" data-test-id="v-notification-center-bell" aria-hidden="true">
        <VIcon :icon="vm.config.value.bellIcon" :size="size === 'sm' ? 'sm' : size === 'lg' ? 'lg' : 'md'" />
      </span>
      <span
        v-if="vm.isExpressive.value && vm.open.value"
        class="v-notification-center__trigger-label"
        data-test-id="v-notification-center-trigger-label"
      >
        {{ vm.config.value.expressiveLabel }}
      </span>
      <VBadge
        v-if="vm.config.value.unreadCount > 0"
        class="v-notification-center__badge"
        variant="danger"
        size="xs"
        data-test-id="v-notification-center-badge"
        aria-hidden="true"
      >
        {{ vm.config.value.unreadCount > 9 ? '9+' : vm.config.value.unreadCount }}
      </VBadge>
    </VButton>

    <component
      :is="vm.config.value.showPanelInline ? 'div' : 'Teleport'"
      :to="vm.config.value.showPanelInline ? undefined : 'body'"
    >
      <Transition
        :name="vm.config.value.showPanelInline ? undefined : 'v-notification-center'"
        appear
        @after-enter="vm.updatePosition"
      >
        <div
          v-if="vm.config.value.showPanelInline || vm.open.value"
          :ref="vm.panelRef"
          v-bind="vm.panelAttrs.value"
        >
          <header class="v-notification-center__header" data-test-id="v-notification-center-header">
            <h2 class="v-notification-center__title">{{ vm.config.value.headerTitle }}</h2>
            <div class="v-notification-center__header-actions">
              <VButton
                variant="ghost"
                size="sm"
                class="v-notification-center__mark-all"
                data-test-id="v-notification-center-mark-all"
                :disabled="vm.config.value.disabled || vm.config.value.unreadCount === 0"
                @click="vm.onMarkAllRead"
              >
                {{ vm.config.value.markAllLabel }}
              </VButton>
              <VButton
                variant="icon"
                size="sm"
                class="v-notification-center__menu"
                data-test-id="v-notification-center-menu"
                aria-label="Notification center options"
                :disabled="vm.config.value.disabled"
              >
                <VIcon :icon="vm.config.value.menuIcon" size="sm" />
              </VButton>
              <VButton
                v-if="!vm.config.value.showPanelInline"
                variant="icon"
                size="sm"
                class="v-notification-center__close"
                data-test-id="v-notification-center-close"
                :aria-label="vm.config.value.closeLabel"
                @click="vm.closePanel"
              >
                <VIcon :icon="vm.config.value.closeIcon" size="sm" />
              </VButton>
            </div>
          </header>

          <div
            v-if="vm.config.value.variant === 'grouped' || vm.config.value.variant === 'default' || vm.config.value.isDrawer"
            class="v-notification-center__tabs"
          >
            <VSegmentedControl
              :model-value="vm.config.value.activeTab"
              :options="vm.tabOptions.value"
              :disabled="vm.config.value.disabled"
              size="sm"
              full-width
              aria-label="Notification filters"
              @update:model-value="(value: string) => vm.onTabClick(value as typeof vm.config.value.activeTab)"
            />
          </div>

          <div class="v-notification-center__search">
            <VSearchField
              :model-value="vm.config.value.searchQuery"
              label="Search notifications"
              aria-label="Search notifications"
              placeholder="Search notifications…"
              input-test-id="v-notification-center-search"
              size="sm"
              :disabled="vm.config.value.disabled"
              @update:model-value="(value: string) => vm.onSearchValue(value)"
            />
          </div>

          <div
            v-if="vm.config.value.loading"
            class="v-notification-center__loading"
            data-test-id="v-notification-center-loading"
            role="status"
            aria-live="polite"
            aria-label="Loading notifications"
          >
            <span class="v-notification-center__skeleton" />
            <span class="v-notification-center__skeleton" />
            <span class="v-notification-center__skeleton" />
          </div>

          <div
            v-else-if="vm.filteredNotifications.value.length === 0"
            class="v-notification-center__empty"
            data-test-id="v-notification-center-empty"
          >
            <VEmptyState
              variant="notifications"
              :title="vm.config.value.emptyLabel"
              :show-illustration="false"
              compact
            />
          </div>

          <div
            v-else
            class="v-notification-center__list"
            role="list"
            aria-label="Notifications"
          >
            <template v-if="vm.config.value.variant === 'grouped' || vm.config.value.isDrawer">
              <section
                v-for="[group, items] in vm.groupedNotifications.value"
                :key="group"
                class="v-notification-center__group"
                :data-test-id="`v-notification-center-group-${group}`"
              >
                <h3 class="v-notification-center__group-title">{{ group }}</h3>
                <VNotificationItem
                  v-for="item in items"
                  :key="item.id"
                  size="sm"
                  :title="item.title"
                  :preview="item.preview"
                  :time="item.time"
                  :unread="item.unread"
                  :variant="item.variant"
                  :avatar="item.avatar"
                  :avatar-alt="item.avatarAlt"
                  :show-menu="true"
                  :data-test-id="`v-notification-center-item-${item.id}`"
                  @click="vm.onItemClick(item.id)"
                />
              </section>
            </template>

            <TransitionGroup v-else name="v-notification-center-item">
              <VNotificationItem
                v-for="item in vm.filteredNotifications.value"
                :key="item.id"
                size="sm"
                :title="item.title"
                :preview="item.preview"
                :time="item.time"
                :unread="item.unread"
                :variant="item.variant"
                :avatar="item.avatar"
                :avatar-alt="item.avatarAlt"
                :show-menu="true"
                :data-test-id="`v-notification-center-item-${item.id}`"
                @click="vm.onItemClick(item.id)"
              />
            </TransitionGroup>
          </div>

          <footer class="v-notification-center__footer">
            <VButton
              variant="ghost"
              size="sm"
              class="v-notification-center__view-all"
              data-test-id="v-notification-center-view-all"
              :disabled="vm.config.value.disabled"
              @click="vm.onViewAll"
            >
              {{ vm.config.value.viewAllLabel }} →
            </VButton>
          </footer>
        </div>
      </Transition>
    </component>
  </div>
</template>
