<script setup lang="ts">
import { VIcon } from '../../primitives/VIcon'
import { VButton } from '../../form/VButton'
import { VSearchField } from '../../form/VSearchField'
import { VAvatar } from '../../images/VAvatar'
import { VNavItem } from '../../navigation/VNavItem'
import { VTopBar } from '../../navigation/VTopBar'
import { VKbd } from '../../primitives/VKbd'
import { APP_SHELL_UI_ICONS, resolveQuickActionIcon } from './mountVAppShell'
import { useVAppShell } from './useVAppShell'
import type { VAppShellEmits, VAppShellProps } from './VAppShell.types'
import './VAppShell.scss'

const props = withDefaults(defineProps<VAppShellProps>(), {
  variant: 'dashboard',
  layoutMode: 'desktop',
  sidebarCollapsed: false,
  utilityOpen: true,
  showUtility: true,
  showBuiltInTopBar: true,
})

const emit = defineEmits<VAppShellEmits>()
const vm = useVAppShell(props, (event, ...args) => {
  const handler = emit as (name: keyof VAppShellEmits, ...payload: unknown[]) => void
  handler(event, ...args)
})
</script>

<template>
  <div v-bind="vm.rootAttrs.value">
    <slot v-if="$slots.topbar" name="topbar" />
    <VTopBar
      v-else-if="showBuiltInTopBar"
      class="v-appshell__topbar"
      variant="app"
      sticky
      role="banner"
      data-test-id="v-appshell-topbar"
    >
      <template #leading>
        <div class="v-appshell__brand">
          <VIcon :icon="APP_SHELL_UI_ICONS.dashboard" size="sm" />
          <span>{{ vm.config.value.brandName }}</span>
        </div>
      </template>

      <div class="v-appshell__search" data-test-id="v-appshell-search">
        <VSearchField
          :model-value="vm.searchQuery.value"
          :placeholder="vm.config.value.searchPlaceholder"
          variant="shortcut"
          shortcut
          :shortcut-keys="vm.config.value.searchShortcut"
          aria-label="Search"
          @update:model-value="vm.setSearchQuery($event)"
          @focus="vm.searchFocused.value = true"
          @blur="vm.searchFocused.value = false"
        />
      </div>

      <template #actions>
        <div class="v-appshell__topbar-actions">
          <VButton variant="icon" size="sm" aria-label="Notifications">
            <VIcon :icon="APP_SHELL_UI_ICONS.bell" size="sm" />
          </VButton>
          <VButton variant="icon" size="sm" aria-label="Toggle theme">
            <VIcon :icon="APP_SHELL_UI_ICONS.sun" size="sm" />
          </VButton>
          <VAvatar
            :initials="vm.config.value.userAvatar"
            size="sm"
            aria-hidden="true"
          />
        </div>
      </template>
    </VTopBar>

    <div class="v-appshell__body">
      <aside
        class="v-appshell__sidebar"
        role="navigation"
        aria-label="Primary navigation"
        data-test-id="v-appshell-sidebar"
      >
        <slot name="sidebar">
          <nav class="v-appshell__sidebar-nav">
            <VNavItem
              v-for="item in vm.resolvedNavItems.value"
              :key="item.value"
              :label="item.label"
              :active="vm.activeItem.value === item.value"
              :collapsed="vm.collapsed.value"
              :disabled="item.disabled"
              :data-test-id="`v-appshell-nav-${item.value}`"
              @select="vm.selectNav(item.value)"
            >
              <template #icon>
                <VIcon v-if="item.iconData" :icon="item.iconData" size="sm" />
              </template>
            </VNavItem>
          </nav>
        </slot>
      </aside>

      <main class="v-appshell__main" role="main" data-test-id="v-appshell-content">
        <slot />
      </main>

      <Transition name="v-appshell-utility">
        <aside
          v-if="showUtility && (utilityOpen || $slots.utility)"
          class="v-appshell__utility"
          data-test-id="v-appshell-utility"
          aria-label="Utility panel"
        >
          <slot name="utility">
            <div class="v-appshell__utility-header">
              <h2 class="v-appshell__section-label v-appshell__utility-title">Quick actions</h2>
              <VButton
                variant="icon"
                size="sm"
                aria-label="Close utility panel"
                @click="vm.closeUtility()"
              >
                <VIcon :icon="APP_SHELL_UI_ICONS.close" size="sm" />
              </VButton>
            </div>

            <div class="v-appshell__quick-actions">
              <VButton
                v-for="action in vm.config.value.quickActions"
                :key="action.name"
                variant="ghost"
                size="sm"
                class="v-appshell__quick-action"
                :data-test-id="`v-appshell-quickaction-${action.name}`"
                @click="vm.onQuickAction(action.name)"
              >
                <VIcon :icon="resolveQuickActionIcon(action.icon)" size="sm" />
                {{ action.label }}
              </VButton>
            </div>

            <div class="v-appshell__shortcuts">
              <p class="v-appshell__section-label">Shortcuts</p>
              <VButton
                v-for="shortcut in vm.config.value.shortcuts"
                :key="shortcut.keys"
                variant="ghost"
                size="sm"
                class="v-appshell__shortcut"
                @click="vm.onShortcut(shortcut.keys)"
              >
                {{ shortcut.label }}
                <VKbd :keys="shortcut.keys" size="sm" class="v-appshell__shortcut-keys" />
              </VButton>
            </div>
          </slot>
        </aside>
      </Transition>
    </div>
  </div>
</template>
