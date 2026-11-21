<script setup lang="ts">
import './VThumbnailGrid.scss'
import { ref } from 'vue'
import { VButton } from '../../form/VButton'
import { VIcon } from '../../primitives/VIcon'
import { resolveFileVisual, resolveThumbnailKind, THUMBNAIL_GRID_UI_ICONS } from './mountVThumbnailGrid'
import { useVThumbnailGrid } from './useVThumbnailGrid'
import type { VThumbnailAction, VThumbnailGridEmits, VThumbnailGridProps, VThumbnailItem } from './VThumbnailGrid.types'

const props = withDefaults(defineProps<VThumbnailGridProps>(), {
  size: 'md',
  variant: 'gallery',
  actions: false,
  emptyLabel: 'Nenhum arquivo por aqui.',
})

const emit = defineEmits<VThumbnailGridEmits>()
const rootEl = ref<HTMLElement | null>(null)
const vm = useVThumbnailGrid(props, emit, rootEl)

const ACTIONS: { action: VThumbnailAction; label: string }[] = [
  { action: 'view', label: 'Visualizar' },
  { action: 'download', label: 'Baixar' },
  { action: 'more', label: 'Mais ações' },
]

const kind = (item: VThumbnailItem) => resolveThumbnailKind(item)
const file = (item: VThumbnailItem) => resolveFileVisual(item)
</script>

<template>
  <div ref="rootEl" v-bind="vm.rootAttrs.value">
    <div v-if="vm.config.value.items.length" v-bind="vm.listAttrs.value">
    <div
      v-for="(item, i) in vm.config.value.items"
      :key="item.id"
      class="v-thumbnail"
      :class="{
        'v-thumbnail--selected': vm.selected.value.has(item.id),
        'v-thumbnail--loading': item.loading,
        'v-thumbnail--disabled': item.disabled,
      }"
      role="listitem"
      :aria-busy="item.loading ? true : undefined"
      :data-test-id="`v-thumbnail-${item.id}`"
      :data-kind="kind(item)"
    >
      <!--
        Miniatura: <button> nativo de propósito (como as miniaturas do VImageGallery). O conteúdo é a
        própria pré-visualização com legenda; a semântica nativa garante foco, Enter/Espaço e disabled.
        As ações rápidas ficam FORA do botão (irmãs), para não aninhar controles interativos.
      -->
      <button
        type="button"
        class="v-thumbnail__main"
        data-test-id="v-thumbnail"
        :tabindex="i === vm.activeIndex.value ? 0 : -1"
        :disabled="item.disabled || item.loading"
        :aria-pressed="vm.config.value.selection !== 'none' ? vm.selected.value.has(item.id) : undefined"
        @click="vm.activate(item, i)"
        @keydown="vm.onKeydown($event, i)"
        @focus="vm.activeIndex.value = i"
      >
        <span class="v-thumbnail__preview" data-test-id="v-thumbnail-preview" :data-tone="kind(item) === 'file' ? file(item).tone : undefined">
          <slot name="preview" :item="item">
            <span v-if="item.loading" class="v-thumbnail__skeleton" aria-hidden="true"><VIcon :icon="THUMBNAIL_GRID_UI_ICONS.image" size="md" /></span>
            <template v-else-if="kind(item) !== 'file' && item.src">
              <img
                class="v-thumbnail__img"
                :class="{ 'is-loaded': vm.loaded.value[item.id] }"
                :src="item.src"
                :alt="item.alt ?? ''"
                loading="lazy"
                decoding="async"
                @load="vm.onImageLoad(item.id)"
              />
              <span v-if="kind(item) === 'video'" class="v-thumbnail__play" aria-hidden="true"><VIcon :icon="THUMBNAIL_GRID_UI_ICONS.play" size="sm" /></span>
            </template>
            <span v-else class="v-thumbnail__file" aria-hidden="true">
              <VIcon :icon="file(item).icon" size="lg" />
              <span v-if="file(item).ext" class="v-thumbnail__ext">{{ file(item).ext }}</span>
            </span>
          </slot>
          <span v-if="vm.selected.value.has(item.id)" class="v-thumbnail__check" data-test-id="v-thumbnail-selection" aria-hidden="true">
            <VIcon :icon="THUMBNAIL_GRID_UI_ICONS.check" size="sm" />
          </span>
        </span>
        <span class="v-thumbnail__caption">
          <span class="v-thumbnail__label" data-test-id="v-thumbnail-label">{{ item.label }}</span>
          <span v-if="item.meta" class="v-thumbnail__meta" data-test-id="v-thumbnail-meta">{{ item.meta }}</span>
        </span>
      </button>
      <div v-if="actions && !item.loading && !item.disabled" class="v-thumbnail__overlay" data-test-id="v-thumbnail-overlay">
        <VButton
          v-for="a in ACTIONS"
          :key="a.action"
          variant="icon"
          size="sm"
          class="v-thumbnail__action"
          :data-test-id="`v-thumbnail-action-${a.action}`"
          :aria-label="`${a.label} ${item.label}`"
          :tabindex="i === vm.activeIndex.value ? 0 : -1"
          @click="emit('action', { item, action: a.action })"
        >
          <template #icon><VIcon :icon="THUMBNAIL_GRID_UI_ICONS[a.action]" size="sm" /></template>
        </VButton>
      </div>
    </div>
    </div>
    <p v-else class="v-thumbnail-grid__empty" data-test-id="v-thumbnail-grid-empty">
      <slot name="empty">{{ emptyLabel }}</slot>
    </p>
    <span class="v-thumbnail-grid__live" aria-live="polite" data-test-id="v-thumbnail-grid-live">{{ vm.announcement.value }}</span>
  </div>
</template>
