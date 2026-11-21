<script setup lang="ts">
import a2ui from '~/generated/a2ui.json'

definePageMeta({ layout: 'docs' })
useHead({ title: 'A2UI — catálogo · Nova UI' })

const md = inlineMd
const q = ref('')
const kind = ref('todos')
const kindOptions = [
  { value: 'todos', label: `Todos (${a2ui.catalog.components.length})` },
  { value: 'lib', label: `Da lib (${a2ui.catalog.components.filter((c) => !c.primitive).length})` },
  { value: 'primitivos', label: `Primitivos (${a2ui.catalog.components.filter((c) => c.primitive).length})` },
]
const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const list = computed(() =>
  a2ui.catalog.components.filter((c) => {
    if (kind.value === 'lib' && c.primitive) return false
    if (kind.value === 'primitivos' && !c.primitive) return false
    const t = norm(q.value.trim())
    return !t || norm(`${c.name} ${c.component ?? ''} ${c.description}`).includes(t)
  }),
)
const propType = (p: { type: string; enum?: unknown[] }) => (p.enum ? p.enum.map((e) => JSON.stringify(e)).join(' | ') : p.type)
const fmtDefault = (v: unknown) => (v === undefined ? '' : JSON.stringify(v))

const wave = ref('v1')
const waveOptions = [
  { value: 'v1', label: `no catálogo (${a2ui.mapping.filter((m) => m.wave === 'v1').length})` },
  { value: 'fora', label: `fora (${a2ui.mapping.filter((m) => m.wave === 'fora').length})` },
]
const mapRows = computed(() => a2ui.mapping.filter((m) => m.wave === wave.value))
const { byCategory } = useDocsIndex()
const groupOf = (slug: string | null) => byCategory.find((c) => c.items.some((i) => i.slug === slug))?.label ?? ''
</script>

