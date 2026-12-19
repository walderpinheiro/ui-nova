<script setup lang="ts">
import { Comment, Text, computed, useSlots } from 'vue'
import { useVButton } from './useVButton'
import { useVButtonMicro } from './useVButtonMicro'
import type { VButtonProps } from './VButton.types'
import VSpinner from '../../feedback/VSpinner/VSpinner.vue'
import type { VSpinnerSize } from '../../feedback/VSpinner/VSpinner.types'
import { V_MOTION_DEFAULT } from '../../../motion/types'
import './VButton.scss'

const props = withDefaults(defineProps<VButtonProps>(), {
  size: 'md',
  variant: 'primary',
  type: 'button',
  disabled: false,
  loading: false,
  motion: V_MOTION_DEFAULT,
  microInteraction: 'default',
})

const emit = defineEmits<{
  click: [event: MouseEvent]
  undo: []
  confirmed: []
}>()

const { config, rootAttrs } = useVButton(props)
const micro = useVButtonMicro(props, emit)

// Spinner acompanha a altura do botão (sm 32 → xs, md 40 → sm, lg 48 → md).
const spinnerSize = computed<VSpinnerSize>(() => {
  const map: Record<string, VSpinnerSize> = { sm: 'xs', md: 'sm', lg: 'md' }
  return map[config.value.size] ?? 'sm'
})

// Só ícone, fora da variante `icon`: sem rótulo no slot padrão, o botão vira um quadrado do tamanho
// da altura. Antes o rótulo caía no texto reserva "Button" e ele aparecia ao lado do ícone.
// (Funções, e não computed: `slots` não é reativo, então a leitura acontece a cada render.)
const slots = useSlots()
// Slot padrão só com comentário ou espaço em branco conta como vazio (em dev os comentários do
// template viram nós e antes disso acionavam o texto reserva).
const hasLabelContent = () =>
  Boolean(
    slots.default?.().some(
      (node) => node.type !== Comment && !(node.type === Text && !String(node.children ?? '').trim()),
    ),
  )
const isIconOnly = () => config.value.variant !== 'icon' && Boolean(slots.icon) && !hasLabelContent()
const fuseLabel = () => micro.isFuse.value && micro.fuseActive.value
const showLabel = () => config.value.variant !== 'icon' && (!isIconOnly() || fuseLabel())

const hasMicro = computed(
  () => micro.isFuse.value || micro.isHold.value || micro.isFavorite.value,
)

const onClick = (event: MouseEvent) => {
  if (micro.fuseActive.value) {
    micro.onFuseUndo(event)
    return
  }
  if (micro.isFavorite.value) {
    micro.onFavoriteClick(event)
    return
  }
  emit('click', event)
  if (micro.isFuse.value) micro.startFuse()
}

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && micro.fuseActive.value) {
    micro.onFuseUndo(event as unknown as MouseEvent)
    return
  }
  if (micro.isHold.value) micro.onHoldKeyDown(event)
}

const onKeyup = (event: KeyboardEvent) => {
  if (micro.isHold.value) micro.onHoldKeyUp(event)
}

// Antes o template passava `cond ? fn : undefined`, o que só devolvia a função sem chamá-la:
// segurar para confirmar nunca disparava.
const onPointerdown = (event: PointerEvent) => {
  if (micro.isHold.value) micro.onHoldPointerDown(event)
}

const onPointerEnd = () => {
  if (micro.isHold.value) micro.onHoldPointerUp()
}
</script>

<template>
  <button
    v-bind="rootAttrs"
    :class="[hasMicro ? micro.microClass.value : null, { 'v-button--icon-only': !showLabel() && isIconOnly() && micro.favoriteCount.value === undefined }]"
    :style="hasMicro ? { ...micro.fuseStyle.value, ...micro.holdStyle.value } : undefined"
    :disabled="config.disabled"
    @click="onClick"
    @keydown="onKeydown"
    @keyup="onKeyup"
    @blur="onPointerEnd"
    @pointerdown="onPointerdown"
    @pointerup="onPointerEnd"
    @pointerleave="onPointerEnd"
    @pointercancel="onPointerEnd"
  >
    <span v-if="micro.isHold.value && micro.holding.value" class="v-button__hold-fill" aria-hidden="true" />
    <span
      v-if="micro.isFuse.value && micro.fuseActive.value"
      class="v-button__fuse-track"
      aria-hidden="true"
    />
    <span
      v-if="config.variant === 'icon' && !config.loading"
      class="v-button__icon"
      data-test-id="v-button-icon"
    >
      <slot name="icon"><slot>Button</slot></slot>
    </span>
    <span
      v-else-if="$slots.icon && !config.loading"
      class="v-button__icon"
      data-test-id="v-button-icon"
    >
      <slot name="icon" />
    </span>
    <span v-if="showLabel()" class="v-button__label" data-test-id="v-button-label">
      <template v-if="micro.isFuse.value && micro.fuseActive.value">
        <slot name="undo-label">Desfazer</slot>
      </template>
      <slot v-else>Button</slot>
    </span>
    <span
      v-if="$slots['icon-end'] && config.variant !== 'icon'"
      class="v-button__icon v-button__icon--end"
      data-test-id="v-button-icon-end"
    >
      <slot name="icon-end" />
    </span>
    <span
      v-if="config.loading"
      class="v-button__loader"
      data-test-id="v-button-spinner"
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      <VSpinner :size="spinnerSize" variant="circular" inherit-color label="" />
    </span>
    <span
      v-if="micro.isFavorite.value && micro.favoriteCount !== undefined"
      class="v-button__favorite-count"
      data-test-id="v-button-favorite-count"
    >
      {{ micro.favoriteCount }}
    </span>
  </button>
</template>
