<script setup lang="ts">
import { VIcon } from '../../primitives/VIcon'
import VButton from '../../form/VButton/VButton.vue'
import VSpinner from '../../feedback/VSpinner/VSpinner.vue'
import VProgress from '../../feedback/VProgress/VProgress.vue'
import { useVToast } from './useVToast'
import { useVToastMotion } from './useVToastMotion'
import type { VToastEmits, VToastProps } from './VToast.types'
import { V_MOTION_DEFAULT } from '../../../motion/types'
import './VToast.scss'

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

// O toast abre e fecha o próprio espaço: a altura vai de 0 à natural na entrada e
// volta a 0 na saída, e é isso que faz os vizinhos da pilha deslizarem em vez de
// saltar. Durações e curvas vêm do CSS (-enter-active / -leave-active).
const onEnter = (el: Element) => {
  const node = el as HTMLElement
  const height = node.offsetHeight
  node.style.transition = 'none'
  node.style.height = '0px'
  void node.offsetHeight
  node.style.transition = ''
  node.style.height = `${height}px`
}

const onBeforeLeave = (el: Element) => {
  const node = el as HTMLElement
  node.style.height = `${node.offsetHeight}px`
}

const onLeave = (el: Element) => {
  const node = el as HTMLElement
  void node.offsetHeight
  node.style.height = '0px'
}

const clearHeight = (el: Element) => {
  ;(el as HTMLElement).style.height = ''
}
</script>

<template>
  <Transition
    :name="motion.isExpressive.value ? 'v-toast-spring' : 'v-toast'"
    appear
    @enter="onEnter"
    @after-enter="clearHeight"
    @enter-cancelled="clearHeight"
    @before-leave="onBeforeLeave"
    @leave="onLeave"
    @after-leave="clearHeight"
    @leave-cancelled="clearHeight"
  >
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
