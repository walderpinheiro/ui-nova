<script setup lang="ts">
import examples from '~/generated/a2ui-examples.json'
import a2ui from '~/generated/a2ui.json'

definePageMeta({ layout: 'docs' })
useHead({ title: 'A2UI — exemplos · Nova UI' })

const md = inlineMd
const route = useRoute()
const current = ref(typeof route.query.ex === 'string' && examples.some((e) => e.id === route.query.ex) ? route.query.ex : examples[0]!.id)
const tabs = examples.map((e, i) => ({ value: e.id, label: `${i + 1}. ${e.title}` }))
const ex = computed(() => examples.find((e) => e.id === current.value)!)
const fullJson = computed(() => JSON.stringify(ex.value.messages, null, 2))
</script>

<template>
  <div>
    <article class="prose a2e">
      <p class="eyebrow">IA · A2UI</p>
      <h1>Exemplos</h1>
      <p class="lead">
        Três conversas reais em A2UI v1.0, validadas contra os schemas oficiais e o catálogo ui-nova. Cada exemplo é a
        sequência de mensagens que o agente enviaria. Aplique uma por vez e veja a tela mudar.
      </p>
      <VAlert
        variant="info"
        :title="`Renderer ${a2ui.package.name} ${a2ui.package.version}`"
        :description="`Cada exemplo roda no pacote ${a2ui.package.name}. O @a2ui/web_core ${a2ui.package.webCore} valida cada mensagem contra o catálogo e cuida do data model, dos @checks e das actions; o pacote renderiza com os componentes da ui-nova.`"
      />
    </article>

    <div class="a2e__tabs">
      <VTabs v-model="current" :items="tabs" variant="underline" aria-label="Exemplos A2UI">

    <article class="prose a2e">
      <h2 :id="ex.id">{{ ex.title }}</h2>
      <p v-html="md(ex.demonstrates)" />
      <p v-if="ex.eventsNote" class="a2e__note"><strong>Volta para o agente:</strong> <span v-html="md(ex.eventsNote)" /></p>
    </article>

    <A2uiPlayground :example="ex" />
      </VTabs>
    </div>

    <article class="prose a2e">
      <VAccordion variant="divided">
        <VAccordionItem value="json" :title="`Payload completo (${ex.file})`">
          <CodeBlock :code="fullJson" lang="json" :title="ex.file" />
        </VAccordionItem>
      </VAccordion>
      <p class="a2e__files">
        Arquivos: <a :href="`/a2ui/examples/${ex.file}`" target="_blank" rel="noopener"><code>{{ ex.file }}</code></a>
        <template v-if="ex.events.length"> · <a :href="`/a2ui/examples/${ex.id}.eventos.json`" target="_blank" rel="noopener"><code>{{ ex.id }}.eventos.json</code></a></template>
      </p>
    </article>
  </div>
</template>

<style scoped>
.a2e__tabs {
  max-width: 1200px;
  margin: 24px 0 0;
}
.a2e__note {
  font-size: 14px;
  color: var(--site-text-muted);
}
.a2e__files {
  font-size: 13px;
  color: var(--site-text-muted);
}
:deep(.a2p) {
  max-width: 1200px;
}
</style>
