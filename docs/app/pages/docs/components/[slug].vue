<script setup lang="ts">
import a2uiWaves from '~/generated/a2ui-waves.json'
import { hasStructuredPlaygroundSlots, hasPlaygroundPreview, playgroundSlotText } from '~/utils/playgroundSlots'
import ModuleDemo from '~/components/docs/ModuleDemo.vue'
import { md } from '~/utils/md'
import { buildSnippet } from '~/utils/snippet'
import { resolveAliases, type StoryRender } from '~/utils/story'

definePageMeta({ layout: 'docs' })

const loaders = import.meta.glob('../../../generated/components/*.json', { import: 'default' })
const bySlug: Record<string, () => Promise<unknown>> = {}
for (const [path, load] of Object.entries(loaders)) {
  const file = path.split('/').pop()!.replace(/\.json$/, '')
  bySlug[file.toLowerCase()] = load as () => Promise<unknown>
}

interface Story {
  key: string
  name: string
  description: string
  args: Record<string, unknown> | null
  render: StoryRender | null
}
interface Meta {
  name: string
  slug: string
  kind?: string
  category: string
  parent: string | null
  implemented: boolean
  exported: boolean
  source?: string
  typesFile?: string | null
  storyFile?: string | null
  title: string
  description: string
  tagline?: string
  props: any[]
  events: any[]
  slots: { name: string; props: string[] }[]
  defaults: Record<string, unknown>
  hasModel: boolean
  stories: Story[]
  playgroundArgs: Record<string, unknown>
  docs: { accessibility?: string; states?: string; motion?: string; anatomy?: string } | null
  api?: { kind: string; name: string; signature: string; description: string; exported: boolean }[]
  usageNotes?: string
  example?: string
  returns?: { name: string; type: string; description: string }[]
  demo?: boolean
}

const route = useRoute()
const slug = computed(() => String(route.params.slug || '').toLowerCase())

const { data: meta } = await useAsyncData(
  () => `component-${slug.value}`,
  async () => {
    const load = bySlug[slug.value]
    if (!load) return null
    return (await load()) as Meta
  },
  { watch: [slug] },
)

if (!meta.value) {
  throw createError({ statusCode: 404, statusMessage: 'Componente não encontrado', fatal: false })
}

const { categories, components: allEntries } = useDocsIndex()
const categoryLabel = computed(() => categories.find((c) => c.id === meta.value?.category)?.label ?? meta.value?.category)
const navParent = computed(() => {
  const e = allEntries.find((x) => x.name === meta.value?.name)
  const p = e?.navParent ?? meta.value?.parent
  return p ? allEntries.find((x) => x.name === p) ?? null : null
})
const a2ui = computed(() => (meta.value ? (a2uiWaves as Record<string, { wave: string; a2ui: string | null; note: string }>)[meta.value.name] : undefined))

useHead(() => ({
  title: meta.value ? `${meta.value.name} · Nova UI` : 'Nova UI',
  meta: [{ name: 'description', content: meta.value?.description ?? '' }],
}))

const isModule = computed(() => meta.value?.kind === 'module')
const hasDefaultSlot = computed(() => !!meta.value?.slots.some((s) => s.name === 'default'))
const hasLabelProp = computed(() => !!meta.value?.props.some((p) => p.name === 'label'))
// Texto de exemplo para o slot default. Componentes com `panels` (VTabs) usam o slot como painel e já
// mostram o valor selecionado por padrão; injetar o título ali só poluiria o exemplo.
const hasPanels = computed(() => !!meta.value?.props.some((p) => p.name === 'panels'))
const defaultSlotText = computed(() => {
  if (!hasDefaultSlot.value || hasLabelProp.value || hasPanels.value) return ''
  const name = meta.value?.name || ''
  return playgroundSlotText(name, meta.value?.title || name)
})
const showSlotTextControl = computed(() => hasDefaultSlot.value && !hasStructuredPlaygroundSlots(meta.value?.name || ''))
const hasControls = computed(() => !!meta.value?.props.some((p) => p.control?.kind && p.control.kind !== 'none'))
const showPlayground = computed(
  () => !!meta.value?.implemented && !isModule.value && (hasControls.value || hasPlaygroundPreview(meta.value.name)),
)
const hasUsage = computed(() => !!(meta.value?.example || meta.value?.usageNotes || (meta.value?.returns && meta.value.returns.length)))
const hasDemo = computed(() => !!isModule.value && !!meta.value?.demo)

