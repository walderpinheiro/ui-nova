<script setup lang="ts">
import { createA2uiRuntime, type A2uiEnvelope } from '@vueui-nova/a2ui'
import a2ui from '~/generated/a2ui.json'
import gallery from '~/generated/a2ui-gallery.json'

definePageMeta({ layout: 'docs' })
useHead({ title: 'A2UI — galeria · Nova UI' })

const md = inlineMd
const byName = new Map(a2ui.catalog.components.map((c) => [c.name, c]))
const items = (gallery as A2uiEnvelope[]).map((msg) => {
  const name = String(msg.createSurface.surfaceId).replace(/^galeria_/, '')
  const meta = byName.get(name)
  const data = msg.createSurface.dataModel ?? {}
  return {
    name,
    surfaceId: msg.createSurface.surfaceId as string,
    meta,
    /** overlays (Modal, Sheet, Drawer) começam fechados: o botão abre pelo data model, como um agente faria */
    opener: data.aberto === false,
    json: JSON.stringify(msg, null, 2),
    msg,
  }
})

// um runtime por tema: a mesma amostra aparece em light e dark lado a lado
const themes = ['light', 'dark'] as const
const runtimes = Object.fromEntries(
  themes.map((t) => {
    const rt = createA2uiRuntime({ allowSensitive: true, onError: (e) => console.warn('[galeria]', e) })
    for (const it of items) rt.process(structuredClone(it.msg))
    return [t, rt]
  }),
) as Record<(typeof themes)[number], ReturnType<typeof createA2uiRuntime>>

