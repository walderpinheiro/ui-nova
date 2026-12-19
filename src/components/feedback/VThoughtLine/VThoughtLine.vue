<script setup lang="ts">
import { V_MOTION_DEFAULT } from '../../../motion/types'
import { VIcon } from '../../primitives/VIcon'
import VButton from '../../form/VButton/VButton.vue'
import VSpinner from '../VSpinner/VSpinner.vue'
import { useVThoughtLine } from './useVThoughtLine'
import {
  onCollapseAfterLeave,
  onCollapseBeforeLeave,
  onCollapseLeave,
  onExpandAfterEnter,
  onExpandEnter,
} from '../../_shared/collapseTransition'
import type { VThoughtLineProps } from './VThoughtLine.types'
import './VThoughtLine.scss'

const props = withDefaults(defineProps<VThoughtLineProps>(), {
  label: 'Thinking',
  steps: () => [],
  duration: 0,
  motion: V_MOTION_DEFAULT,
  defaultExpanded: false,
})

const emit = defineEmits<{ 'update:expanded': [value: boolean] }>()
const vm = useVThoughtLine(props, emit)
</script>

<template>
  <div v-bind="vm.rootAttrs.value">
    <!--
      Cabeçalho de disclosure como VButton ghost (não VAccordionItem): o VAccordionItem
      impõe título + chevron fixo + painel com seção própria e exige o grupo VAccordion,
      sem slot para glyph e timer. O trace (trilha vertical) e o chevron condicional são
      layout próprio deste componente, então mantemos o header aqui com aria-expanded/aria-controls.
    -->
    <VButton
      v-bind="vm.headerAttrs.value"
      variant="ghost"
      @click="vm.toggleExpanded"
    >
      <span class="v-thought-line__glyph" data-test-id="v-thought-line-glyph" aria-hidden="true">
        <VSpinner
          v-if="vm.isThinking.value"
          size="xs"
          variant="circular"
          inherit-color
          label=""
          decorative
        />
        <VIcon v-else :icon="vm.config.value.glyphIcon" size="sm" />
      </span>
      <span class="v-thought-line__label" data-test-id="v-thought-line-label">
        {{ vm.summaryLabel.value }}
      </span>
      <span
        v-if="vm.isThinking.value"
        class="v-thought-line__timer"
        data-test-id="v-thought-line-timer"
      >
        {{ vm.formattedDuration.value }}
      </span>
      <span
        v-if="vm.config.value.steps.length > 0"
        class="v-thought-line__chevron"
        data-test-id="v-thought-line-chevron"
        aria-hidden="true"
      >
        <VIcon :icon="vm.config.value.chevronIcon" size="sm" />
      </span>
    </VButton>

    <Transition
      name="v-thought-line-trace"
      @enter="onExpandEnter"
      @after-enter="onExpandAfterEnter"
      @enter-cancelled="onExpandAfterEnter"
      @before-leave="onCollapseBeforeLeave"
      @leave="onCollapseLeave"
      @after-leave="onCollapseAfterLeave"
      @leave-cancelled="onCollapseAfterLeave"
    >
      <div
        v-if="vm.expanded.value && vm.config.value.steps.length > 0"
        :id="vm.traceId"
        class="v-thought-line__trace"
        data-test-id="v-thought-line-trace"
      >
        <p
          v-for="(step, index) in vm.config.value.steps"
          :key="step.id ?? `${step.label}-${index}`"
          class="v-thought-line__step"
          :style="{ '--v-thought-index': index }"
          :data-test-id="`v-thought-line-step-${index}`"
        >
          {{ step.label }}
        </p>
      </div>
    </Transition>
  </div>
</template>
