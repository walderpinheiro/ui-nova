<script setup lang="ts">
const stack = ref<{ push: (opts: { message: string; variant?: string; duration?: number }) => void } | null>(null)

function show() {
  stack.value?.push({ message: 'Projeto salvo com sucesso.', variant: 'success', duration: 4000 })
}
</script>

<template>
  <div class="pts">
    <VButton size="sm" @click="show">Mostrar toast</VButton>
    <VToastStack ref="stack" placement="top-right" />
  </div>
</template>

<style scoped>
.pts {
  display: flex;
  align-items: center;
  min-height: 48px;
}
</style>
