<script setup lang="ts">
import { VIcon } from '../../primitives/VIcon'
import { VBadge } from '../../feedback/VBadge'
import { VSpinner } from '../../feedback/VSpinner'
import { VTooltip } from '../../feedback/VTooltip'
import { VButton } from '../../form/VButton'
import { useVResizablePanel } from './useVResizablePanel'
import type { VResizablePanelEmits, VResizablePanelProps } from './VResizablePanel.types'
import './VResizablePanel.scss'

const props = withDefaults(defineProps<VResizablePanelProps>(), {
  size: 'md',
  orientation: undefined,
  min: 0,
  max: 1200,
  variant: undefined,
  disabled: false,
  loading: false,
  collapsible: false,
})
const emit = defineEmits<VResizablePanelEmits>()
const vm = useVResizablePanel(props, emit)
</script>

<template>
  <div v-bind="vm.rootAttrs.value" role="group">
    <span
      class="v-resizable-panel__live"
      data-test-id="v-resizable-panel-live"
      aria-live="polite"
      aria-atomic="true"
    >{{ vm.ariaLiveMessage.value }}</span>
    <VSpinner
      v-if="loading"
      class="v-resizable-panel__loader"
      data-test-id="v-resizable-panel-loader"
      size="xs"
      variant="circular"
      inherit-color
      label=""
      aria-hidden="true"
    />

    <div class="v-resizable-panel__surface" data-test-id="v-resizable-panel-surface">
      <div class="v-resizable-panel__content" data-test-id="v-resizable-panel-content">
        <slot>Resizable Panel</slot>
      </div>
    </div>

    <!-- O handle (role=separator, focável) vive aqui: só as marcas min/max são decorativas. -->
    <div class="v-resizable-panel__edge" data-test-id="v-resizable-panel-edge">
      <span class="v-resizable-panel__limit v-resizable-panel__limit--min" data-test-id="v-resizable-panel-min" aria-hidden="true" />
      <VTooltip
        class="v-resizable-panel__handle-anchor"
        content="Drag to resize"
        :placement="vm.config.value.orientation === 'horizontal' ? 'top' : 'right'"
        :disabled="vm.config.value.disabled || vm.isDragging.value"
      >
        <div
          v-bind="vm.handleAttrs.value"
          class="v-resizable-panel__handle"
          :class="{
            'v-resizable-panel__handle--hover': vm.isHovering.value,
            'v-resizable-panel__handle--focus': vm.isFocused.value,
          }"
          @pointerdown="vm.onHandlePointerDown"
          @pointermove="vm.onHandlePointerMove"
          @pointerup="vm.onHandlePointerUp"
          @pointercancel="vm.onHandlePointerUp"
          @pointerenter="vm.onHandlePointerEnter"
          @pointerleave="vm.onHandlePointerLeave"
          @focus="vm.onHandleFocus"
          @blur="vm.onHandleBlur"
          @keydown="vm.onHandleKeyDown"
        >
          <VIcon
            v-if="vm.handleIcon.value"
            :icon="vm.handleIcon.value"
            size="sm"
            class="v-resizable-panel__handle-icon"
          />
          <span v-else class="v-resizable-panel__handle-grip" aria-hidden="true" />
        </div>
      </VTooltip>
      <span class="v-resizable-panel__limit v-resizable-panel__limit--max" data-test-id="v-resizable-panel-max" aria-hidden="true" />
    </div>

    <VBadge
      v-if="vm.isDragging.value"
      class="v-resizable-panel__readout"
      data-test-id="v-resizable-panel-readout"
      variant="neutral"
      size="sm"
      aria-hidden="true"
      :count="vm.sizeLabel.value"
    />

    <VButton
      v-if="vm.config.value.collapsible"
      v-bind="vm.collapseAttrs.value"
      variant="ghost"
      size="sm"
      class="v-resizable-panel__collapse"
      @click="vm.toggleCollapse"
    >
      <VIcon :icon="vm.collapseIcon.value" size="sm" />
    </VButton>
  </div>
</template>
