<script setup lang="ts">
// Renderer do pacote @vueui-nova/a2ui; o CSS (a2-*) vem de @vueui-nova/a2ui/style.css (nuxt.config).
import { A2uiSurface as Surface, type A2uiRuntime } from '@vueui-nova/a2ui'

defineProps<{ runtime: A2uiRuntime; surfaceId?: string }>()
</script>

<template>
  <Surface :runtime="runtime" :surface-id="surfaceId" />
</template>
