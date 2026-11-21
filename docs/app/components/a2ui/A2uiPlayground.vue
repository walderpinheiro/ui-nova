<script setup lang="ts">
import a2uiData from '~/generated/a2ui.json'
import { createA2uiRuntime, parseJsonl, type A2uiEnvelope } from '@vueui-nova/a2ui'

const a2uiPkg = a2uiData.package

interface Example {
  id: string
  file: string
  title: string
  messages: A2uiEnvelope[]
  events: A2uiEnvelope[]
}
const props = defineProps<{ example: Example }>()

const log = ref<{ at: string; kind: 'action' | 'error' | 'info'; env: A2uiEnvelope }[]>([])
const push = (kind: 'action' | 'error' | 'info', env: A2uiEnvelope) =>
  log.value.unshift({ at: new Date().toLocaleTimeString('pt-BR'), kind, env })

const rt = createA2uiRuntime({
  // catálogo ui-nova embutido no pacote + URN legado (D3); compat com o catálogo básico ligado (D4)
  compat: true,
  onAction: (env) => push(env.action ? 'action' : 'info', env),
  onError: (env) => push('error', env),
})

const applied = ref(0)
const selected = ref(0)
const total = computed(() => props.example.messages.length)
const kindOf = (m: A2uiEnvelope) => Object.keys(m).find((k) => k !== 'version') ?? '?'
const msgSections = computed(() => [
  {
    id: 'msgs',
    items: props.example.messages.map((m, i) => ({
      value: String(i),
      label: `${i + 1}. ${kindOf(m)}`,
      hint: i < applied.value ? 'aplicada' : 'não aplicada',
      trailing: 'none' as const,
      active: i === selected.value,
    })),
  },
])

function applyNext() {
  if (applied.value >= total.value) return
  rt.process(props.example.messages[applied.value]!)
  selected.value = applied.value
  applied.value++
}
function applyAll() {
  while (applied.value < total.value) applyNext()
}
function reset() {
  rt.reset()
  log.value = []
  applied.value = 0
  selected.value = 0
  applyNext()
}
watch(() => props.example.id, reset)
onMounted(reset)

const selectedJson = computed(() => JSON.stringify(props.example.messages[selected.value], null, 2))
const logJson = computed(() => log.value.map((l) => JSON.stringify(l.env, null, 2)).join('\n\n'))
const expectedJson = computed(() => JSON.stringify(props.example.events, null, 2))
const surfaceData = computed(() => {
  const s = Object.values(rt.surfaces)[0]
  return s ? JSON.stringify(s.data, null, 2) : '{}'
})

const manual = ref('')
const manualError = ref('')
function processManual() {
  manualError.value = ''
  try {
    const text = manual.value.trim()
    // objeto, lista JSON ou JSONL (uma mensagem por linha, como chega por SSE)
    let envs: A2uiEnvelope[]
    try {
      const parsed = JSON.parse(text)
      envs = Array.isArray(parsed) ? parsed : [parsed]
    } catch {
      envs = parseJsonl(text)
    }
    for (const env of envs) rt.process(env)
  } catch (e) {
    manualError.value = `JSON inválido: ${(e as Error).message}`
  }
}
</script>

<template>
  <section class="a2p" :data-example="example.id">
    <div class="a2p__bar">
      <VBadge variant="success">{{ a2uiPkg.name }} {{ a2uiPkg.version }}</VBadge>
      <span class="a2p__count">{{ applied }} de {{ total }} mensagens aplicadas</span>
      <div class="a2p__actions">
        <VButton size="sm" variant="primary" :disabled="applied >= total" data-test="a2ui-next" @click="applyNext">Aplicar próxima mensagem</VButton>
        <VButton size="sm" variant="secondary" :disabled="applied >= total" @click="applyAll">Aplicar todas</VButton>
        <VButton size="sm" variant="ghost" @click="reset">Reiniciar</VButton>
      </div>
    </div>

    <h3 class="a2p__h a2p__h--top">Renderizado com a ui-nova</h3>
    <div class="a2p__preview" data-test="a2ui-preview">
      <ClientOnly>
        <A2uiSurface :runtime="rt" />
        <template #fallback><p class="a2-empty">Carregando o renderer…</p></template>
      </ClientOnly>
    </div>

    <div class="a2p__grid">
      <div class="a2p__col">
        <h3 class="a2p__h">Mensagens do agente</h3>
        <VActionList
          class="a2p__msgs"
          variant="card"
          size="sm"
          aria-label="Mensagens do agente"
          :sections="msgSections"
          @select="(item: { value: string }) => (selected = Number(item.value))"
        />
        <CodeBlock :code="selectedJson" lang="json" :title="`Mensagem ${selected + 1} · ${kindOf(example.messages[selected]!)}`" compact />
      </div>

      <div class="a2p__col">
        <h3 class="a2p__h">Eventos enviados ao agente <small>({{ log.length }})</small></h3>
        <CodeBlock v-if="log.length" :code="logJson" lang="json" title="renderer → agente" compact />
        <p v-else class="a2p__hint">Interaja com a tela: botões e linhas da tabela geram <code>action</code> aqui.</p>
        <VAccordion variant="divided" class="a2p__acc">
          <VAccordionItem value="data" title="Data model atual da surface">
            <CodeBlock :code="surfaceData" lang="json" title="dataModel" compact />
          </VAccordionItem>
          <VAccordionItem v-if="example.events.length" value="expected" title="Eventos esperados (do plano)">
            <CodeBlock :code="expectedJson" lang="json" :title="example.file.replace('.a2ui.json', '.eventos.json')" compact />
          </VAccordionItem>
          <VAccordionItem value="manual" title="Enviar uma mensagem manual">
            <div class="a2p__manual">
              <VTextarea v-model="manual" label="Envelope A2UI (objeto, lista ou JSONL)" :rows="5" placeholder='{"version":"1.0","updateDataModel":{"surfaceId":"…","path":"/x","value":1}}' :error-message="manualError || undefined" />
              <VButton size="sm" variant="secondary" :disabled="!manual.trim()" @click="processManual">Processar</VButton>
            </div>
          </VAccordionItem>
        </VAccordion>
      </div>
    </div>
  </section>
</template>

<style scoped>
.a2p {
  border: 1px solid var(--site-border);
  border-radius: var(--site-radius);
  background: var(--site-surface);
  padding: 16px;
  margin: 16px 0 32px;
}
.a2p__bar {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--site-border);
}
.a2p__count {
  font-size: 13px;
  color: var(--site-text-muted);
}
.a2p__actions {
  margin-left: auto;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.a2p__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 20px;
  margin-top: 8px;
}
.a2p__col {
  min-width: 0;
}
.a2p__h {
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--site-text-muted);
  margin: 4px 0 8px;
}
.a2p__h--top {
  margin-top: 16px;
}
.a2p__h small {
  text-transform: none;
  letter-spacing: 0;
}
.a2p__msgs {
  margin-bottom: 12px;
}
.a2p__preview {
  padding: 16px;
  border: 1px dashed var(--site-accent-line);
  border-radius: var(--site-radius);
  background: var(--site-bg);
  margin-bottom: 16px;
  min-height: 120px;
}
.a2p__hint {
  font-size: 13px;
  color: var(--site-text-muted);
}
.a2p__acc {
  margin-top: 12px;
}
.a2p__manual {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: flex-start;
}
.a2p__manual :deep(.v-textarea) {
  width: 100%;
}
@media (max-width: 1100px) {
  .a2p__grid {
    grid-template-columns: 1fr;
  }
}
</style>
