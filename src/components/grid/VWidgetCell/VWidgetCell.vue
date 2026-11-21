<script setup lang="ts">
import './VWidgetCell.scss'
import { computed, useSlots } from 'vue'
import { VButton } from '../../form/VButton'
import { VSpinner } from '../../feedback/VSpinner'
import { VIcon } from '../../primitives/VIcon'
import { WIDGET_CELL_UI_ICONS } from './mountVWidgetCell'
import { useVWidgetCell } from './useVWidgetCell'
import type { VWidgetCellEmits, VWidgetCellProps } from './VWidgetCell.types'

const props = withDefaults(defineProps<VWidgetCellProps>(), {
  variant: 'stat',
  size: 'medium',
  stretch: false,
  draggable: false,
  menu: false,
  closable: false,
  selectable: false,
  selected: false,
  loading: false,
  disabled: false,
})

const emit = defineEmits<VWidgetCellEmits>()
const slots = useSlots()
const vm = useVWidgetCell(props, (selected) => emit('update:selected', selected))
const isPlaceholder = computed(() => props.variant === 'placeholder')
const hasHeader = computed(() => !isPlaceholder.value && Boolean(props.title || props.subtitle || props.icon || slots.header || props.menu || props.closable || props.draggable || props.selectable))
const hasFooter = computed(() => !isPlaceholder.value && Boolean(props.footerLabel || props.updatedLabel || slots.footer))
const label = computed(() => props.title || props.ariaLabel || 'widget')
</script>

<template>
  <article v-bind="vm.rootAttrs.value" @click="vm.onSurfaceClick">
    <header v-if="hasHeader" class="v-widget-cell__header" data-test-id="v-widget-cell-header">
      <VButton
        v-if="draggable"
        variant="icon"
        size="sm"
        class="v-widget-cell__drag-handle"
        data-test-id="v-widget-cell-drag-handle"
        :aria-label="`Mover ${label}`"
        :disabled="disabled"
      >
        <template #icon><VIcon :icon="WIDGET_CELL_UI_ICONS.grip" size="sm" /></template>
      </VButton>
      <span v-if="icon" class="v-widget-cell__icon" data-test-id="v-widget-cell-icon" aria-hidden="true"><VIcon :icon="icon" size="sm" /></span>
      <div class="v-widget-cell__heading">
        <slot name="header">
          <h3 v-if="title" :id="vm.titleId" class="v-widget-cell__title" data-test-id="v-widget-cell-title">{{ title }}</h3>
          <p v-if="subtitle" class="v-widget-cell__subtitle" data-test-id="v-widget-cell-subtitle">{{ subtitle }}</p>
        </slot>
      </div>
      <div class="v-widget-cell__actions">
        <slot name="actions" />
        <VButton
          v-if="selectable"
          variant="icon"
          size="sm"
          class="v-widget-cell__select"
          data-test-id="v-widget-cell-select"
          :aria-label="`Selecionar ${label}`"
          :aria-pressed="String(selected)"
          :disabled="disabled || loading"
          @click="vm.toggle()"
        >
          <template #icon><VIcon :icon="WIDGET_CELL_UI_ICONS.check" size="sm" /></template>
        </VButton>
        <VButton v-if="menu" variant="icon" size="sm" data-test-id="v-widget-cell-menu" :aria-label="`Mais ações de ${label}`" :disabled="disabled" @click="emit('menu', $event)">
          <template #icon><VIcon :icon="WIDGET_CELL_UI_ICONS.more" size="sm" /></template>
        </VButton>
        <VButton v-if="closable" variant="icon" size="sm" data-test-id="v-widget-cell-close" :aria-label="`Fechar ${label}`" :disabled="disabled" @click="emit('close')">
          <template #icon><VIcon :icon="WIDGET_CELL_UI_ICONS.close" size="sm" /></template>
        </VButton>
      </div>
    </header>

    <div class="v-widget-cell__content" data-test-id="v-widget-cell-content">
      <template v-if="isPlaceholder">
        <VButton variant="ghost" class="v-widget-cell__add" data-test-id="v-widget-cell-add" :disabled="disabled" @click="emit('add')">
          <span class="v-widget-cell__add-icon" aria-hidden="true"><VIcon :icon="WIDGET_CELL_UI_ICONS.add" size="md" /></span>
          <span class="v-widget-cell__add-label">{{ actionLabel || title || 'Adicionar widget' }}</span>
          <span v-if="description" class="v-widget-cell__add-description">{{ description }}</span>
        </VButton>
      </template>
      <template v-else>
        <div v-if="variant === 'stat' && value !== undefined" class="v-widget-cell__stat">
          <span class="v-widget-cell__value" data-test-id="v-widget-cell-value">{{ value }}</span>
          <span v-if="delta !== undefined" class="v-widget-cell__delta" :data-trend="vm.config.value.trend" data-test-id="v-widget-cell-delta">
            <VIcon v-if="vm.config.value.trend !== 'neutral'" :icon="vm.config.value.trend === 'down' ? WIDGET_CELL_UI_ICONS.down : WIDGET_CELL_UI_ICONS.up" size="sm" />
            {{ delta }}
          </span>
          <span v-if="deltaCaption" class="v-widget-cell__delta-caption">{{ deltaCaption }}</span>
        </div>
        <ol v-if="variant === 'list' && items?.length" class="v-widget-cell__list" data-test-id="v-widget-cell-list">
          <li v-for="(item, i) in items" :key="i" class="v-widget-cell__list-item">
            <span class="v-widget-cell__list-label">{{ item.label }}</span>
            <span v-if="item.value !== undefined" class="v-widget-cell__list-value">{{ item.value }}</span>
          </li>
        </ol>
        <p v-if="variant === 'action' && description" class="v-widget-cell__description">{{ description }}</p>
        <slot />
        <div v-if="variant === 'action' && actionLabel" class="v-widget-cell__cta">
          <VButton size="sm" data-test-id="v-widget-cell-cta" :disabled="disabled" @click="emit('action')">
            {{ actionLabel }}
            <template #icon-end><VIcon :icon="WIDGET_CELL_UI_ICONS.arrow" size="sm" /></template>
          </VButton>
        </div>
      </template>
      <div v-if="loading" class="v-widget-cell__loading" data-test-id="v-widget-cell-loading">
        <VSpinner size="md" label="" :aria-label="`Carregando ${label}`" />
      </div>
    </div>

    <footer v-if="hasFooter" class="v-widget-cell__footer" data-test-id="v-widget-cell-footer">
      <slot name="footer">
        <a v-if="footerLabel && footerHref" :href="footerHref" class="v-widget-cell__footer-link" data-test-id="v-widget-cell-footer-link">
          {{ footerLabel }} <VIcon :icon="WIDGET_CELL_UI_ICONS.arrow" size="sm" />
        </a>
        <VButton v-else-if="footerLabel" variant="ghost" size="sm" class="v-widget-cell__footer-button" data-test-id="v-widget-cell-footer-link" :disabled="disabled" @click="emit('footer')">
          {{ footerLabel }}
          <template #icon-end><VIcon :icon="WIDGET_CELL_UI_ICONS.arrow" size="sm" /></template>
        </VButton>
        <span v-if="updatedLabel" class="v-widget-cell__updated" data-test-id="v-widget-cell-updated">{{ updatedLabel }}</span>
      </slot>
    </footer>
  </article>
</template>
