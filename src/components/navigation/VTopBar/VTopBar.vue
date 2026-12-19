<script setup lang="ts">
import VButton from '../../form/VButton/VButton.vue'
import VSpinner from '../../feedback/VSpinner/VSpinner.vue'
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useVTopBar } from './useVTopBar'
import type { VTopBarEmits, VTopBarProps } from './VTopBar.types'
import './VTopBar.scss'

const props = withDefaults(defineProps<VTopBarProps>(), {
  size: 'md',
  variant: 'default',
  disabled: false,
  loading: false,
  bordered: true,
  sticky: false,
  items: () => [],
})

const emit = defineEmits<VTopBarEmits>()
const vm = useVTopBar(props, emit)

const navRef = ref<HTMLElement | null>(null)
const overflowStart = ref(false)
const overflowEnd = ref(false)
let resizeObserver: ResizeObserver | null = null

// A área central também rola: conteúdo de slot que não encolhe (um <nav> próprio, por exemplo)
// passava por baixo das ações em tela estreita. Agora ele é cortado com fade e desliza.
const contentRef = ref<HTMLElement | null>(null)
const contentOverflowStart = ref(false)
const contentOverflowEnd = ref(false)

function readOverflow(el: HTMLElement) {
  return {
    start: el.scrollLeft > 1,
    end: el.scrollLeft + el.clientWidth < el.scrollWidth - 1,
  }
}

function updateOverflow() {
  const nav = navRef.value
  if (nav) {
    const edge = readOverflow(nav)
    overflowStart.value = edge.start
    overflowEnd.value = edge.end
  }
  const content = contentRef.value
  if (content) {
    const edge = readOverflow(content)
    contentOverflowStart.value = edge.start
    contentOverflowEnd.value = edge.end
  }
}

// Na montagem a pílula ativa já aparece no lugar; ao trocar de item o scroll desliza
// até ela (sem suavizar em reduced-motion ou onde scrollBy não existe).
function revealActive(smooth = false) {
  const el = navRef.value
  const active = el?.querySelector<HTMLElement>('[aria-current="page"]')
  if (!el || !active) return
  const box = el.getBoundingClientRect()
  const pill = active.getBoundingClientRect()
  const pad = 24
  let delta = 0
  if (pill.left < box.left + pad) delta = pill.left - box.left - pad
  else if (pill.right > box.right - pad) delta = pill.right - box.right + pad
  if (delta !== 0) {
    const reduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (smooth && !reduced && typeof el.scrollBy === 'function') {
      el.scrollBy({ left: delta, behavior: 'smooth' })
    } else {
      el.scrollLeft += delta
    }
  }
  updateOverflow()
}

onMounted(() => {
  revealActive()
  updateOverflow()
  if (typeof ResizeObserver !== 'undefined' && (navRef.value || contentRef.value)) {
    let first = true
    resizeObserver = new ResizeObserver(() => {
      if (first) { first = false; revealActive() }
      updateOverflow()
    })
    if (navRef.value) resizeObserver.observe(navRef.value)
    if (contentRef.value) resizeObserver.observe(contentRef.value)
  }
})
onBeforeUnmount(() => resizeObserver?.disconnect())
watch(
  () => vm.activeItem.value,
  () => nextTick(() => revealActive(true)),
)
</script>

<template>
  <header v-bind="vm.rootAttrs.value">
    <span
      v-if="loading"
      class="v-top-bar__loader"
      data-test-id="v-top-bar-loader"
      aria-hidden="true"
    >
      <VSpinner size="xs" variant="circular" inherit-color label="" />
    </span>

    <div
      v-if="vm.hasLeading.value || $slots.leading"
      class="v-top-bar__leading"
      data-test-id="v-top-bar-leading"
    >
      <slot name="leading" />
    </div>

    <div
      ref="contentRef"
      class="v-top-bar__content"
      :data-overflow-start="contentOverflowStart || undefined"
      :data-overflow-end="contentOverflowEnd || undefined"
      data-test-id="v-top-bar-content"
      @scroll.passive="updateOverflow"
    >
      <nav
        v-if="vm.config.value.items.length"
        ref="navRef"
        class="v-top-bar__nav"
        :data-overflow-start="overflowStart || undefined"
        :data-overflow-end="overflowEnd || undefined"
        @scroll.passive="updateOverflow"
        data-test-id="v-top-bar-nav"
        aria-label="Primary"
      >
        <VButton
          v-for="item in vm.config.value.items"
          :key="item.value"
          variant="ghost"
          size="sm"
          class="v-top-bar__nav-item"
          :class="{ 'v-top-bar__nav-item--active': vm.activeItem.value === item.value }"
          :aria-current="vm.activeItem.value === item.value ? 'page' : undefined"
          :data-test-id="`v-top-bar-nav-item-${item.value}`"
          :disabled="vm.config.value.disabled || undefined"
          @click="vm.selectNav(item.value)"
        >
          {{ item.label }}
        </VButton>
      </nav>
      <slot>
        <h1
          v-if="title"
          class="v-top-bar__title"
          data-test-id="v-top-bar-title"
        >
          {{ title }}
        </h1>
      </slot>
    </div>

    <div
      v-if="vm.hasActions.value || $slots.actions"
      class="v-top-bar__actions"
      data-test-id="v-top-bar-actions"
    >
      <slot name="actions" />
    </div>
  </header>
</template>
