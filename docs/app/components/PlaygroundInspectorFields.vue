<script setup lang="ts">
defineProps<{ section: 'general' | 'layout' }>()

const name = ref('Get Started')
const variant = ref('primary')
const enabled = ref(true)
const size = ref('md')
const fullWidth = ref(false)

const variantOptions = [
  { value: 'primary', label: 'Primary' },
  { value: 'secondary', label: 'Secondary' },
]
const sizeOptions = [
  { value: 'sm', label: 'Small' },
  { value: 'md', label: 'Medium' },
  { value: 'lg', label: 'Large' },
]
</script>

<template>
  <template v-if="section === 'general'">
    <div class="v-inspector-panel__field">
      <label class="v-inspector-panel__field-label">Nome</label>
      <div class="v-inspector-panel__field-control">
        <VTextInput v-model="name" size="sm" aria-label="Nome" />
      </div>
    </div>
    <div class="v-inspector-panel__field">
      <span class="v-inspector-panel__field-label">Variante</span>
      <div class="v-inspector-panel__field-control">
        <VSelect v-model="variant" :options="variantOptions" size="sm" :teleport="true" aria-label="Variante" />
      </div>
    </div>
    <div class="v-inspector-panel__field">
      <span class="v-inspector-panel__field-label">Ativo</span>
      <div class="v-inspector-panel__field-control">
        <VSwitch v-model="enabled" size="sm" aria-label="Ativo" />
      </div>
    </div>
  </template>
  <template v-else>
    <div class="v-inspector-panel__field">
      <span class="v-inspector-panel__field-label">Tamanho</span>
      <div class="v-inspector-panel__field-control">
        <VSelect v-model="size" :options="sizeOptions" size="sm" :teleport="true" aria-label="Tamanho" />
      </div>
    </div>
    <div class="v-inspector-panel__field">
      <span class="v-inspector-panel__field-label">Largura total</span>
      <div class="v-inspector-panel__field-control">
        <VSwitch v-model="fullWidth" size="sm" aria-label="Largura total" />
      </div>
    </div>
  </template>
</template>

<style scoped>
.v-inspector-panel__field-control :deep(.v-text-input),
.v-inspector-panel__field-control :deep(.v-select) {
  min-width: 10rem;
  max-width: 12rem;
}
</style>
