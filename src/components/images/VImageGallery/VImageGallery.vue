<script setup lang="ts">
import { computed } from 'vue'
import { VIcon } from '../../primitives/VIcon'
import VButton from '../../form/VButton/VButton.vue'
import VSpinner from '../../feedback/VSpinner/VSpinner.vue'
import VDialog from '../../feedback/VDialog/VDialog.vue'
import { V_IMAGE_GALLERY_ICONS } from './mountVImageGallery'
import { useVImageGallery } from './useVImageGallery'
import type { VImageGalleryProps } from './VImageGallery.types'
import './VImageGallery.scss'

const props = withDefaults(defineProps<VImageGalleryProps>(), {
  images: () => [],
  layout: 'grid',
  size: 'md',
  selectable: false,
  multiple: false,
  loading: false,
})

const emit = defineEmits<{
  select: [{ indices: number[]; image: { src: string; alt: string } }]
  'update:modelValue': [number[]]
  open: [number]
  close: []
}>()

const vm = useVImageGallery(props, emit)

function onLightboxVisibility(open: boolean) {
  if (!open) vm.closeLightbox()
}

// Filmstrip: janela de 5 miniaturas que acompanha a imagem atual (antes eram sempre as 5 primeiras,
// então da 6ª em diante não havia miniatura). O índice continua sendo o absoluto da imagem.
const FILMSTRIP_SIZE = 5
const filmstrip = computed(() => {
  const images = vm.config.value.images
  const start = Math.max(0, Math.min(vm.lightboxIndex.value - 2, images.length - FILMSTRIP_SIZE))
  return images.slice(start, start + FILMSTRIP_SIZE).map((image, offset) => ({ image, index: start + offset }))
})
</script>

<template>
  <div v-bind="(vm.rootAttrs.value as Record<string, unknown>)">
    <div
      v-if="vm.config.value.isEmpty"
      class="v-image-gallery__empty"
      data-test-id="v-image-gallery-empty"
      role="status"
    >
      <VIcon :icon="V_IMAGE_GALLERY_ICONS.empty" size="lg" />
      <span>No images</span>
    </div>

    <template v-else>
      <div
        v-for="(image, index) in vm.config.value.images"
        :key="image.id ?? `${image.src}-${index}`"
        class="v-image-gallery__thumb"
        :class="{
          'v-image-gallery__thumb--selected': vm.isSelected(index),
          'v-image-gallery__thumb--loading': !vm.loadedImages.value[index] && !loading,
        }"
        role="listitem"
        :data-test-id="`v-image-gallery-thumb-${index}`"
        :aria-selected="vm.config.value.selectable ? (String(vm.isSelected(index)) as 'true' | 'false') : undefined"
        tabindex="0"
        @click="vm.onThumbClick(index, $event)"
        @keydown="vm.onThumbKeydown(index, $event)"
      >
        <img
          class="v-image-gallery__image"
          :src="image.src"
          :alt="image.alt"
          @load="vm.markLoaded(index)"
        />

        <span
          v-if="!vm.loadedImages.value[index] && !loading"
          class="v-image-gallery__loading"
          data-test-id="v-image-gallery-loading"
          aria-hidden="true"
        >
          <VSpinner size="md" label="" inherit-color decorative />
        </span>

        <span class="v-image-gallery__overlay" data-test-id="v-image-gallery-overlay">
          View
        </span>

        <span
          v-if="vm.config.value.selectable && vm.isSelected(index)"
          class="v-image-gallery__selection"
          :data-test-id="`v-image-gallery-selection-${index}`"
          aria-hidden="true"
        >
          <VIcon :icon="V_IMAGE_GALLERY_ICONS.check" size="sm" />
        </span>
      </div>
    </template>

    <VDialog
      variant="fullscreen"
      size="lg"
      :model-value="vm.lightboxOpen.value"
      :aria-label="`Image ${vm.lightboxIndex.value + 1} of ${vm.config.value.images.length}`"
      @update:model-value="onLightboxVisibility"
    >
      <template #header>
        <div class="v-image-gallery-lightbox__header">
          <span data-test-id="v-image-gallery-counter">
            {{ vm.lightboxIndex.value + 1 }} / {{ vm.config.value.images.length }}
          </span>
          <VButton
            variant="icon"
            size="sm"
            aria-label="Close preview"
            data-test-id="v-image-gallery-close"
            @click="vm.closeLightbox()"
          >
            <VIcon :icon="V_IMAGE_GALLERY_ICONS.close" size="sm" />
          </VButton>
        </div>
      </template>

      <div class="v-image-gallery-lightbox" data-test-id="v-image-gallery-lightbox">
        <div class="v-image-gallery-lightbox__stage">
          <VButton
            variant="icon"
            size="lg"
            aria-label="Previous image"
            data-test-id="v-image-gallery-prev"
            @click="vm.goPrev()"
          >
            <VIcon :icon="V_IMAGE_GALLERY_ICONS.prev" size="md" />
          </VButton>

          <!-- key pelo índice: cada imagem nova monta de novo e repete a entrada (fade + leve crescer). -->
          <img
            v-if="vm.config.value.images[vm.lightboxIndex.value]"
            :key="vm.lightboxIndex.value"
            class="v-image-gallery-lightbox__image"
            :src="vm.config.value.images[vm.lightboxIndex.value].src"
            :alt="vm.config.value.images[vm.lightboxIndex.value].alt"
          />

          <VButton
            variant="icon"
            size="lg"
            aria-label="Next image"
            data-test-id="v-image-gallery-next"
            @click="vm.goNext()"
          >
            <VIcon :icon="V_IMAGE_GALLERY_ICONS.next" size="md" />
          </VButton>
        </div>

        <footer class="v-image-gallery-lightbox__filmstrip" data-test-id="v-image-gallery-filmstrip">
          <!--
            Miniatura de imagem: <button> nativo de propósito. O conteúdo é a própria imagem,
            e VButton impõe padding, variantes e tipografia que descaracterizam a miniatura.
            Semântica nativa mantém foco, Enter/Space e type="button"; o estilo de foco e ativo vem do SCSS.
          -->
          <button
            v-for="{ image, index } in filmstrip"
            :key="`film-${image.id ?? index}`"
            type="button"
            class="v-image-gallery-lightbox__filmstrip-thumb"
            :class="{ 'v-image-gallery-lightbox__filmstrip-thumb--active': index === vm.lightboxIndex.value }"
            :data-test-id="`v-image-gallery-filmstrip-thumb-${index}`"
            :aria-label="`Go to image ${index + 1}`"
            :aria-current="index === vm.lightboxIndex.value ? 'true' : undefined"
            @click="vm.lightboxIndex.value = index"
          >
            <img :src="image.src" :alt="image.alt" />
          </button>
        </footer>
      </div>
    </VDialog>

    <slot name="lightbox" :image="vm.config.value.images[vm.lightboxIndex.value]" />
  </div>
</template>
