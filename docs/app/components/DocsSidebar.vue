<script setup lang="ts">
import a2uiData from '~/generated/a2ui.json'

const a2uiVersion = a2uiData.package.version
const emit = defineEmits<{ navigate: [] }>()
const { byCategory, pathFor } = useDocsIndex()
const route = useRoute()
const q = ref('')
const searchOpen = useSearchOpen()

const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const match = (...fields: (string | undefined | null)[]) => {
  const t = norm(q.value.trim())
  return !t || fields.some((f) => f && norm(f).includes(t))
}
const pages = computed(() => GUIDE_PAGES.filter((g) => match(g.title, g.description)))
const iaCategory = byCategory.find((c) => c.id === 'ia')
const iaPages = computed(() => IA_PAGES.filter((g) => match(g.title, g.description, 'ia agente')))
const a2uiPages = computed(() => A2UI_PAGES.filter((g) => match(g.title, g.description, 'a2ui')))
const iaItems = computed(() => (iaCategory?.items ?? []).filter((e) => match(e.name, e.title, e.description, 'ia')))
const groups = computed(() =>
  byCategory
    .filter((c) => c.id !== 'ia')
    .map((c) => {
      const items = c.items.filter((e) => match(e.name, e.title, e.description, c.label))
      // filhos aparecem logo abaixo do pai; com filtro ativo, o filho sozinho continua visível
      const visible = new Set(items.map((e) => e.name))
      return {
        ...c,
        items: c.items,
        roots: items.filter((e) => !e.navParent || !visible.has(e.navParent)),
        childrenOf: (name: string) => items.filter((e) => e.navParent === name),
      }
    })
    .filter((c) => c.roots.length),
)
const iaTotal = computed(() => iaPages.value.length + a2uiPages.value.length + iaItems.value.length)
const total = computed(() => pages.value.length + iaTotal.value + groups.value.reduce((n, g) => n + g.roots.length, 0))
const isActive = (to: string) => route.path === to
</script>

<template>
  <aside class="sb" aria-label="Navegação da documentação">
    <div class="sb__search">
      <!-- VSearchField usa useAnchoredOverlay, que acessa window no setup: renderiza só no cliente -->
      <ClientOnly>
        <template #fallback><div class="sb__search-ph" aria-hidden="true" /></template>
        <VSearchField
        v-model="q"
        size="sm"
        placeholder="Filtrar…"
        aria-label="Filtrar componentes e páginas"
        :shortcut="true"
        shortcut-keys="⌘K"
        data-test="sidebar-search"
        @shortcut="searchOpen = true"
        />
      </ClientOnly>
    </div>
    <nav class="sb__nav">
      <p v-if="!total" class="sb__empty">Nada encontrado para “{{ q }}”.</p>
      <div v-if="pages.length" class="sb__group">
        <p class="sb__title">Guias</p>
        <NuxtLink v-for="g in pages" :key="g.to" :to="g.to" class="sb__link" :class="{ 'is-active': isActive(g.to) }" @click="emit('navigate')">{{ g.title }}</NuxtLink>
      </div>

      <div v-if="iaTotal" class="sb__group sb__group--ia" data-test="sidebar-ia">
        <p class="sb__title">IA <span>{{ (iaCategory?.items.length ?? 0) }} + A2UI</span></p>
        <NuxtLink v-for="g in iaPages" :key="g.to" :to="g.to" class="sb__link" :class="{ 'is-active': isActive(g.to) }" @click="emit('navigate')">{{ g.title }}</NuxtLink>
        <template v-if="iaItems.length">
          <p class="sb__sub">Componentes de IA</p>
          <NuxtLink v-for="e in iaItems" :key="e.slug" :to="pathFor(e)" class="sb__link" :class="{ 'is-active': isActive(pathFor(e)) }" @click="emit('navigate')">{{ e.name }}</NuxtLink>
        </template>
        <template v-if="a2uiPages.length">
          <p class="sb__sub">A2UI <small class="sb__status">{{ a2uiVersion }}</small></p>
          <NuxtLink v-for="g in a2uiPages" :key="g.to" :to="g.to" class="sb__link" :class="{ 'is-active': isActive(g.to) }" @click="emit('navigate')">{{ g.title }}</NuxtLink>
        </template>
      </div>

      <div v-for="c in groups" :key="c.id" class="sb__group" :data-test="`sidebar-group-${c.id}`">
        <p class="sb__title">{{ c.label }} <span>{{ c.items.filter((e) => !e.navParent).length }}</span></p>
        <template v-for="e in c.roots" :key="e.slug">
          <NuxtLink
            :to="pathFor(e)"
            class="sb__link"
            :class="{ 'is-active': isActive(pathFor(e)), 'is-orphan': !!e.navParent }"
            @click="emit('navigate')"
          >
            {{ e.name }}
          </NuxtLink>
          <div v-if="c.childrenOf(e.name).length" class="sb__children" :aria-label="`Partes de ${e.name}`" role="group">
            <NuxtLink
              v-for="k in c.childrenOf(e.name)"
              :key="k.slug"
              :to="pathFor(k)"
              class="sb__link is-child"
              :class="{ 'is-active': isActive(pathFor(k)) }"
              @click="emit('navigate')"
            >
              {{ k.name }}
            </NuxtLink>
          </div>
        </template>
      </div>
    </nav>
  </aside>
</template>

<style scoped>
.sb {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
}
.sb__search {
  padding: 16px 16px 8px;
}
.sb__search-ph {
  height: 32px;
  border: 1px solid var(--site-border);
  border-radius: var(--v-radius-md);
  background: var(--site-surface);
}
.sb__nav {
  flex: 1;
  overflow-y: auto;
  padding: 4px 10px 40px;
  scrollbar-width: thin;
}
.sb__group {
  margin-top: 18px;
}
.sb__title {
  margin: 0 0 6px;
  padding: 0 10px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--site-text-muted);
  display: flex;
  justify-content: space-between;
}
.sb__title span {
  font-weight: 500;
  opacity: 0.7;
}
.sb__link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 10px;
  border-radius: 8px;
  font-size: 13.5px;
  color: var(--site-text);
  text-decoration: none;
  transition: background-color 0.12s, color 0.12s;
}
.sb__link:hover {
  background: var(--site-accent-softer);
}
.sb__link.is-active {
  background: var(--site-accent-soft);
  color: var(--site-accent-text);
  font-weight: 600;
  box-shadow: inset 2px 0 0 var(--v-color-primary);
}
.sb__children {
  margin: 1px 0 4px 18px;
  padding-left: 6px;
  border-left: 1px solid var(--site-border);
}
.sb__link.is-child {
  padding-left: 10px;
  font-size: 13px;
  color: var(--site-text-muted);
}
.sb__link.is-orphan {
  padding-left: 22px;
}
.sb__sub {
  margin: 10px 0 4px;
  padding: 0 10px;
  font-size: 11px;
  font-weight: 500;
  color: var(--site-text-muted);
  display: flex;
  align-items: center;
  gap: 6px;
}
.sb__status {
  font-size: 10px;
  border: 1px dashed var(--site-accent-line);
  color: var(--site-accent-text);
  border-radius: 99px;
  padding: 0 6px;
}
.sb__group--ia {
  margin-top: 14px;
  padding: 8px 0 6px;
  border-radius: 10px;
  background: var(--site-accent-softer);
  border: 1px solid var(--site-accent-line);
}
.sb__link.is-child.is-active {
  color: var(--site-accent-text);
}
.sb__empty {
  font-size: 13px;
  color: var(--site-text-muted);
  padding: 8px 10px;
}
</style>
