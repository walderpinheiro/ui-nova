<script setup lang="ts">
import './VToast.scss'
import { VIcon } from '../../primitives/VIcon'
import VButton from '../../form/VButton/VButton.vue'
import VSpinner from '../../feedback/VSpinner/VSpinner.vue'
import VProgress from '../../feedback/VProgress/VProgress.vue'
import { useVToast } from './useVToast'
import { useVToastMotion } from './useVToastMotion'
import type { VToastEmits, VToastProps } from './VToast.types'
import { V_MOTION_DEFAULT } from '../../../motion/types'

const props = withDefaults(defineProps<VToastProps>(), {
  size: 'md',
  variant: 'info',
  duration: 5000,
  closable: true,
  showProgress: true,
  loading: false,
  disabled: false,
  modelValue: true,
  motion: V_MOTION_DEFAULT,
})

const emit = defineEmits<VToastEmits>()
const vm = useVToast(props, emit)
const motion = useVToastMotion(props, () => vm.dismiss())
</script>

<template>
  <Transition :name="motion.isExpressive.value ? 'v-toast-spring' : 'v-toast'">
    <div
      v-if="vm.visible.value"
      :ref="(el) => { motion.rootRef.value = el as HTMLElement | null }"
      v-bind="(vm.rootAttrs.value as Record<string, unknown>)"
      :style="motion.rootStyle.value"
      @keydown="vm.onKeydown"
      @mouseenter="vm.pauseTimer"
      @mouseleave="vm.resumeTimer"
      @focusin="vm.pauseTimer"
      @focusout="vm.resumeTimer"
      @pointerdown="motion.onPointerDown"
      @pointermove="motion.onPointerMove"
      @pointerup="motion.onPointerUp"
      @pointercancel="motion.onPointerUp"
    >
      <div v-bind="vm.containerAttrs.value">
        <span class="v-toast__icon" data-test-id="toast-icon" aria-hidden="true">
          <slot name="icon">
            <VSpinner
              v-if="vm.config.value.loading"
              size="xs"
              variant="circular"
              inherit-color
              label=""
              decorative
              aria-label="Loading"
            />
            <VIcon v-else :icon="vm.config.value.iconData!" size="sm" />
          </slot>
        </span>

        <p class="v-toast__message" data-test-id="toast-message">
          <slot>{{ message }}</slot>
        </p>

        <VButton
          v-if="closable"
          variant="icon"
          size="sm"
          data-test-id="toast-close-button"
          :aria-label="vm.dismissLabel.value"
          :disabled="disabled"
          @click="vm.dismiss"
        >
          <VIcon
            v-if="vm.paused.value"
            :icon="vm.config.value.pauseIcon"
            size="sm"
          />
          <VIcon v-else :icon="vm.config.value.closeIcon" size="sm" />
        </VButton>

        <div
          v-if="showProgress && !loading && duration > 0"
          class="v-toast__progress"
          :class="{ 'v-toast__progress--paused': vm.paused.value }"
          aria-hidden="true"
        >
          <VProgress
            size="sm"
            :value="vm.progress.value"
            :label="false"
            data-test-id="toast-progress-bar"
          />
        </div>
      </div>
    </div>
  </Transition>
</template>
