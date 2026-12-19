<script setup lang="ts">


import { provide, ref, useSlots, watch } from 'vue'

import VSidebarNode from './VSidebarNode.vue'

import { VSIDEBAR_CONTEXT } from './sidebarContext'

import { VIcon } from '../../primitives/VIcon'
import VButton from '../../form/VButton/VButton.vue'
import VSearchField from '../../form/VSearchField/VSearchField.vue'

import { SIDEBAR_UI_ICONS } from './mountVSidebar'

import { useVSidebar } from './useVSidebar'

import type { VSidebarEmits, VSidebarProps } from './VSidebar.types'
import './VSidebar.scss'



const props = withDefaults(defineProps<VSidebarProps>(), {

  // Booleanos sem padrão viram `false` no Vue: `collapsed` ausente escondia um `v-model` que começava true.
  collapsed: undefined,

  modelValue: undefined,

  size: 'md',

  variant: 'default',

  disabled: false,

  showSearch: true,

  showBrand: true,

  showFooter: true,

  showCollapseToggle: true,

  brandName: 'VueUI Nova',

  searchPlaceholder: 'Search…',

  searchShortcut: '⌘K',

  userName: 'Alex Chen',

  userEmail: 'alex@nova.dev',

  userAvatar: 'AC',

  heading: '',

  position: '',

  locked: false,

  accordion: true,

  accordionGroups: false,

  filterOnSearch: true,
  groupChevron: 'end',
  groupChevronOpen: 'down',
  chevron: 'rotate',
  groupDividers: false,

})

const emit = defineEmits<VSidebarEmits>()

const vm = useVSidebar(props, (event, ...args) => {

  const handler = emit as (name: keyof VSidebarEmits, ...payload: unknown[]) => void

  handler(event, ...args)

})


const slots = useSlots()

// The icons-rail island animates only when re-expanding from collapsed, never on first mount.
const islandEntering = ref(false)
// Reabrindo a barra: os textos entram por opacidade enquanto a largura cresce (só ao expandir).
const expanding = ref(false)
watch(vm.collapsed, (next, prev) => {
  if (prev && !next && props.variant === 'icons') islandEntering.value = true
  expanding.value = prev && !next && props.variant !== 'icons' && props.variant !== 'floating'
})
function onRevealEnd(event: AnimationEvent) {
  if (event.animationName === 'v-sidebar-reveal') expanding.value = false
}

const navRef = vm.navRef

provide(VSIDEBAR_CONTEXT, { ...vm, slots })

</script>



