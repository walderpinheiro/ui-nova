<script setup lang="ts">
import checkIcon from '@iconify-icons/keyline-icons/check'
import clockIcon from '@iconify-icons/keyline-icons/clock'
import xIcon from '@iconify-icons/keyline-icons/x'
import { VIcon } from '../../primitives/VIcon'
import { VAvatar } from '../../images/VAvatar'
import { VSpinner } from '../../feedback/VSpinner'
import { useVTimeline } from './useVTimeline'
import type { VTimelineItemState, VTimelineProps } from './VTimeline.types'
import './VTimeline.scss'

const props = withDefaults(defineProps<VTimelineProps>(), {
  variant: 'steps',
  size: 'md',
})

const vm = useVTimeline(props)

// O item que sai vira `position: absolute`; num container flex ele pularia para o início.
// Fixamos a caixa atual antes de sair para ele sumir no lugar enquanto os vizinhos deslizam (FLIP).
function pinLeaving(el: Element) {
  const node = el as HTMLElement
  node.style.left = `${node.offsetLeft}px`
  node.style.top = `${node.offsetTop}px`
  node.style.width = `${node.offsetWidth}px`
}

const STATE_ICONS = { complete: checkIcon, current: clockIcon, error: xIcon, upcoming: undefined }
const STATE_LABELS: Record<VTimelineItemState, string> = {
  complete: 'Completed',
  current: 'In progress',
  upcoming: 'Upcoming',
  error: 'Failed',
}
</script>

<template>
  <div v-bind="vm.rootAttrs.value">
    <section v-for="section in vm.config.value.sections" :key="section.key" class="v-timeline__section">
      <h4 v-if="section.label" class="v-timeline__group" data-test-id="v-timeline-group">{{ section.label }}</h4>
      <!-- TransitionGroup: quando um item entra ou sai, os vizinhos deslizam para o lugar novo em vez de pular. -->
      <TransitionGroup tag="ol" name="v-timeline-item" class="v-timeline__list" @before-leave="pinLeaving">
        <li
          v-for="item in section.items"
          :key="item.id"
          class="v-timeline__item"
          :class="[`v-timeline__item--${item.state}`, { 'v-timeline__item--last': item.last }]"
          :aria-current="item.state === 'current' ? 'step' : undefined"
          data-test-id="v-timeline-item"
          :data-state="item.state"
          :style="
            item.state === 'current' && vm.config.value.progress !== null
              ? { '--v-timeline-progress': String(vm.config.value.progress) }
              : undefined
          "
        >
          <span class="v-timeline__marker" aria-hidden="true">
            <slot name="marker" :item="item">
              <VAvatar
                v-if="vm.config.value.variant === 'feed'"
                size="xs"
                :src="item.avatar?.src"
                :initials="item.avatar?.initials"
                decorative
              />
              <VSpinner
                v-else-if="item.state === 'current' && vm.config.value.running"
                class="v-timeline__running"
                size="xs"
                variant="circular"
                inherit-color
                label=""
              />
              <VIcon v-else-if="item.icon ?? STATE_ICONS[item.state]" :icon="item.icon ?? STATE_ICONS[item.state]" size="sm" />
            </slot>
          </span>
          <div class="v-timeline__content">
            <p class="v-timeline__title">
              <span v-if="vm.config.value.variant === 'steps'" class="v-timeline__sr">{{ STATE_LABELS[item.state] }}: </span>
              <slot name="title" :item="item">{{ item.title }}</slot>
            </p>
            <p v-if="item.description || $slots.description" class="v-timeline__description">
              <slot name="description" :item="item">{{ item.description }}</slot>
            </p>
            <slot name="extra" :item="item" />
          </div>
          <span v-if="item.time" class="v-timeline__time" data-test-id="v-timeline-time">{{ item.time }}</span>
        </li>
      </TransitionGroup>
    </section>
  </div>
</template>
