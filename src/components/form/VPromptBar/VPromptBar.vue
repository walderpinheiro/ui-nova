<script setup lang="ts">
import './VPromptBar.scss'
import { VIcon } from '../../primitives/VIcon'
import VButton from '../VButton/VButton.vue'
import { useVPromptBar } from './useVPromptBar'
import type { VPromptBarProps } from './VPromptBar.types'
import { V_MOTION_DEFAULT } from '../../../motion/types'

const props = withDefaults(defineProps<VPromptBarProps>(), {
  modelValue: '',
  busy: false,
  loading: false,
  placeholder: 'Ask anything…',
  motion: V_MOTION_DEFAULT,
  disabled: false,
  dictation: true,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  send: []
  stop: []
  'dictation-start': []
  'dictation-stop': []
  'dictation-error': [message: string]
}>()
const {
  config,
  textareaRef,
  rootAttrs,
  textareaAttrs,
  attachAttrs,
  actionAttrs,
  showVoice,
  voiceExpanded,
  voiceAttrs,
  micIcon,
  voiceBars,
  voiceElapsed,
  onVoiceToggle,
  onInput,
  onKeydown,
  onActionClick,
} = useVPromptBar(props, emit)
</script>

<template>
  <div v-bind="rootAttrs">
    <slot name="attachment">
      <VButton v-bind="attachAttrs" variant="ghost">
        <VIcon :icon="config.attachIcon" size="sm" />
      </VButton>
    </slot>

    <textarea
      ref="textareaRef"
      v-bind="textareaAttrs"
      @input="onInput"
      @keydown="onKeydown"
    />

    <div class="v-prompt-bar__actions">
      <VButton
        v-if="showVoice"
        v-bind="voiceAttrs"
        variant="ghost"
        @click="onVoiceToggle"
      >
        <VIcon v-if="!voiceExpanded" :icon="micIcon" size="sm" />
        <span v-else class="v-prompt-bar__voice-eq" aria-hidden="true">
          <span
            v-for="bar in voiceBars"
            :key="bar"
            class="v-prompt-bar__voice-bar"
            :style="{ animationDelay: `calc(var(--v-motion-fast) * ${bar})` }"
          />
        </span>
        <span v-if="voiceExpanded" class="v-prompt-bar__voice-time">
          {{ voiceElapsed }}s
        </span>
      </VButton>

      <VButton v-bind="actionAttrs" variant="primary" @click="onActionClick">
        <span class="v-prompt-bar__action-icon v-prompt-bar__action-icon--send" aria-hidden="true">
          <VIcon :icon="config.sendIcon" size="sm" />
        </span>
        <span class="v-prompt-bar__action-icon v-prompt-bar__action-icon--stop" aria-hidden="true">
          <VIcon :icon="config.stopIcon" size="sm" />
        </span>
      </VButton>
    </div>
  </div>
</template>
