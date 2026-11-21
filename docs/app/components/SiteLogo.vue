<script setup lang="ts">
defineProps<{ to?: string }>()
</script>

<template>
  <NuxtLink :to="to || '/'" class="logo" aria-label="Nova UI — início">
    <span class="logo__mark" aria-hidden="true">
      <svg viewBox="0 0 32 32" width="28" height="28"><rect width="32" height="32" rx="9" fill="currentColor" /><path d="M10 22V10l12 12V10" fill="none" stroke="var(--v-color-on-primary)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" /></svg>
    </span>
    <span class="logo__word">Nova<span>UI</span></span>
  </NuxtLink>
</template>

<style scoped>
.logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--site-text);
}
.logo__mark {
  color: var(--v-color-primary);
  display: inline-flex;
}
.logo__word {
  font-family: var(--site-serif);
  font-size: 26px;
  letter-spacing: -0.02em;
  line-height: 1;
}
.logo__word span {
  font-family: var(--site-sans);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  margin-left: 4px;
  color: var(--site-accent-text);
  vertical-align: 4px;
}
</style>
