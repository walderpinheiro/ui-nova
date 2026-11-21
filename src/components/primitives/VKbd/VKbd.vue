<script setup lang="ts">
import './VKbd.scss'
import { computed } from 'vue'
import { mountVKbd } from './mountVKbd'
import type { VKbdProps } from './VKbd.types'

const props = withDefaults(defineProps<VKbdProps>(), {
  keys: undefined,
  size: 'sm',
  dataTestId: undefined,
})

const config = computed(() => mountVKbd(props))
</script>

<template>
  <kbd
    class="v-kbd"
    :class="`v-kbd--${config.size}`"
    :data-size="config.size"
    :data-test-id="config.testId"
  >
    <template v-if="config.steps.length">
      <template v-for="(step, stepIndex) in config.steps" :key="`step-${stepIndex}`">
        <span v-if="stepIndex > 0" class="v-kbd__step-gap" aria-hidden="true" />
        <template v-for="(key, index) in step" :key="`${stepIndex}-${index}-${key}`">
          <span v-if="index > 0" class="v-kbd__sep" aria-hidden="true">+</span>
          <kbd class="v-kbd__key" data-test-id="v-kbd-key">{{ key }}</kbd>
        </template>
      </template>
    </template>
    <kbd v-else class="v-kbd__key" data-test-id="v-kbd-key"><slot /></kbd>
  </kbd>
</template>
