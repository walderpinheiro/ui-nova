<script setup lang="ts">
import './VDashboardColumn.scss'
import { computed } from 'vue'
import { VButton } from '../../form/VButton'
import { VIcon } from '../../primitives/VIcon'
import { DASHBOARD_COLUMN_UI_ICONS } from './mountVDashboardColumn'
import { useVDashboardColumn } from './useVDashboardColumn'
import type { VDashboardColumnEmits, VDashboardColumnProps } from './VDashboardColumn.types'

const props = withDefaults(defineProps<VDashboardColumnProps>(), {
  variant: 'fixed',
  size: 'medium',
  minWidth: 200,
  maxWidth: 560,
  resizable: false,
  collapsed: false,
  stickyTop: 0,
  draggable: false,
  menu: false,
  droppable: false,
  dropTarget: false,
  dropLabel: 'Solte o widget aqui',
  addLabel: 'Adicionar widget',
  selected: false,
  disabled: false,
})

const emit = defineEmits<VDashboardColumnEmits>()
const vm = useVDashboardColumn(props, emit)
const isCollapsible = computed(() => props.variant === 'collapsible')
const collapsed = computed(() => vm.config.value.collapsed)
</script>

<template>
  <section
    v-bind="vm.rootAttrs.value"
    @dragenter="vm.onDragEnter"
    @dragover="vm.onDragOver"
    @dragleave="vm.onDragLeave"
    @drop="vm.onDrop"
  >
    <header v-if="title || icon || $slots.header || isCollapsible || menu || draggable" class="v-dashboard-column__header" data-test-id="v-dashboard-column-header">
      <VButton
        v-if="draggable && !collapsed"
        variant="icon"
        size="sm"
        class="v-dashboard-column__drag-handle"
        data-test-id="v-dashboard-column-drag-handle"
        :aria-label="title ? `Mover coluna ${title}` : 'Mover coluna'"
        :disabled="disabled"
      >
        <template #icon><VIcon :icon="DASHBOARD_COLUMN_UI_ICONS.grip" size="sm" /></template>
      </VButton>
      <span v-if="icon" class="v-dashboard-column__icon" aria-hidden="true"><VIcon :icon="icon" size="sm" /></span>
      <slot name="header">
        <h3 v-if="title" :id="vm.titleId" class="v-dashboard-column__title" data-test-id="v-dashboard-column-title">{{ title }}</h3>
      </slot>
      <div v-if="!collapsed && ($slots['header-actions'] || menu)" class="v-dashboard-column__header-actions">
        <slot name="header-actions" />
        <VButton
          v-if="menu"
          variant="icon"
          size="sm"
          data-test-id="v-dashboard-column-menu"
          :aria-label="title ? `Mais ações de ${title}` : 'Mais ações'"
          :disabled="disabled"
          @click="emit('menu', $event)"
        >
          <template #icon><VIcon :icon="DASHBOARD_COLUMN_UI_ICONS.more" size="sm" /></template>
        </VButton>
      </div>
      <VButton
        v-if="isCollapsible"
        variant="icon"
        size="sm"
        class="v-dashboard-column__collapse"
        data-test-id="v-dashboard-column-collapse"
        :aria-label="collapsed ? (title ? `Expandir ${title}` : 'Expandir coluna') : (title ? `Recolher ${title}` : 'Recolher coluna')"
        :aria-expanded="String(!collapsed)"
        :aria-controls="vm.bodyId"
        :disabled="disabled"
        @click="vm.toggleCollapsed()"
      >
        <template #icon><VIcon :icon="collapsed ? DASHBOARD_COLUMN_UI_ICONS.expand : DASHBOARD_COLUMN_UI_ICONS.collapse" size="sm" /></template>
      </VButton>
    </header>

    <div v-show="!collapsed" :id="vm.bodyId" class="v-dashboard-column__stack" data-test-id="v-dashboard-column-stack">
      <slot />
      <div v-if="vm.showDropZone.value" class="v-dashboard-column__drop-zone" data-test-id="v-dashboard-column-drop-zone">
        <VButton
          v-if="addLabel"
          variant="icon"
          size="sm"
          class="v-dashboard-column__drop-add"
          data-test-id="v-dashboard-column-add"
          :aria-label="addLabel"
          @click="emit('add')"
        >
          <template #icon><VIcon :icon="DASHBOARD_COLUMN_UI_ICONS.add" size="sm" /></template>
        </VButton>
        <span class="v-dashboard-column__drop-label">{{ dropLabel }}</span>
      </div>
      <slot name="footer" />
    </div>

    <span
      v-if="resizable && !collapsed && variant !== 'fluid'"
      class="v-dashboard-column__resize-handle"
      data-test-id="v-dashboard-column-resize-handle"
      role="separator"
      aria-orientation="vertical"
      :aria-label="title ? `Redimensionar ${title}` : 'Redimensionar coluna'"
      :aria-valuenow="vm.width.value"
      :aria-valuemin="vm.config.value.minWidth"
      :aria-valuemax="vm.config.value.maxWidth"
      :tabindex="disabled ? -1 : 0"
      @pointerdown="vm.onResizeStart"
      @pointermove="vm.onResizeMove"
      @pointerup="vm.onResizeEnd"
      @pointercancel="vm.onResizeEnd"
      @keydown="vm.onResizeKeydown"
    />
    <span class="v-dashboard-column__live" aria-live="polite" data-test-id="v-dashboard-column-live">{{ vm.announcement.value }}</span>
  </section>
</template>
