<script setup lang="ts">
const open = useSearchOpen()
const query = ref('')
const { byCategory, categories, pathFor } = useDocsIndex()
const IA_ALL = [...IA_PAGES, ...A2UI_PAGES]
const router = useRouter()

const CAT_ICON: Record<string, string> = Object.fromEntries(categories.map((c) => [c.id, c.icon ?? 'file']))

const baseGroups = computed(() => [
  {
    id: 'pages',
    label: 'Guias',
    items: GUIDE_PAGES.map((g) => ({ id: `page:${g.to}`, label: g.title, icon: g.icon, keywords: g.description.split(/\W+/) })),
  },
  {
    id: 'ia-pages',
    label: 'IA e A2UI',
    items: IA_ALL.map((g) => ({ id: `page:${g.to}`, label: g.title, icon: g.icon, keywords: ['ia', 'a2ui', 'agente', ...g.description.split(/\W+/)] })),
  },
  ...byCategory
    .filter((c) => c.items.length)
    .map((c) => ({
      id: `cat:${c.id}`,
      label: c.label,
      items: c.items.map((e) => ({
        id: `comp:${e.slug}`,
        label: e.kind === 'module' ? e.name : `${e.name}${e.title && e.title !== e.name.slice(1) ? ' — ' + e.title : ''}`,
        icon: CAT_ICON[c.id] ?? 'file',
        keywords: [e.name, e.title, c.label, e.libCategory ?? '', ...(e.description || '').split(/\s+/).slice(0, 12)],
      })),
    })),
])

/**
 * O VCommandPalette mantém a ordem dos grupos e também casa por palavras-chave da descrição.
 * Com uma busca ativa, os itens cujo nome casa com o termo sobem para um grupo próprio no topo
 * (prefixo antes de substring), para "sel" trazer VSelect antes de VCheckbox.
 */
const groups = computed(() => {
  const q = query.value.trim().toLowerCase().replace(/^v(?=[a-z])/, '')
  if (!q) return baseGroups.value
  const norm = (label: string) => label.split(' — ')[0]!.toLowerCase().replace(/^v(?=[a-z])/, '')
  const best: { item: any; rank: number }[] = []
  const rest = baseGroups.value.map((g) => ({
    ...g,
    items: g.items.filter((it) => {
      const n = norm(it.label)
      const rank = n.startsWith(q) ? 0 : n.includes(q) ? 1 : -1
      if (rank < 0) return true
      best.push({ item: it, rank })
      return false
    }),
  }))
  if (!best.length) return baseGroups.value
  best.sort((a, b) => a.rank - b.rank || a.item.label.length - b.item.label.length)
  return [{ id: 'best', label: 'Melhores correspondências', items: best.map((b) => b.item) }, ...rest.filter((g) => g.items.length)]
})

const paths = computed(() => {
  const m = new Map<string, string>()
  for (const c of byCategory) for (const e of c.items) m.set(`comp:${e.slug}`, pathFor(e))
  for (const g of [...GUIDE_PAGES, ...IA_ALL]) m.set(`page:${g.to}`, g.to)
  return m
})

function onSelect(item: { id: string } | string) {
  const id = typeof item === 'string' ? item : item?.id
  const to = paths.value.get(id)
  open.value = false
  query.value = ''
  if (to) router.push(to)
}

function onKey(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    open.value = !open.value
  }
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
const isMac = ref(false)
onMounted(() => (isMac.value = /Mac|iPhone|iPad/.test(navigator.platform)))
</script>

<template>
  <ClientOnly>
    <VCommandPalette
      v-model="open"
      v-model:query="query"
      class="site-search"
      :items="groups"
      size="lg"
      placeholder="Buscar componentes e páginas…"
      :shortcut-label="isMac ? '⌘K' : 'Ctrl K'"
      empty-title="Nada encontrado"
      empty-hint="Tente outro termo — ex.: select, tema, tokens."
      search-label="Buscar na documentação"
      aria-label="Busca da documentação"
      @select="onSelect"
    >
      <template #trigger><span hidden /></template>
    </VCommandPalette>
  </ClientOnly>
</template>