const usage = computed(() => {
  const m = meta.value
  if (!m) return ''
  if (isModule.value) {
    const fns = (m.api || []).filter((a) => a.exported && a.kind === 'function').map((a) => a.name)
    return `import { ${fns.slice(0, 4).join(', ') || m.name} } from 'vueui-nova-kit'`
  }
  return `<script setup lang="ts">\nimport { ${m.name} } from 'vueui-nova-kit'\n<\/script>`
})

function literal(v: unknown): string {
  return JSON.stringify(v, null, 2)
    .replace(/"([A-Za-z_$][\w$]*)":/g, '$1:')
    .replace(/"/g, "'")
    // datas dos exemplos: { $date: '2024-04-01T00:00:00' } → new Date('2024-04-01T00:00:00')
    .replace(/\{\s*\$date:\s*'([^']+)'\s*\}/g, "new Date('$1')")
}

function storyCode(s: Story): string {
  const m = meta.value!
  if (!s.render) {
    return buildSnippet({ name: m.name, values: s.args || {}, defaults: m.defaults, hasModel: m.hasModel })
  }
  const r = resolveAliases(s.render)
  const decls: string[] = []
  for (const [k, v] of Object.entries(r.state || {})) {
    const kind = r.kinds?.[k]
    if (kind === 'ref') decls.push(`const ${k} = ref(${literal(v)})`)
    else if (kind === 'reactive') decls.push(`const ${k} = reactive(${literal(v)})`)
    else decls.push(`const ${k} = ${literal(v)}`)
  }
  for (const [k, src] of Object.entries(r.fns || {})) decls.push(`const ${k} = ${src}`)
  const used = [...new Set((r.template.match(/<(V[A-Z]\w*)/g) || []).map((t) => t.slice(1)))]
  const needsRef = Object.values(r.kinds || {}).some((k) => k === 'ref')
  const needsReactive = Object.values(r.kinds || {}).some((k) => k === 'reactive')
  const vueImports = [needsRef && 'ref', needsReactive && 'reactive'].filter(Boolean)
  const script = [
    vueImports.length ? `import { ${vueImports.join(', ')} } from 'vue'` : '',
    used.length ? `import { ${used.join(', ')} } from 'vueui-nova-kit'` : '',
    decls.length ? '\n' + decls.join('\n') : '',
  ]
    .filter(Boolean)
    .join('\n')
  return `<script setup lang="ts">\n${script}\n<\/script>\n\n<template>\n${r.template
    .split('\n')
    .map((l) => '  ' + l)
    .join('\n')}\n</template>`
}

const sections = computed(() => {
  const m = meta.value
  const out: { id: string; label: string }[] = []
  if (!m) return out
  if (hasUsage.value) out.push({ id: 'uso', label: 'Uso' })
  if (hasDemo.value) out.push({ id: 'demo', label: 'Demo' })
  if (showPlayground.value) out.push({ id: 'playground', label: 'Playground' })
  if (m.stories?.length) out.push({ id: 'exemplos', label: 'Exemplos' })
  if (isModule.value && m.api?.length) out.push({ id: 'api', label: 'API' })
  if (m.docs?.accessibility) out.push({ id: 'acessibilidade', label: 'Acessibilidade' })
  if (m.docs?.states) out.push({ id: 'estados', label: 'Estados' })
  if (m.docs?.motion) out.push({ id: 'motion', label: 'Motion' })
  if (m.docs?.anatomy) out.push({ id: 'anatomia', label: 'Anatomia' })
  if (m.implemented && !isModule.value) out.push({ id: 'props', label: 'Props' }, { id: 'events', label: 'Events' }, { id: 'slots', label: 'Slots' })
  return out
})
</script>

<template>
  <article v-if="meta" class="cp" :key="meta.slug">
    <header class="cp__head">
      <p class="eyebrow">
        <NuxtLink v-if="meta.category === 'ia'" to="/docs/ia" class="cp__crumb">{{ categoryLabel }}</NuxtLink>
        <template v-else>{{ categoryLabel }}</template>
        <template v-if="navParent"> · parte de <NuxtLink :to="`/docs/components/${navParent.slug}`" class="cp__crumb">{{ navParent.name }}</NuxtLink></template>
      </p>
      <h1 class="cp__title serif">{{ meta.name }}</h1>
      <div class="cp__badges">
        <VBadge v-if="isModule" variant="primary">Composable / módulo</VBadge>
        <VBadge v-else variant="primary">Componente</VBadge>
        <VBadge v-if="meta.hasModel" variant="subtle">v-model</VBadge>
        <VBadge v-if="meta.stories?.length" variant="subtle">{{ meta.stories.length }} exemplos</VBadge>
        <VBadge v-if="meta.props?.length" variant="subtle">{{ meta.props.length }} props</VBadge>
        <NuxtLink v-if="a2ui && a2ui.wave !== 'fora' && a2ui.a2ui" :to="`/docs/ia/a2ui/galeria#${a2ui.a2ui.toLowerCase()}`" class="cp__a2ui" :title="a2ui.note || 'No catálogo A2UI: veja na galeria'">
          <VBadge variant="success">A2UI · {{ a2ui.a2ui }}</VBadge>
        </NuxtLink>
      </div>
      <p v-if="meta.description" class="cp__lead" v-html="inlineMd(meta.description)" />
      <nav v-if="sections.length > 2" class="cp__toc" aria-label="Nesta página">
        <a v-for="s in sections" :key="s.id" :href="`#${s.id}`">{{ s.label }}</a>
      </nav>
    </header>

    <CodeBlock v-if="meta.implemented" :code="usage" :lang="isModule ? 'ts' : 'vue'" title="Importação" compact class="cp__usage" />

    <section v-if="hasUsage" class="cp__section">
      <h2 id="uso">Uso</h2>
      <div v-if="meta.usageNotes" class="cp__md prose-lite" v-html="md(meta.usageNotes)" />
      <CodeBlock v-if="meta.example" :code="meta.example" :lang="isModule ? 'ts' : 'vue'" title="Exemplo" class="cp__example" />
      <div v-if="meta.returns?.length" class="cp__returns">
        <h3>Retorno</h3>
        <table role="table">
          <thead role="rowgroup">
            <tr role="row"><th role="columnheader">Nome</th><th role="columnheader">Tipo</th><th role="columnheader">Descrição</th></tr>
          </thead>
          <tbody role="rowgroup">
            <tr v-for="r in meta.returns" :key="r.name" role="row">
              <td role="cell"><code>{{ r.name }}</code></td>
              <td role="cell"><code>{{ r.type }}</code></td>
              <td role="cell" v-html="inlineMd(r.description)" />
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section v-if="hasDemo" class="cp__section">
      <h2 id="demo">Demo</h2>
      <p class="cp__hint">Exemplo ao vivo usando o próprio composable ou módulo, com componentes da lib.</p>
      <ClientOnly>
        <ModuleDemo :name="meta.name" />
        <template #fallback><div class="cp__skeleton cp__skeleton--sm" /></template>
      </ClientOnly>
    </section>

    <template v-if="meta.implemented">
      <section v-if="showPlayground" class="cp__section">
        <h2 id="playground">Playground</h2>
        <p v-if="hasControls && meta.typesFile" class="cp__hint">Os controles abaixo são gerados a partir das props declaradas em <code>{{ meta.typesFile.split('/').pop() }}</code>; o código acompanha cada mudança.</p>
        <p v-else class="cp__hint">Preview ao vivo{{ meta.parent ? ` no contexto de ${meta.parent}` : '' }}.</p>
        <ClientOnly>
          <Playground
            :name="meta.name"
            :props-meta="meta.props"
            :defaults="meta.defaults"
            :initial="meta.playgroundArgs || {}"
            :has-model="meta.hasModel"
            :has-default-slot="showSlotTextControl"
            :default-slot-text="defaultSlotText"
          />
          <template #fallback><div class="cp__skeleton" /></template>
        </ClientOnly>
      </section>

      <section v-if="isModule && meta.api?.length" class="cp__section">
        <h2 id="api">API</h2>
        <div class="cp__api">
          <div v-for="a in meta.api.filter((x) => x.exported)" :key="a.name" class="cp__api-item">
            <div class="cp__api-name"><VTag variant="soft">{{ a.kind }}</VTag> <code>{{ a.name }}</code></div>
            <p v-if="a.description" class="cp__api-desc" v-html="inlineMd(a.description)" />
            <CodeBlock :code="a.signature" lang="ts" compact />
          </div>
        </div>
      </section>

      <section v-if="meta.stories?.length" class="cp__section">
        <h2 id="exemplos">Exemplos</h2>
        <p class="cp__hint">Variantes, tamanhos e estados, extraídos das stories da biblioteca.</p>
        <div class="cp__stories">
          <div v-for="s in meta.stories" :id="`ex-${s.key}`" :key="s.key" class="story">
            <div class="story__head">
              <h3>{{ s.name }}</h3>
              <div v-if="s.description" class="story__desc" v-html="md(s.description)" />
            </div>
            <div class="story__stage">
              <ClientOnly>
                <LiveStory :component="meta.name" :render="s.render" :args="s.args" :has-model="meta.hasModel" :slot-text="defaultSlotText" />
                <template #fallback><div class="cp__skeleton cp__skeleton--sm" /></template>
              </ClientOnly>
            </div>
            <details class="story__code">
              <summary>Ver código</summary>
              <CodeBlock :code="storyCode(s)" compact />
            </details>
          </div>
        </div>
      </section>

      <section v-if="meta.docs?.accessibility" class="cp__section prose-lite">
        <h2 id="acessibilidade">Acessibilidade</h2>
        <div class="cp__md" v-html="md(meta.docs.accessibility)" />
      </section>
      <section v-if="meta.docs?.states" class="cp__section prose-lite">
        <h2 id="estados">Estados</h2>
        <div class="cp__md" v-html="md(meta.docs.states)" />
      </section>
      <section v-if="meta.docs?.motion" class="cp__section prose-lite">
        <h2 id="motion">Motion</h2>
        <div class="cp__md" v-html="md(meta.docs.motion)" />
        <p class="cp__hint">As durações vêm dos tokens <code>--v-motion-*</code> e as curvas dos <code>--v-ease-*</code>. Com <code>prefers-reduced-motion</code>, as durações vão a zero.</p>
      </section>

      <section v-if="meta.docs?.anatomy" class="cp__section prose-lite">
        <h2 id="anatomia">Anatomia</h2>
        <div class="cp__md" v-html="md(meta.docs.anatomy)" />
      </section>

      <section v-if="!isModule" class="cp__section">
        <ApiTables :props="meta.props" :events="meta.events" :slots="meta.slots" />
      </section>

      <p class="cp__source">
        Fonte: <code>{{ meta.source }}</code>
        <template v-if="meta.typesFile"> · tipos: <code>{{ meta.typesFile }}</code></template>
      </p>
    </template>
  </article>
</template>

<style scoped>
.cp {
  max-width: 980px;
}
.cp__head {
  margin-bottom: 28px;
}
.cp__title {
  font-size: clamp(42px, 5vw, 60px);
  line-height: 1.02;
  margin: 6px 0 14px;
}
.cp__badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 16px;
}
.cp__lead {
  font-size: 17px;
  color: var(--site-text-muted);
  max-width: 720px;
  margin: 0 0 20px;
}
.cp__toc {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 18px;
  font-size: 13px;
  padding-top: 14px;
  border-top: 1px solid var(--site-border);
}
.cp__toc a {
  text-decoration: none;
  color: var(--site-text-muted);
}
.cp__toc a:hover {
  color: var(--site-accent-text);
}
.cp__usage {
  margin-bottom: 8px;
}
.cp__section {
  margin-top: 48px;
}
.cp__section h2 {
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.01em;
  margin: 0 0 6px;
}
.cp__hint {
  color: var(--site-text-muted);
  font-size: 14px;
  margin: 0 0 18px;
}
.cp__skeleton {
  height: 420px;
  border-radius: var(--site-radius);
  background: var(--site-accent-softer);
  border: 1px solid var(--site-border);
}
.cp__skeleton--sm {
  height: 120px;
  border: 0;
}
.cp__stories {
  display: grid;
  /* coluna explícita: uma linha de código comprida não alarga o cartão além da página */
  grid-template-columns: minmax(0, 1fr);
  gap: 20px;
}
.story {
  min-width: 0;
  border: 1px solid var(--site-border);
  border-radius: var(--site-radius);
  background: var(--site-surface);
  overflow: hidden;
}
.story__head {
  padding: 16px 20px 0;
}
.story__head h3 {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
}
.story__desc {
  font-size: 13.5px;
  color: var(--site-text-muted);
}
.story__desc :deep(p) {
  margin: 4px 0 0;
}
.story__stage {
  margin: 14px 20px;
  padding: 32px 24px;
  border-radius: calc(var(--site-radius) - 4px);
  background:
    radial-gradient(circle at 1px 1px, color-mix(in srgb, var(--v-color-primary-500) 14%, transparent) 1px, transparent 0) 0 0 / 18px 18px,
    var(--site-accent-softer);
  min-height: 120px;
  display: flex;
  align-items: center;
  overflow: auto;
}
.story__code {
  border-top: 1px solid var(--site-border);
}
.story__code summary {
  cursor: pointer;
  padding: 10px 20px;
  font-size: 13px;
  font-weight: 500;
  color: var(--site-accent-text);
  user-select: none;
}
.story__code[open] summary {
  border-bottom: 1px solid var(--site-border);
}
.story__code :deep(.code) {
  border: 0;
  border-radius: 0;
}
.prose-lite :deep(p),
.prose-lite :deep(li) {
  color: var(--site-text);
  max-width: 760px;
}
.prose-lite :deep(table) {
  width: 100%;
  border-collapse: collapse;
  font-size: 13.5px;
  margin-top: 8px;
}
.prose-lite :deep(th),
.prose-lite :deep(td) {
  text-align: left;
  padding: 9px 12px;
  border-bottom: 1px solid var(--site-border);
}
.prose-lite :deep(th) {
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--site-text-muted);
  font-weight: 600;
}
.cp__api {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
}
.cp__api-item {
  min-width: 0;
}
.cp__api-name {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}
.cp__api-desc {
  margin: 0 0 8px;
  color: var(--site-text-muted);
  font-size: 14px;
}
.cp__source {
  margin-top: 48px;
  font-size: 12.5px;
  color: var(--site-text-muted);
  word-break: break-all;
}
.cp__source code {
  white-space: normal;
}
/* tabelas vindas do markdown das docs da lib: rolam na horizontal em telas estreitas */
.cp__md {
  overflow-x: auto;
}
.cp__example {
  margin-top: 12px;
}
.cp__returns {
  margin-top: 20px;
  overflow-x: auto;
}
.cp__returns h3 {
  font-size: 15px;
  margin: 0 0 8px;
}
.cp__returns table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13.5px;
}
.cp__returns th,
.cp__returns td {
  text-align: left;
  padding: 9px 12px;
  border-bottom: 1px solid var(--site-border);
  vertical-align: top;
}
.cp__returns th {
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--site-text-muted);
  font-weight: 600;
}

