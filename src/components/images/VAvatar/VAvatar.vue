<script setup lang="ts">
import { computed, ref } from 'vue'
import type { ComponentPublicInstance } from 'vue'
import { VIcon } from '../../primitives/VIcon'
import { VSpinner } from '../../feedback/VSpinner'
import type { VSpinnerSize } from '../../feedback/VSpinner/VSpinner.types'
import { V_AVATAR_CHECK_ICON, V_AVATAR_CROWN_ICON, V_AVATAR_USER_ICON } from './mountVAvatar'
import { useVAvatar } from './useVAvatar'
import type { VAvatarProps } from './VAvatar.types'
import './VAvatar.scss'

const props = withDefaults(defineProps<VAvatarProps>(), {
  size: 'md',
  shape: 'circle',
  selectable: false,
  loading: false,
  decorative: false,
})

const emit = defineEmits<{
  click: [MouseEvent]
  select: [MouseEvent]
  'update:selected': [boolean]
}>()

const {
  config,
  selected,
  imageFailed,
  rootAttrs,
  handleClick,
  handleKeydown,
  onImageError,
} = useVAvatar(props, emit)

// Escala do VSpinner acompanha o tamanho do avatar (24/32/40/48/64px).
const SPINNER_SIZE_BY_AVATAR: Record<string, VSpinnerSize> = {
  xs: 'xs',
  sm: 'xs',
  md: 'sm',
  lg: 'md',
  xl: 'lg',
}
const spinnerSize = computed<VSpinnerSize>(
  () => SPINNER_SIZE_BY_AVATAR[config.value.size] ?? 'sm',
)

// Foto que ainda está baixando entra com fade quando termina de carregar;
// foto já em cache (complete === true) aparece direto, sem piscar.
const imagePending = ref(false)

function bindImage(el: Element | ComponentPublicInstance | null) {
  if (el instanceof HTMLImageElement) imagePending.value = !el.complete
}

function onImageLoad() {
  imagePending.value = false
}
</script>

<template>
  <button
    v-if="config.interactive"
    type="button"
    v-bind="(rootAttrs as Record<string, unknown>)"
    :class="{ 'v-avatar--selected': selected || props.badge === 'selected' || props.badge === 'check' }"
    @click="handleClick"
    @keydown="handleKeydown"
  >
    <span
      class="v-avatar__container"
      :class="{ 'v-avatar__container--square': config.shape === 'square' }"
      :data-test-id="config.sizeTestId"
    >
      <img
        v-if="props.src && !imageFailed && !props.loading"
        :ref="bindImage"
        class="v-avatar__image"
        :class="{ 'v-avatar__image--pending': imagePending }"
        data-test-id="avatar-image"
        :src="props.src"
        :alt="props.decorative ? '' : props.alt"
        @load="onImageLoad"
        @error="onImageError"
      />

      <span
        v-else-if="props.initials && !props.loading"
        class="v-avatar__initials"
        data-test-id="avatar-initials"
        aria-hidden="true"
      >
        {{ props.initials }}
      </span>

      <span
        v-else-if="!props.loading"
        class="v-avatar__icon"
        data-test-id="avatar-icon"
        aria-hidden="true"
      >
        <VIcon :icon="V_AVATAR_USER_ICON" size="sm" />
      </span>

      <span
        v-if="props.loading"
        class="v-avatar__loader"
        data-test-id="avatar-state-loading"
        aria-hidden="true"
      >
        <VSpinner
          :size="spinnerSize"
          variant="circular"
          label=""
          inherit-color
          decorative
          data-test-id="avatar-spinner"
        />
      </span>

      <span
        v-if="selected && !props.badge"
        class="v-avatar__selected-mark"
        data-test-id="avatar-state-selected"
        aria-hidden="true"
      >
        <VIcon :icon="V_AVATAR_CHECK_ICON" size="sm" />
      </span>
    </span>

    <span
      v-if="props.status"
      class="v-avatar__status"
      :class="[
        `v-avatar__status--${props.status}`,
        { 'v-avatar__status--sm': config.smallIndicators },
      ]"
      :data-test-id="config.statusTestId ?? 'avatar-status'"
      :aria-hidden="props.decorative ? 'true' : undefined"
    />

    <span
      v-if="props.badge"
      class="v-avatar__badge"
      :class="{ 'v-avatar__badge--sm': config.smallIndicators }"
      data-test-id="avatar-badge"
      aria-hidden="true"
    >
      <VIcon
        :icon="props.badge === 'pro' ? V_AVATAR_CROWN_ICON : V_AVATAR_CHECK_ICON"
        size="sm"
      />
    </span>
  </button>
  <div
    v-else
    v-bind="(rootAttrs as Record<string, unknown>)"
    :class="{ 'v-avatar--selected': selected || props.badge === 'selected' || props.badge === 'check' }"
  >
    <span
      class="v-avatar__container"
      :class="{ 'v-avatar__container--square': config.shape === 'square' }"
      :data-test-id="config.sizeTestId"
    >
      <img
        v-if="props.src && !imageFailed && !props.loading"
        :ref="bindImage"
        class="v-avatar__image"
        :class="{ 'v-avatar__image--pending': imagePending }"
        data-test-id="avatar-image"
        :src="props.src"
        :alt="props.decorative ? '' : props.alt"
        @load="onImageLoad"
        @error="onImageError"
      />

      <span
        v-else-if="props.initials && !props.loading"
        class="v-avatar__initials"
        data-test-id="avatar-initials"
        aria-hidden="true"
      >
        {{ props.initials }}
      </span>

      <span
        v-else-if="!props.loading"
        class="v-avatar__icon"
        data-test-id="avatar-icon"
        aria-hidden="true"
      >
        <VIcon :icon="V_AVATAR_USER_ICON" size="sm" />
      </span>

      <span
        v-if="props.loading"
        class="v-avatar__loader"
        data-test-id="avatar-state-loading"
        aria-hidden="true"
      >
        <VSpinner
          :size="spinnerSize"
          variant="circular"
          label=""
          inherit-color
          decorative
          data-test-id="avatar-spinner"
        />
      </span>

      <span
        v-if="selected && !props.badge"
        class="v-avatar__selected-mark"
        data-test-id="avatar-state-selected"
        aria-hidden="true"
      >
        <VIcon :icon="V_AVATAR_CHECK_ICON" size="sm" />
      </span>
    </span>

    <span
      v-if="props.status"
      class="v-avatar__status"
      :class="[
        `v-avatar__status--${props.status}`,
        { 'v-avatar__status--sm': config.smallIndicators },
      ]"
      :data-test-id="config.statusTestId ?? 'avatar-status'"
      :aria-hidden="props.decorative ? 'true' : undefined"
    />

    <span
      v-if="props.badge"
      class="v-avatar__badge"
      :class="{ 'v-avatar__badge--sm': config.smallIndicators }"
      data-test-id="avatar-badge"
      aria-hidden="true"
    >
      <VIcon
        :icon="props.badge === 'pro' ? V_AVATAR_CROWN_ICON : V_AVATAR_CHECK_ICON"
        size="sm"
      />
    </span>
  </div>
</template>
