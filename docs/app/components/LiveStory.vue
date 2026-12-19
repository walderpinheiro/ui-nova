<script setup lang="ts">
import type { Component } from 'vue'
import { argsTemplate, resolveAliases, storyComponent, type StoryRender } from '~/utils/story'
import { isDocOverlay } from '~/utils/overlayStory'

const props = defineProps<{
  component: string
  render?: StoryRender | null
  args?: Record<string, unknown> | null
  hasModel?: boolean
  slotText?: string
  center?: boolean
}>()

const failed = ref<string | null>(null)
const comp = shallowRef<Component | null>(null)
const armed = ref(false)
const overlay = computed(() => isDocOverlay(props.component))

function build() {
  failed.value = null
  try {
    if (props.render) comp.value = storyComponent(resolveAliases(props.render))
    else comp.value = argsTemplate(props.component, props.args || {}, !!props.hasModel, props.slotText)
  } catch (e) {
    failed.value = String((e as Error)?.message || e)
    comp.value = null
  }
}
build()
watch(() => [props.render, props.args], build)

onErrorCaptured((e) => {
  failed.value = String((e as Error)?.message || e)
  return false
})
</script>

<template>
  <div class="live" :class="{ 'live--center': center !== false }">
    <div v-if="failed" class="live__error">
      Não foi possível renderizar este exemplo ao vivo.
      <small>{{ failed }}</small>
    </div>
    <button v-else-if="overlay && !armed" type="button" class="live__open" @click="armed = true">
      Abrir exemplo
    </button>
    <component :is="comp" v-else-if="comp" />
  </div>
</template>

<style scoped>
.live {
  width: 100%;
  min-width: 0;
}
.live--center {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}
.live__open {
  border: 1px solid var(--site-border, #ddd);
  background: var(--site-surface, #fff);
  color: inherit;
  border-radius: 999px;
  padding: 8px 14px;
  cursor: pointer;
}
.live__error {
  font-size: 13px;
  color: var(--site-text-muted);
  text-align: center;
}
.live__error small {
  display: block;
  opacity: 0.7;
  font-family: var(--site-mono);
  font-size: 11px;
  margin-top: 4px;
}
</style>
