<script setup lang="ts">
import './VSnapGrid.scss'
import { SNAP_HANDLES } from '../shared/snapUtils'
import { useVSnapGrid } from './useVSnapGrid'
import type { VSnapGridEmits, VSnapGridProps } from './VSnapGrid.types'

const props = withDefaults(defineProps<VSnapGridProps>(), {
  variant: 'visible',
  size: 'medium',
  snap: true,
  snapToObjects: true,
  showGuides: true,
  showRulers: false,
  hideGrid: false,
  threshold: 6,
  height: 320,
  selected: null,
  disabled: false,
  ariaLabel: 'Canvas com grade de encaixe',
})

const emit = defineEmits<VSnapGridEmits>()
const vm = useVSnapGrid(props, emit)
</script>

<template>
  <div v-bind="vm.rootAttrs.value">
    <div v-if="vm.config.value.rulers" class="v-snap-grid__corner" aria-hidden="true" />
    <div v-if="vm.config.value.rulers" class="v-snap-grid__ruler v-snap-grid__ruler--h" data-test-id="v-snap-grid-ruler-h" aria-hidden="true">
      <div class="v-snap-grid__ruler-track" :style="{ width: `${vm.ticksX.value[vm.ticksX.value.length - 1]}px`, transform: `translateX(${-vm.scroll.value.x}px)` }">
        <span v-for="t in vm.ticksX.value" :key="t" class="v-snap-grid__tick" :style="{ left: `${t}px` }">{{ t }}</span>
      </div>
    </div>
    <div v-if="vm.config.value.rulers" class="v-snap-grid__ruler v-snap-grid__ruler--v" data-test-id="v-snap-grid-ruler-v" aria-hidden="true">
      <div class="v-snap-grid__ruler-track" :style="{ transform: `translateY(${-vm.scroll.value.y}px)` }">
        <span v-for="t in vm.ticksY.value" :key="t" class="v-snap-grid__tick" :style="{ top: `${t}px` }">{{ t }}</span>
      </div>
    </div>
    <div class="v-snap-grid__canvas" role="region" :aria-label="ariaLabel" data-test-id="v-snap-grid-canvas" @pointerdown="vm.onCanvasPointerDown" @scroll.passive="vm.onScroll">
      <div class="v-snap-grid__world" :style="{ width: `${vm.world.value.w}px`, height: `${vm.world.value.h}px` }">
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
            <span class="v-snap-grid__object-label">{{ obj.label ?? obj.id }}</span>
          </slot>
          <template v-if="selected === obj.id && !obj.disabled && !disabled">
            <span
              v-for="hd in SNAP_HANDLES"
              :key="hd.id"
              class="v-snap-grid__handle"
              :class="`v-snap-grid__handle--${hd.id}`"
              :data-test-id="`v-snap-grid-handle-${hd.id}`"
              aria-hidden="true"
              @pointerdown="vm.snap.onPointerDown($event, obj, hd.dir)"
            />
          </template>
        </div>
        <template v-if="vm.config.value.showGuides">
          <span v-for="(x, i) in vm.snap.guides.value.v" :key="`v${i}`" class="v-snap-grid__guide v-snap-grid__guide--v" data-test-id="v-snap-grid-guide" :style="{ transform: `translateX(${x}px)` }" />
          <span v-for="(y, i) in vm.snap.guides.value.h" :key="`h${i}`" class="v-snap-grid__guide v-snap-grid__guide--h" data-test-id="v-snap-grid-guide" :style="{ transform: `translateY(${y}px)` }" />
        </template>
        <span
          v-if="vm.activeRect.value && vm.snap.interaction.value"
          class="v-snap-grid__tooltip"
          data-test-id="v-snap-grid-snap-tooltip"
          aria-hidden="true"
          :style="{ transform: `translate(${vm.activeRect.value.x}px, ${vm.activeRect.value.y - 30}px)` }"
        >
          {{ vm.snap.interaction.value === 'resize' ? `${vm.activeRect.value.w} × ${vm.activeRect.value.h}` : `x: ${vm.activeRect.value.x} y: ${vm.activeRect.value.y}` }}
        </span>
      </div>
    </div>
    <span class="v-snap-grid__live" aria-live="polite" data-test-id="v-snap-grid-live">{{ vm.announcement.value }}</span>
  </div>
</template>
