<script setup lang="ts">
import menuIcon from '@iconify-icons/keyline-icons/menu'
import searchIcon from '@iconify-icons/keyline-icons/search'
import arrowRightIcon from '@iconify-icons/keyline-icons/arrow-right'

defineProps<{ docs?: boolean }>()
const emit = defineEmits<{ menu: [] }>()
const open = useSearchOpen()
const route = useRoute()
const isMac = ref(false)
onMounted(() => (isMac.value = /Mac|iPhone|iPad/.test(navigator.platform)))
const links = [
  { to: '/docs', label: 'Docs' },
  { to: '/docs/components/vbutton', label: 'Componentes' },
  { to: '/docs/ia', label: 'IA' },
  { to: '/docs/tema', label: 'Temas' },
  { to: '/docs/customizacao', label: 'Tokens' },
]
const active = (to: string) =>
  to === '/docs'
    ? route.path === '/docs' || route.path === '/docs/instalacao'
    : to.includes('/components/')
      ? route.path.startsWith('/docs/components')
      : to === '/docs/ia'
        ? route.path.startsWith('/docs/ia')
        : route.path === to
</script>

<template>
  <header class="hdr" :class="{ 'hdr--docs': docs }">
    <div class="hdr__inner" :class="{ 'site-wrap': !docs }">
      <button v-if="docs" type="button" class="hdr__menu" aria-label="Abrir navegação" @click="emit('menu')">
        <VIcon :icon="menuIcon" size="md" />
      </button>
      <SiteLogo />
      <nav class="hdr__nav" aria-label="Principal">
        <NuxtLink v-for="l in links" :key="l.to" :to="l.to" class="hdr__link" :class="{ 'is-active': active(l.to) }">{{ l.label }}</NuxtLink>
      </nav>
      <div class="hdr__actions">
        <button type="button" class="hdr__search" data-test="search-trigger" aria-label="Buscar (Ctrl/Cmd + K)" @click="open = true">
          <VIcon :icon="searchIcon" size="md" />
          <span class="hdr__search-text">Buscar…</span>
          <VKbd :keys="isMac ? ['⌘', 'K'] : ['Ctrl', 'K']" size="sm" />
        </button>
        <ThemeToggle />
        <VButton class="hdr__cta" size="sm" shape="pill" variant="primary" @click="navigateTo('/docs/instalacao')">
          Começar
          <template #icon-end>
            <VIcon :icon="arrowRightIcon" size="sm" />
          </template>
        </VButton>
      </div>
    </div>
  </header>
</template>

<style scoped>
.hdr {
  position: sticky;
  top: 0;
  z-index: 40;
  height: var(--site-header-h);
  background: var(--site-bg);
  border-bottom: 1px solid color-mix(in srgb, var(--site-border) 70%, transparent);
}
.hdr__inner {
  height: 100%;
  display: flex;
  align-items: center;
  gap: 28px;
}
.hdr--docs .hdr__inner {
  padding: 0 20px;
}
.hdr__nav {
  display: flex;
  gap: 4px;
  margin-inline: auto;
}
.hdr--docs .hdr__nav {
  margin-left: 24px;
  margin-right: auto;
}
.hdr__link {
  color: var(--site-text-muted);
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  padding: 7px 12px;
  border-radius: 999px;
  transition: color 0.15s, background-color 0.15s;
}
.hdr__link:hover {
  color: var(--site-text);
  background: var(--site-accent-softer);
}
.hdr__link.is-active {
  color: var(--site-accent-text);
  background: var(--site-accent-soft);
}
.hdr__actions {
  display: flex;
  align-items: center;
  gap: 10px;
}
.hdr__search {
  display: inline-flex;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
  height: 38px;
  padding: 0 8px 0 12px;
  border-radius: 999px;
  border: 1px solid var(--site-border);
  background: var(--site-surface);
  color: var(--site-text-muted);
  font: 400 13.5px var(--site-sans);
  cursor: pointer;
  min-width: 190px;
  transition: border-color 0.15s, box-shadow 0.15s;
}
.hdr__search :deep(.v-icon) {
  flex-shrink: 0;
  display: block;
}
.hdr__search:hover {
  border-color: var(--site-accent-line);
  box-shadow: 0 0 0 4px var(--site-accent-softer);
}
.hdr__search-text {
  margin-right: auto;
}
.hdr__menu {
  display: none;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--site-text);
  border-radius: 8px;
  cursor: pointer;
}
@media (max-width: 1100px) {
  .hdr__nav {
    display: none;
  }
  .hdr__actions {
    margin-left: auto;
  }
}
@media (max-width: 900px) {
  .hdr__menu {
    display: inline-flex;
  }
}
@media (max-width: 640px) {
  .hdr__search {
    min-width: 38px;
    width: 38px;
    padding: 0;
    justify-content: center;
    gap: 0;
  }
  .hdr__search-text,
  .hdr__search :deep(.v-kbd),
  .hdr__cta {
    display: none;
  }
}
</style>