<template>

  <aside
    v-bind="vm.rootAttrs.value"
    :data-expanding="expanding ? 'true' : undefined"
    @animationend="onRevealEnd"
  >

    <header
      v-if="$slots.header"
      class="v-sidebar__header-slot"
      data-test-id="v-sidebar-header"
    >
      <slot name="header" :collapsed="vm.collapsed.value" :toggle="vm.toggleCollapsed" />
    </header>

    <header
      v-else-if="showBrand"
      class="v-sidebar__brand"
      data-test-id="v-sidebar-brand"
      @click="variant === 'floating' && vm.collapsed.value ? vm.toggleCollapsed() : undefined"
    >

      <!-- Floating + recolhido: a marca vira o botão de expandir (VButton, foco e Enter nativos). -->
      <VButton
        v-if="variant === 'floating' && vm.collapsed.value"
        variant="ghost"
        size="sm"
        class="v-sidebar__brand-expand"
        data-test-id="v-sidebar-brand-expand"
        aria-label="Expand sidebar"
        :disabled="vm.config.value.disabled || undefined"
        @click.stop="vm.toggleCollapsed()"
      >
        <template #icon>
          <VIcon :icon="vm.config.value.brandIconData" size="sm" aria-hidden="true" />
        </template>
      </VButton>
      <span v-else-if="variant === 'floating'" class="v-sidebar__brand-mark" aria-hidden="true">
        <VIcon :icon="vm.config.value.brandIconData" size="sm" />
      </span>
      <VIcon
        v-else
        :icon="vm.config.value.brandIconData"
        size="sm"
        class="v-sidebar__brand-icon"
      />

      <span v-if="variant === 'floating' || heading || position" class="v-sidebar__identity" data-test-id="v-sidebar-identity">
        <span class="v-sidebar__heading-label" data-test-id="v-sidebar-heading">{{ heading || brandName }}</span>
        <span v-if="position" class="v-sidebar__position" data-test-id="v-sidebar-position">{{ position }}</span>
      </span>
      <span v-else-if="vm.labelsVisible.value" class="v-sidebar__brand-name">{{ brandName }}</span>

      <span v-if="variant === 'floating' || (showCollapseToggle && variant !== 'icons' && !vm.collapsed.value)" class="v-sidebar__brand-actions">
        <VButton
          v-if="variant === 'floating'"
          variant="ghost"
          size="sm"
          class="v-sidebar__lock"
          data-test-id="v-sidebar-lock"
          :aria-pressed="vm.locked.value"
          :aria-label="vm.locked.value ? 'Desafixar sidebar' : 'Bloquear sidebar'"
          :disabled="vm.config.value.disabled || undefined"
          @click.stop="vm.toggleLocked()"
        >
          <template #icon>
            <VIcon :icon="SIDEBAR_UI_ICONS.panelLeft" size="sm" aria-hidden="true" />
          </template>
        </VButton>
        <VButton
          v-if="showCollapseToggle || variant === 'floating'"
          variant="ghost"
          size="sm"
          class="v-sidebar__collapse-toggle v-sidebar__collapse-toggle--inline"
          data-test-id="v-sidebar-collapse-toggle"
          :aria-label="vm.collapsed.value ? 'Expand sidebar' : 'Collapse sidebar'"
          :aria-expanded="!vm.collapsed.value"
          :disabled="vm.config.value.disabled || undefined"
          @click.stop="vm.toggleCollapsed()"
        >
          <template #icon>
            <VIcon :icon="variant === 'floating' ? (vm.collapsed.value ? SIDEBAR_UI_ICONS.chevronDown : SIDEBAR_UI_ICONS.chevronUp) : SIDEBAR_UI_ICONS.collapse" size="sm" aria-hidden="true" />
          </template>
        </VButton>
      </span>

    </header>



    <div v-if="actionLabel" class="v-sidebar__action" data-test-id="v-sidebar-action">
      <VButton
        variant="primary"
        size="sm"
        class="v-sidebar__action-button"
        :class="{ 'v-sidebar__action-button--rail': !vm.labelsVisible.value }"
        data-test-id="v-sidebar-action-button"
        :aria-label="vm.labelsVisible.value ? undefined : actionLabel"
        :title="vm.labelsVisible.value ? undefined : actionLabel"
        :disabled="vm.config.value.disabled || undefined"
        @click="emit('action')"
      >
        <template #icon>
          <VIcon :icon="vm.config.value.actionIconData" size="sm" aria-hidden="true" />
        </template>
        <template v-if="vm.labelsVisible.value" #default>
          <span class="v-sidebar__action-label">{{ actionLabel }}</span>
          <kbd v-if="actionShortcut" class="v-sidebar__action-shortcut">{{ actionShortcut }}</kbd>
        </template>
      </VButton>
    </div>

    <div
      v-if="showSearch"
      class="v-sidebar__search"
      data-test-id="v-sidebar-search"
      :class="{ 'v-sidebar__search--collapsed': !vm.labelsVisible.value }"
    >
      <VSearchField
        v-if="vm.labelsVisible.value"
        class="v-sidebar__search-field"
        input-test-id="v-sidebar-search-field"
        clear-test-id="v-sidebar-search-clear"
        shortcut-test-id="v-sidebar-search-shortcut"
        size="sm"
        :model-value="vm.searchQuery.value"
        :placeholder="searchPlaceholder"
        :ariaLabel="searchPlaceholder"
        :disabled="vm.config.value.disabled || undefined"
        :clearable="true"
        clear-label="Clear search"
        :shortcut="Boolean(searchShortcut) && !vm.searchQuery.value"
        :shortcut-keys="searchShortcut"
        @update:model-value="vm.onSearchChange"
        @clear="vm.clearSearch()"
      />
      <VButton
        v-else
        variant="ghost"
        size="sm"
        class="v-sidebar__search-icon-button"
        data-test-id="v-sidebar-search-icon"
        :aria-label="searchPlaceholder"
        :title="searchPlaceholder"
        :disabled="vm.config.value.disabled || variant === 'icons' || undefined"
        @click="vm.setCollapsed(false)"
      >
        <template #icon>
          <VIcon :icon="SIDEBAR_UI_ICONS.search" size="sm" aria-hidden="true" />
        </template>
      </VButton>
    </div>

    <div v-if="$slots['before-nav']" class="v-sidebar__before-nav" data-test-id="v-sidebar-before-nav">
      <slot name="before-nav" />
    </div>

    <nav
      ref="navRef"
      class="v-sidebar__nav"
      :class="{ 'v-sidebar__nav--island-enter': islandEntering }"
      data-test-id="v-sidebar-nav"
      aria-label="Main navigation"
      v-bind="vm.navAttrs.value"
      @scroll.passive="vm.onNavScroll"
      @animationend="islandEntering = false"
    >
      <ul class="v-sidebar__list" role="list">
        <VSidebarNode v-for="node in vm.visibleItems.value" :key="node.value" :node="node" />
        <li v-if="vm.showEmpty.value" class="v-sidebar__empty" role="status" data-test-id="v-sidebar-empty">
          No results
        </li>
      </ul>
    </nav>

    <div v-if="$slots['after-nav']" class="v-sidebar__after-nav" data-test-id="v-sidebar-after-nav">
      <slot name="after-nav" />
    </div>

    <VButton

      v-if="showCollapseToggle && (variant === 'icons' || (variant !== 'floating' && vm.collapsed.value))"

      variant="ghost"
      size="sm"

      class="v-sidebar__collapse-toggle"

      data-test-id="v-sidebar-collapse-toggle"

      :aria-label="vm.collapsed.value ? 'Expand sidebar' : 'Collapse sidebar'"

      :aria-expanded="!vm.collapsed.value"

      :disabled="vm.config.value.disabled || undefined"

      @click="vm.toggleCollapsed()"

    >

      <template #icon>
        <VIcon

          :icon="vm.collapsed.value ? SIDEBAR_UI_ICONS.expand : SIDEBAR_UI_ICONS.collapse"

          size="sm"

          aria-hidden="true"

        />
      </template>

    </VButton>



    <footer v-if="showFooter" class="v-sidebar__user" data-test-id="v-sidebar-user-area">

      <slot name="footer" :collapsed="vm.collapsed.value">

        <div class="v-sidebar__user-default">

          <span class="v-sidebar__user-avatar" data-test-id="v-sidebar-user-avatar" aria-hidden="true">{{ userAvatar }}</span>

          <span v-if="vm.labelsVisible.value" class="v-sidebar__user-meta">

            <span class="v-sidebar__user-name">{{ userName }}</span>

            <span class="v-sidebar__user-email">{{ userEmail }}</span>

          </span>

          <VButton

            v-if="vm.labelsVisible.value"

            variant="ghost"
            size="sm"

            class="v-sidebar__user-menu-trigger"

            data-test-id="v-sidebar-user-menu-trigger"

            aria-label="User menu"

            :disabled="vm.config.value.disabled || undefined"

          >

            <template #icon>
              <VIcon :icon="SIDEBAR_UI_ICONS.moreHorizontal" size="sm" aria-hidden="true" />
            </template>

          </VButton>

        </div>

      </slot>

    </footer>

  </aside>

</template>