.cp__crumb {
  color: inherit;
  text-decoration: none;
}
.cp__crumb:hover {
  text-decoration: underline;
}
.cp__a2ui {
  text-decoration: none;
}
.cp__title,
.cp__lead,
.story__desc {
  overflow-wrap: anywhere;
}
/* Código no meio do texto pode ser longo (uma união de tipos, uma lista de ícones):
   quebra dentro do parágrafo em vez de empurrar a linha para fora da página. */
.cp__lead :deep(code),
.cp__hint :deep(code),
.cp__api-desc :deep(code),
.story__desc :deep(code),
.prose-lite :deep(p code),
.prose-lite :deep(li code) {
  white-space: normal;
  overflow-wrap: anywhere;
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
}
.cp__lead :deep(code),
.cp__api-desc :deep(code),
.cp__returns :deep(code) {
  font-size: 0.92em;
}
/* Celular: nome longo cabe no título e o palco do exemplo ganha largura útil. */
@media (max-width: 640px) {
  .cp__title {
    font-size: clamp(28px, 9vw, 42px);
  }
  .cp__section {
    margin-top: 36px;
  }
  .story__head {
    padding: 14px 14px 0;
  }
  .story__stage {
    margin: 12px 10px;
    padding: 20px 12px;
  }
  .story__code summary {
    padding: 10px 14px;
  }
  /* Tabelas do markdown (Motion, estados): cada linha vira um bloco, primeira célula em destaque
     e as outras em sequência. Quatro colunas não cabem em 390px sem cortar a última. */
  .prose-lite :deep(table),
  .prose-lite :deep(tbody),
  .prose-lite :deep(tr) {
    display: block;
  }
  .prose-lite :deep(thead) {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
  .prose-lite :deep(tbody tr) {
    padding: 10px 0;
    border-bottom: 1px solid var(--site-border);
  }
  .prose-lite :deep(td) {
    display: inline;
    padding: 0;
    border: 0;
    color: var(--site-text-muted);
    overflow-wrap: anywhere;
  }
  .prose-lite :deep(td:first-child) {
    display: block;
    margin-bottom: 2px;
    color: var(--site-text);
    font-weight: 600;
  }
  .prose-lite :deep(td + td + td)::before {
    content: ' · ';
  }
  .prose-lite :deep(td code) {
    white-space: normal;
  }
  /* Tabela de retorno: cada linha vira um bloco, sem rolagem lateral. */
  .cp__returns table,
  .cp__returns tbody,
  .cp__returns tr,
  .cp__returns td {
    display: block;
  }
  .cp__returns thead {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
  .cp__returns tr {
    padding: 12px 0;
    border-bottom: 1px solid var(--site-border);
  }
  .cp__returns td {
    padding: 2px 0;
    border: 0;
    overflow-wrap: anywhere;
  }
  .cp__returns td code {
    white-space: normal;
  }
}
</style>