const mode = ref<'ambos' | 'light' | 'dark'>('ambos')
const modeOptions = [
  { value: 'ambos', label: 'Light e dark' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
]
const shown = computed(() => (mode.value === 'ambos' ? themes : [mode.value]))

const q = ref('')
const kind = ref('todos')
const kindOptions = [
  { value: 'todos', label: `Todos (${items.length})` },
  { value: 'lib', label: `Da lib (${items.filter((i) => !i.meta?.primitive).length})` },
  { value: 'primitivos', label: `Primitivos (${items.filter((i) => i.meta?.primitive).length})` },
]
const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const list = computed(() =>
  items.filter((i) => {
    if (kind.value === 'lib' && i.meta?.primitive) return false
    if (kind.value === 'primitivos' && !i.meta?.primitive) return false
    const t = norm(q.value.trim())
    return !t || norm(`${i.name} ${i.meta?.component ?? ''} ${i.meta?.description ?? ''}`).includes(t)
  }),
)

function setOpen(surfaceId: string, value: boolean) {
  for (const t of themes) runtimes[t].process({ version: '1.0', updateDataModel: { surfaceId, path: '/aberto', value } })
}
function openIn(theme: (typeof themes)[number], surfaceId: string) {
  runtimes[theme].process({ version: '1.0', updateDataModel: { surfaceId, path: '/aberto', value: true } })
}
</script>

<template>
  <div>
    <article class="prose a2g">
      <p class="eyebrow">IA · A2UI</p>
      <h1>Galeria</h1>
      <p class="lead">
        Cada um dos {{ items.length }} componentes do catálogo v1, renderizado pelo {{ a2ui.package.name }} {{ a2ui.package.version }}
        a partir de uma mensagem <code>createSurface</code>. É o mesmo JSON que um agente enviaria; abra “JSON” em qualquer card para ver.
      </p>
      <p>
        As amostras ficam em <a href="/a2ui/catalog/gallery.json" target="_blank" rel="noopener"><code>/a2ui/catalog/gallery.json</code></a>
        e no pacote (<code>@vueui-nova/a2ui/gallery.json</code>), e o teste do pacote monta cada uma delas.
      </p>
    </article>

    <div class="a2g__tools">
      <ClientOnly>
        <VSearchField v-model="q" size="sm" placeholder="Filtrar por nome ou descrição…" aria-label="Filtrar galeria" />
        <template #fallback><div class="a2g__ph" /></template>
      </ClientOnly>
      <VSegmentedControl v-model="kind" :options="kindOptions" size="sm" aria-label="Tipo de componente" />
      <VSegmentedControl v-model="mode" :options="modeOptions" size="sm" aria-label="Tema da galeria" />
    </div>

    <p v-if="!list.length" class="a2g__empty">Nenhum componente para “{{ q }}”.</p>
    <div class="a2g__grid" :class="{ 'a2g__grid--single': mode !== 'ambos' }" data-test="a2ui-gallery">
      <section v-for="it in list" :id="it.name.toLowerCase()" :key="it.name" class="a2g__card" :data-component="it.name">
        <header class="a2g__head">
          <code class="a2g__name">{{ it.name }}</code>
          <NuxtLink v-if="it.meta?.slug" :to="`/docs/components/${it.meta.slug}`" class="a2g__maps">{{ it.meta.component }}</NuxtLink>
          <VBadge v-if="it.meta?.primitive" size="sm" variant="neutral">primitivo</VBadge>
          <VBadge v-if="it.meta?.sensitive" size="sm" variant="warning">sensível · opt-in</VBadge>
        </header>
        <p v-if="it.meta?.description" class="a2g__desc" v-html="md(it.meta.description)" />
        <div class="a2g__stages">
          <div v-for="t in shown" :key="t" class="a2g__stage" :data-theme="t" :data-stage="t">
            <span class="a2g__theme">{{ t }}</span>
            <VButton v-if="it.opener" size="sm" variant="secondary" @click="openIn(t, it.surfaceId)">Abrir {{ it.name }}</VButton>
            <ClientOnly>
              <A2uiSurface :runtime="runtimes[t]" :surface-id="it.surfaceId" />
              <template #fallback><p class="a2-empty">Carregando…</p></template>
            </ClientOnly>
          </div>
        </div>
        <VAccordion variant="divided" class="a2g__json">
          <VAccordionItem :value="`json-${it.name}`" title="JSON">
            <CodeBlock :code="it.json" lang="json" :title="`createSurface · ${it.surfaceId}`" compact />
            <VButton v-if="it.opener" size="sm" variant="ghost" @click="setOpen(it.surfaceId, false)">Fechar nas duas visualizações</VButton>
          </VAccordionItem>
        </VAccordion>
      </section>
    </div>
  </div>
</template>

<style scoped>
.a2g__tools {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
  margin: 24px 0 16px;
  max-width: 1100px;
}
.a2g__tools > :first-child {
  flex: 1 1 240px;
  min-width: 0;
}
.a2g__ph {
  height: 32px;
}
.a2g__empty {
  color: var(--site-text-muted);
}
.a2g__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
  max-width: 1100px;
}
.a2g__grid--single {
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr));
}
.a2g__card {
  min-width: 0;
  border: 1px solid var(--site-border);
  border-radius: var(--site-radius);
  background: var(--site-surface);
  padding: 14px;
  scroll-margin-top: 80px;
}
.a2g__head {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.a2g__name {
  font-size: 14px;
  font-weight: 600;
}
.a2g__maps {
  font-size: 12.5px;
  color: var(--site-text-muted);
}
.a2g__desc {
  margin: 6px 0 10px;
  font-size: 13px;
  color: var(--site-text-muted);
  line-height: 1.5;
}
.a2g__stages {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  gap: 10px;
}
.a2g__stage {
  position: relative;
  min-width: 0;
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 28px 14px 14px;
  border-radius: 10px;
  border: 1px solid var(--v-color-border, var(--site-border));
  background: var(--v-color-bg, var(--site-bg));
  color: var(--v-color-text, var(--site-text));
}
.a2g__theme {
  position: absolute;
  top: 6px;
  right: 10px;
  font-size: 10.5px;
  font-family: var(--site-mono);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--v-color-text-muted, var(--site-text-muted));
}
.a2g__json {
  margin-top: 10px;
}
</style>
