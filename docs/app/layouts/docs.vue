<script setup lang="ts">
const mobileOpen = ref(false)
const route = useRoute()
watch(() => route.path, () => (mobileOpen.value = false))
</script>

<template>
  <div class="docs">
    <SiteHeader docs @menu="mobileOpen = !mobileOpen" />
    <div class="docs__body">
      <div class="docs__side" :class="{ 'is-open': mobileOpen }">
        <DocsSidebar @navigate="mobileOpen = false" />
      </div>
      <div v-if="mobileOpen" class="docs__scrim" aria-hidden="true" @click="mobileOpen = false" />
      <main id="conteudo" class="docs__main">
        <slot />
        <footer class="docs__foot">
          <span>vueui-nova-kit · documentação gerada a partir do código-fonte</span>
          <NuxtLink to="/">Voltar ao início</NuxtLink>
        </footer>
      </main>
    </div>
    <SearchPalette />
  </div>
</template>

<style scoped>
.docs__body {
  display: grid;
  grid-template-columns: 272px minmax(0, 1fr);
}
.docs__side {
  position: sticky;
  top: var(--site-header-h);
  height: calc(100vh - var(--site-header-h));
  border-right: 1px solid var(--site-border);
  background: color-mix(in srgb, var(--v-color-primary-500) 2.5%, var(--site-bg));
}
.docs__main {
  min-width: 0;
  padding: 40px clamp(20px, 4vw, 64px) 32px;
}
.docs__foot {
  margin-top: 96px;
  padding-top: 20px;
  border-top: 1px solid var(--site-border);
  display: flex;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  font-size: 13px;
  color: var(--site-text-muted);
}
.docs__scrim {
  display: none;
}
@media (max-width: 900px) {
  .docs__body {
    grid-template-columns: 1fr;
  }
  .docs__side {
    position: fixed;
    z-index: 45;
    top: var(--site-header-h);
    left: 0;
    width: min(300px, 86vw);
    background: var(--site-bg);
    transform: translateX(-102%);
    transition: transform 0.3s var(--site-ease);
  }
  .docs__side.is-open {
    transform: none;
    box-shadow: var(--site-shadow-float);
  }
  .docs__scrim {
    display: block;
    position: fixed;
    inset: var(--site-header-h) 0 0;
    z-index: 44;
    background: color-mix(in srgb, var(--v-color-bg) 50%, transparent);
  }
}
</style>
