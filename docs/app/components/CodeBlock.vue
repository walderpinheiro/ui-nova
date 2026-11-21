<script setup lang="ts">
const props = withDefaults(defineProps<{ code: string; lang?: string; title?: string; compact?: boolean }>(), {
  lang: 'vue',
  title: '',
  compact: false,
})
const html = computed(() => highlight(props.code.replace(/\s+$/, ''), props.lang))
const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined
async function copy() {
  try {
    await navigator.clipboard.writeText(props.code.replace(/\s+$/, ''))
  } catch {
    const ta = document.createElement('textarea')
    ta.value = props.code
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    ta.remove()
  }
  copied.value = true
  clearTimeout(timer)
  timer = setTimeout(() => (copied.value = false), 1600)
}
</script>

<template>
  <div class="code" :class="{ 'code--compact': compact }">
    <div class="code__bar">
      <span class="code__title">{{ title || lang }}</span>
      <button type="button" class="code__copy" :aria-label="copied ? 'Copiado' : 'Copiar código'" @click="copy">
        <svg v-if="!copied" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        <svg v-else viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <span>{{ copied ? 'Copiado' : 'Copiar' }}</span>
      </button>
    </div>
    <pre class="code__pre"><code v-html="html" /></pre>
  </div>
</template>

<style scoped>
.code {
  border: 1px solid var(--site-border);
  border-radius: var(--site-radius);
  background: var(--site-code-bg);
  overflow: hidden;
  margin: 16px 0;
}
.code__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 8px 6px 14px;
  border-bottom: 1px solid var(--site-border);
  background: color-mix(in srgb, var(--v-color-primary-500) 4%, var(--v-color-surface));
}
.code__title {
  font-family: var(--site-mono);
  font-size: 12px;
  color: var(--site-text-muted);
}
.code__copy {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--site-text-muted);
  font: 500 12px/1 var(--site-sans);
  padding: 6px 8px;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.15s, color 0.15s;
}
.code__copy:hover {
  background: var(--site-accent-soft);
  color: var(--site-accent-text);
}
.code__pre {
  margin: 0;
  padding: 16px 18px;
  overflow-x: auto;
  font-size: 13px;
  line-height: 1.7;
  color: var(--site-text);
  tab-size: 2;
}
.code--compact .code__pre {
  padding: 12px 14px;
}
.code :deep(.tk-c) { color: var(--site-text-muted); font-style: italic; }
.code :deep(.tk-s) { color: var(--v-color-success-strong); }
.code :deep(.tk-k) { color: var(--site-accent-text); font-weight: 500; }
.code :deep(.tk-t) { color: var(--site-accent-text); }
.code :deep(.tk-a) { color: var(--v-color-warning-strong); }
.code :deep(.tk-n) { color: var(--v-color-error-strong); }
.code :deep(.tk-p) { color: var(--site-text-muted); }
.code :deep(.tk-f) { color: var(--site-accent-text); }
</style>
