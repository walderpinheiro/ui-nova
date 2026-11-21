<script setup lang="ts">
import './VCanvasGrid.scss'
import { ref, useId } from 'vue'
import { VButton } from '../../form/VButton'
import { VIcon } from '../../primitives/VIcon'
import { SNAP_HANDLES } from '../shared/snapUtils'
import { CANVAS_GRID_UI_ICONS } from './mountVCanvasGrid'
import { MINIMAP_SIZE, useVCanvasGrid } from './useVCanvasGrid'
import type { VCanvasGridEmits, VCanvasGridProps } from './VCanvasGrid.types'

const props = withDefaults(defineProps<VCanvasGridProps>(), {
  variant: 'lines',
  size: 'default',
  snap: true,
  showControls: true,
  showMinimap: true,
  showToolbar: true,
  minZoom: 0.25,
  maxZoom: 4,
  selected: null,
  height: 360,
  disabled: false,
})

const emit = defineEmits<VCanvasGridEmits>()
const rootEl = ref<HTMLElement | null>(null)
const viewportEl = ref<HTMLElement | null>(null)
const vm = useVCanvasGrid(props, emit, rootEl, viewportEl)
const hintId = `v-canvas-grid-hint-${useId()}`
</script>

<template>
  <div ref="rootEl" v-bind="vm.rootAttrs.value" @keydown="vm.onRootKeydown">
    <div
      ref="viewportEl"
      v-bind="vm.viewportAttrs.value"
      :aria-describedby="hintId"
      @pointerdown="vm.onViewportPointerDown"
      @pointermove="vm.onViewportPointerMove"
      @pointerup="vm.onViewportPointerUp"
      @pointercancel="vm.onViewportPointerUp"
      @wheel="vm.onWheel"
      @keydown="vm.onViewportKeydown"
      @keyup="vm.onViewportKeyup"
    >
      <div class="v-canvas-grid__world" :class="{ 'is-animating': vm.animating.value }" :style="vm.worldStyle.value">
        <div
          v-for="obj in vm.objects.value"
          :key="obj.id"
          v-bind="vm.objectAttrs(obj)"
          @pointerdown="vm.snap.onPointerDown($event, obj)"
          @pointermove="vm.snap.onPointerMove"
          @pointerup="vm.snap.onPointerUp"
          @pointercancel="vm.snap.onPointerUp"
          @keydown="vm.onObjectKeydown($event, obj)"
        >
          <slot name="object" :object="obj" :selected="selected === obj.id">
            <span class="v-canvas-grid__object-label">{{ obj.label ?? obj.id }}</span>
          </slot>
          <span v-if="selected === obj.id && !obj.disabled && !disabled" class="v-canvas-grid__selection" data-test-id="v-canvasgrid-selection" aria-hidden="true">
            <span
              v-for="hd in SNAP_HANDLES"
              :key="hd.id"
              class="v-canvas-grid__handle"
              :class="`v-canvas-grid__handle--${hd.id}`"
              @pointerdown="vm.snap.onPointerDown($event, obj, hd.dir)"
            />
          </span>
        </div>
        <span v-for="(x, i) in vm.snap.guides.value.v" :key="`v${i}`" class="v-canvas-grid__guide v-canvas-grid__guide--v" data-test-id="v-canvasgrid-guide" :style="{ transform: `translateX(${x}px)` }" />
        <span v-for="(y, i) in vm.snap.guides.value.h" :key="`h${i}`" class="v-canvas-grid__guide v-canvas-grid__guide--h" data-test-id="v-canvasgrid-guide" :style="{ transform: `translateY(${y}px)` }" />
      </div>
    </div>

    <div
      v-if="showToolbar && vm.selectedObject.value && vm.toolbarPos.value && !disabled && !vm.selectedObject.value.disabled"
      class="v-canvas-grid__toolbar"
      role="toolbar"
      :aria-label="`Ações de ${vm.selectedObject.value.label ?? vm.selectedObject.value.id}`"
      data-test-id="v-canvasgrid-toolbar"
      :style="{ left: `${vm.toolbarPos.value.left}px`, top: `${vm.toolbarPos.value.top}px` }"
    >
      <VButton variant="icon" size="sm" aria-label="Comentar" data-test-id="v-canvasgrid-toolbar-comment" @click="vm.commentSelected()">
        <template #icon><VIcon :icon="CANVAS_GRID_UI_ICONS.comment" size="sm" /></template>
      </VButton>
      <VButton variant="icon" size="sm" aria-label="Duplicar" data-test-id="v-canvasgrid-toolbar-duplicate" @click="vm.duplicateSelected()">
        <template #icon><VIcon :icon="CANVAS_GRID_UI_ICONS.duplicate" size="sm" /></template>
      </VButton>
      <VButton variant="icon" size="sm" aria-label="Excluir" data-test-id="v-canvasgrid-toolbar-delete" @click="vm.removeSelected()">
        <template #icon><VIcon :icon="CANVAS_GRID_UI_ICONS.delete" size="sm" /></template>
      </VButton>
    </div>

    <div v-if="showControls" class="v-canvas-grid__controls" role="group" aria-label="Controles do canvas">
      <div class="v-canvas-grid__zoom">
        <VButton variant="icon" size="sm" aria-label="Diminuir zoom" data-test-id="v-canvasgrid-zoom-out" :disabled="disabled || vm.zoom.value <= vm.config.value.minZoom" @click="vm.zoomOut()">
          <template #icon><VIcon :icon="CANVAS_GRID_UI_ICONS.zoomOut" size="sm" /></template>
        </VButton>
        <VButton variant="ghost" size="sm" class="v-canvas-grid__zoom-label" :aria-label="`Zoom ${Math.round(vm.zoom.value * 100)}%. Redefinir para 100%`" data-test-id="v-canvasgrid-zoom-label" :disabled="disabled" @click="vm.resetZoom()">
          {{ Math.round(vm.zoom.value * 100) }}%
        </VButton>
        <VButton variant="icon" size="sm" aria-label="Aumentar zoom" data-test-id="v-canvasgrid-zoom-in" :disabled="disabled || vm.zoom.value >= vm.config.value.maxZoom" @click="vm.zoomIn()">
          <template #icon><VIcon :icon="CANVAS_GRID_UI_ICONS.zoomIn" size="sm" /></template>
        </VButton>
      </div>
      <VButton
        variant="icon"
        size="sm"
        class="v-canvas-grid__pan"
        :class="{ 'is-active': vm.panMode.value }"
        aria-label="Mover a vista (mão)"
        :aria-pressed="String(vm.panMode.value)"
        data-test-id="v-canvasgrid-pan"
        :disabled="disabled"
        @click="vm.panMode.value = !vm.panMode.value"
      >
        <template #icon><VIcon :icon="CANVAS_GRID_UI_ICONS.pan" size="sm" /></template>
      </VButton>
      <VButton
        variant="icon"
        size="sm"
        :aria-label="vm.fullscreen.value ? 'Sair da tela cheia' : 'Tela cheia'"
        data-test-id="v-canvasgrid-fullscreen"
        @click="vm.toggleFullscreen()"
      >
        <template #icon><VIcon :icon="vm.fullscreen.value ? CANVAS_GRID_UI_ICONS.fullscreenExit : CANVAS_GRID_UI_ICONS.fullscreen" size="sm" /></template>
      </VButton>
    </div>

    <div
      v-if="showMinimap"
      class="v-canvas-grid__minimap"
      role="img"
      :aria-label="`Minimapa: ${vm.objects.value.length} objetos. Clique para centralizar a vista.`"
      data-test-id="v-canvasgrid-minimap"
      :style="{ width: `${MINIMAP_SIZE.w}px`, height: `${MINIMAP_SIZE.h}px` }"
      @pointerdown="vm.onMinimapPointerDown"
    >
      <svg :width="MINIMAP_SIZE.w" :height="MINIMAP_SIZE.h" :viewBox="`0 0 ${MINIMAP_SIZE.w} ${MINIMAP_SIZE.h}`" aria-hidden="true" focusable="false">
        <rect v-for="m in vm.minimap.value.items" :key="m.id" class="v-canvas-grid__minimap-item" :class="{ 'is-selected': m.id === selected }" :x="m.x" :y="m.y" :width="m.w" :height="m.h" rx="1.5" />
        <rect class="v-canvas-grid__minimap-view" :x="vm.minimap.value.view.x" :y="vm.minimap.value.view.y" :width="vm.minimap.value.view.w" :height="vm.minimap.value.view.h" rx="2" />
      </svg>
    </div>

    <span :id="hintId" class="v-canvas-grid__hint">Setas movem a vista · Ctrl + roda ou Ctrl +/− para zoom · Espaço + arrastar para mover</span>
    <span class="v-canvas-grid__live" aria-live="polite" data-test-id="v-canvasgrid-live">{{ vm.announcement.value }}</span>
  </div>
</template>