<template>
  <div>
    <article class="prose a2c">
      <p class="eyebrow">IA · A2UI</p>
      <h1>Catálogo A2UI v1</h1>
      <p class="lead">
        Os componentes que um agente pode usar ao montar uma tela A2UI com a ui-nova. O catálogo é gerado do código da lib:
        props, enums e ícones vêm dos arquivos <code>*.types.ts</code>, e só as decisões (onda, nome, binding) são manuais.
      </p>
      <div class="a2c__dl">
        <VButton size="sm" variant="primary" @click="downloadFile(a2ui.catalog.url, 'ui-nova.catalog.v1.json')">Baixar catálogo JSON</VButton>
        <VButton size="sm" variant="secondary" @click="openTab('/a2ui/catalog/instructions.md')">Instruções para o LLM</VButton>
        <span class="a2c__id"><code>catalogId</code>: <code>{{ a2ui.catalog.catalogId }}</code> (decisão D3; domínio configurável por <code>A2UI_BASE_URL</code>)</span>
      </div>
      <p class="a2c__url">URL estável: <code>{{ a2ui.catalog.url }}</code></p>
    </article>

    <div class="a2c__tools">
      <ClientOnly>
        <VSearchField v-model="q" size="sm" placeholder="Filtrar por nome ou descrição…" aria-label="Filtrar catálogo" />
        <template #fallback><div class="a2c__ph" /></template>
      </ClientOnly>
      <VSegmentedControl v-model="kind" :options="kindOptions" size="sm" aria-label="Tipo de componente" />
    </div>

    <p v-if="!list.length" class="a2c__empty">Nenhum componente do catálogo para “{{ q }}”.</p>
    <VAccordion v-else multiple variant="divided" class="a2c__acc" aria-label="Componentes do catálogo">
      <VAccordionItem v-for="c in list" :key="c.name" :value="c.name">
        <template #title>
          <span class="a2c__title">
            <code class="a2c__name">{{ c.name }}</code>
            <span v-if="c.component" class="a2c__maps">→ {{ c.component }}</span>
            <VBadge v-if="c.primitive" size="sm" variant="neutral">primitivo</VBadge>
            <VBadge v-if="c.sensitive" size="sm" variant="warning">sensível · opt-in</VBadge>
            <span class="a2c__nprops">{{ c.props.length }} props</span>
          </span>
        </template>
        <div class="a2c__body">
          <p v-html="md(c.description)" />
          <p class="a2c__meta">
            <template v-if="c.slug">
              Componente da lib: <NuxtLink :to="`/docs/components/${c.slug}`">{{ c.component }}</NuxtLink>.
            </template>
            <template v-else>Primitivo do adapter, implementado com tokens, sem V* equivalente.</template>
            <template v-if="c.basicEquivalent"> No catálogo básico: <em>{{ c.basicEquivalent }}</em>.</template>
            <template v-if="c.bind"> Valor ligado em <code>{{ c.bind.as }}</code> (vira <code>v-model</code>).</template>
            <template v-if="c.extraBinds?.length"> Também ligados: <code v-for="b in c.extraBinds" :key="b.as" class="a2c__ev">{{ b.as }}</code>.</template>
            <template v-if="c.sensitive"> Input sensível (D11): só renderiza com <code>allowSensitive: true</code> no host.</template>
            <NuxtLink :to="`/docs/ia/a2ui/galeria#${c.name.toLowerCase()}`"> Ver na galeria</NuxtLink>.
            <template v-if="c.events"> Actions: <code v-for="(a, e) in c.events" :key="e" class="a2c__ev">{{ a }} ← {{ e }}</code>.</template>
            <template v-if="c.allowedParents"> Só vale dentro de: <code>{{ c.allowedParents.join(', ') }}</code>.</template>
            <template v-if="c.checkable"> Aceita <code>@checks</code>.</template>
          </p>
          <table class="a2c__props">
            <thead><tr><th>Prop</th><th>Tipo</th><th>Padrão</th><th>Descrição</th></tr></thead>
            <tbody>
              <tr v-for="p in c.props" :key="p.name">
                <td><code>{{ p.name }}</code><span v-if="p.required" class="a2c__req" title="obrigatória">*</span></td>
                <td class="a2c__type"><code>{{ propType(p) }}</code></td>
                <td><code v-if="fmtDefault(p.default)">{{ fmtDefault(p.default) }}</code></td>
                <td v-html="md(p.description || '')" />
              </tr>
            </tbody>
          </table>
        </div>
      </VAccordionItem>
    </VAccordion>

    <article class="prose a2c">
      <h2 id="mapeamento">Mapeamento dos 111 componentes</h2>
      <p>
        Como cada componente da lib aparece no catálogo. <strong>No catálogo</strong> são os componentes que o agente pode
        usar; <strong>fora</strong> são os que não cabem no protocolo (shell de app, composables, motion, drag-and-drop,
        upload de arquivo), cada um com o motivo.
      </p>
    </article>
    <div class="a2c__tools">
      <VSegmentedControl v-model="wave" :options="waveOptions" size="sm" aria-label="Grupo" />
    </div>
    <div class="prose a2c a2c--wide">
      <table>
        <thead><tr><th>ui-nova</th><th>Grupo na doc</th><th>Nome A2UI</th><th>Catálogo básico</th><th>Observação</th></tr></thead>
        <tbody>
          <tr v-for="m in mapRows" :key="m.name">
            <td><NuxtLink v-if="m.slug" :to="`/docs/components/${m.slug}`"><code>{{ m.name }}</code></NuxtLink><code v-else>{{ m.name }}</code></td>
            <td>{{ groupOf(m.slug) }}</td>
            <td><code v-if="m.a2ui">{{ m.a2ui }}</code><span v-else>—</span></td>
            <td>{{ m.basic || '—' }}</td>
            <td v-html="md(m.note)" />
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.a2c__dl {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.a2c__dl-link {
  text-decoration: none;
}
.a2c__id {
  font-size: 13px;
  color: var(--site-text-muted);
}
.a2c__url {
  font-size: 13px;
  color: var(--site-text-muted);
}
.a2c__tools {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
  margin: 24px 0 12px;
  max-width: 1000px;
}
.a2c__tools > :first-child {
  flex: 1 1 260px;
}
.a2c__ph {
  height: 32px;
}
.a2c__acc {
  max-width: 1000px;
}
.a2c__title {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.a2c__name {
  font-weight: 600;
}
.a2c__maps,
.a2c__nprops {
  font-size: 13px;
  color: var(--site-text-muted);
}
.a2c__body p {
  margin: 0 0 8px;
  font-size: 14px;
  line-height: 1.55;
}
.a2c__meta {
  color: var(--site-text-muted);
}
.a2c__ev {
  margin-right: 6px;
}
.a2c__props {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  margin: 8px 0 4px;
}
.a2c__props th,
.a2c__props td {
  text-align: left;
  padding: 7px 10px;
  border-bottom: 1px solid var(--site-border);
  vertical-align: top;
}
.a2c__props th {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--site-text-muted);
}
.a2c__type code {
  word-break: break-word;
  white-space: normal;
}
.a2c__req {
  color: var(--v-color-error-strong);
  margin-left: 2px;
}
.a2c--wide {
  max-width: 1000px;
}
.a2c__empty {
  color: var(--site-text-muted);
}
</style>
