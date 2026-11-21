<script setup lang="ts">
import moonIcon from '@iconify-icons/keyline-icons/moon'
import sunIcon from '@iconify-icons/keyline-icons/sun'

const theme = useSiteTheme()
onMounted(theme.sync)
const label = computed(() => (theme.resolved.value === 'dark' ? 'Mudar para tema claro' : 'Mudar para tema escuro'))
</script>

<template>
  <button type="button" class="tt site-theme-toggle" :aria-label="label" :title="label" data-test="theme-toggle" @click="theme.toggle()">
    <!-- os dois ícones ficam no DOM; o CSS escolhe pelo data-theme aplicado antes da hidratação -->
    <VIcon class="tt__sun" :icon="sunIcon" size="md" />
    <VIcon class="tt__moon" :icon="moonIcon" size="md" />
  </button>
</template>

<style scoped>
.tt {
  display: inline-grid;
  place-items: center;
  width: 38px;
  height: 38px;
  padding: 0;
  border-radius: 999px;
  border: 1px solid var(--site-border);
  background: var(--site-surface);
  color: var(--site-text);
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s, transform 0.3s var(--site-ease), border-color 0.2s;
}
.tt:hover {
  color: var(--site-accent-text);
  border-color: var(--site-accent-line);
  background: var(--site-accent-softer);
}
.tt:active {
  transform: scale(0.92) rotate(-12deg);
}
.tt :deep(.v-icon) {
  grid-area: 1 / 1;
}
</style>

<!--
  Regras de tema FORA do scoped: `:global(html[data-theme=dark]) .tt__moon { display: none }`
  era compilado/minificado para `html[data-theme=dark]{display:none}` e apagava a página inteira no escuro.
-->
<style>
html .site-theme-toggle.tt .tt__sun { display: none; }
html .site-theme-toggle.tt .tt__moon { display: block; }
html[data-theme='dark'] .site-theme-toggle.tt .tt__sun { display: block; }
html[data-theme='dark'] .site-theme-toggle.tt .tt__moon { display: none; }
</style>
