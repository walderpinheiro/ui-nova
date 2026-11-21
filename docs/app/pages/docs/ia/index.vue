<script setup lang="ts">
import a2ui from '~/generated/a2ui.json'
definePageMeta({ layout: 'docs' })
useHead({ title: 'IA — Nova UI' })

const { byCategory, components, pathFor } = useDocsIndex()
const iaItems = byCategory.find((c) => c.id === 'ia')?.items ?? []
const entry = (name: string) => components.find((c) => c.name === name)

/** Por que cada componente está na seção de IA (lido do código e das specs da lib). */
const WHY: Record<string, string> = {
  VPromptBar: 'Barra de prompt feita para superfícies de IA: anexo, ditado por voz (Voice Pill) e o par enviar/parar enquanto o agente responde (`busy`).',
  VThoughtLine: 'Linha de raciocínio do agente: timer enquanto pensa, trilha de passos expansível e resumo ao concluir.',
  VAgentChip: 'Chamada de ferramenta do agente: em andamento, sucesso ou erro, com duração e ação de tentar de novo.',
  VAudioRecorder: 'Nota de voz para o composer do chat: gravar, pausar, ouvir e descartar, com waveform. Usa o composable `useAudioRecorder`.',
}
const RELATED = [
  { name: 'VStatusMark', why: 'Estado de uma execução (ocioso, rodando, sucesso, erro) com role="status". Genérico, por isso fica em Feedback.' },
  { name: 'VActionList', why: 'O painel “Environment” de apps de agentes e IDEs: ações e propriedades em seções.' },
  { name: 'VDiffStat', why: 'Resumo +/− de um diff, comum em agentes de código.' },
  { name: 'VFlowPath', why: 'Caminho entre agentes ou serviços, com métricas em cada aresta.' },
  { name: 'VCommandPalette', why: 'Busca de comandos global (Cmd+K). Não é de IA, mas costuma ser a porta de entrada de ações do agente.' },
  { name: 'useAudioRecorder', why: 'Captura do microfone que alimenta o VAudioRecorder: status, tempo, níveis e o blob gravado.' },
]

/* ---------------- demo: chat com agente montado só com componentes da lib ---------------- */
interface Msg {
  id: number
  from: 'user' | 'agent'
  text: string
  /** duration em ms; 0 = ainda pensando (o VThoughtLine mostra o timer) */
  thought?: { label: string; steps: { label: string }[]; duration: number }
  tools?: { label: string; status: 'pending' | 'success' | 'error'; durationMs: number }[]
  diff?: { additions: number; deletions: number }
}
let seq = 3
const messages = ref<Msg[]>([
  { id: 1, from: 'user', text: 'Por que o build do checkout quebrou ontem à noite?' },
  {
    id: 2,
    from: 'agent',
    text: 'O build falhou porque o `VSelect` passou a exigir a prop `options`. Abri um patch que ajusta os três usos no checkout.',
    thought: {
      label: 'Pensando',
      duration: 6200,
      steps: [{ label: 'Li o log do job #4821' }, { label: 'Comparei com o último build verde' }, { label: 'Encontrei a mudança de API no VSelect' }],
    },
    tools: [
      { label: 'ler_log_ci', status: 'success', durationMs: 820 },
      { label: 'buscar_no_repo', status: 'success', durationMs: 1340 },
      { label: 'abrir_patch', status: 'success', durationMs: 2100 },
    ],
    diff: { additions: 18, deletions: 7 },
  },
])
const prompt = ref('')
const busy = ref(false)
const runState = computed<'idle' | 'running' | 'success'>(() => (busy.value ? 'running' : messages.value.length > 2 ? 'success' : 'idle'))
const voice = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

function send() {
  const text = prompt.value.trim()
  if (!text || busy.value) return
  messages.value.push({ id: seq++, from: 'user', text })
  prompt.value = ''
  busy.value = true
  const reply: Msg = {
    id: seq++,
    from: 'agent',
    text: '',
    thought: { label: 'Pensando', duration: 0, steps: [{ label: 'Entendi o pedido' }, { label: 'Consultei o histórico do projeto' }] },
    tools: [{ label: 'buscar_no_repo', status: 'pending', durationMs: 0 }],
  }
  messages.value.push(reply)
  timer = setTimeout(() => {
    const m = messages.value.find((x) => x.id === reply.id)
    if (m) {
      m.thought = { ...m.thought!, duration: 1600 }
      m.tools = [{ label: 'buscar_no_repo', status: 'success', durationMs: 1180 }]
      m.text = `Anotado: “${text}”. Nesta demo eu só simulo a resposta, mas a interface é toda feita com componentes da lib.`
    }
    busy.value = false
  }, 1600)
}
function stop() {
  clearTimeout(timer)
  busy.value = false
  const last = messages.value[messages.value.length - 1]
  if (last?.from === 'agent' && !last.text) {
    last.tools = last.tools?.map((t) => ({ ...t, status: 'error' as const }))
    last.thought = { ...last.thought!, duration: 1 }
    last.text = 'Resposta interrompida.'
  }
}
onBeforeUnmount(() => clearTimeout(timer))

const envSections = [
  {
    id: 'env',
    label: 'Ambiente',
    items: [
      { value: 'branch', label: 'Branch', hint: 'fix/vselect-options', trailing: 'none' as const },
      { value: 'model', label: 'Modelo', hint: 'agente-padrão', trailing: 'none' as const },
      { value: 'tools', label: 'Ferramentas', hint: '3', trailing: 'chevron' as const },
    ],
  },
]
const md = inlineMd
const a2uiPages = A2UI_PAGES
const decisoes = a2ui.decisoes
const levels = Array.from({ length: 32 }, (_, i) => 0.25 + 0.6 * Math.abs(Math.sin(i * 0.7)))
</script>

<template>
  <div class="ia-page">
  <article class="prose ia">
    <p class="eyebrow">IA</p>
    <h1>IA na Nova UI</h1>
    <p class="lead">
      Componentes para interfaces com agentes, um chat de exemplo montado só com a lib e o plano para a ui-nova
      falar <NuxtLink to="/docs/ia/a2ui">A2UI</NuxtLink>, o protocolo em que o agente descreve a tela e o app a renderiza
      com os próprios componentes.
    </p>

    <h2 id="demo">Chat com agente, só com componentes da lib</h2>
    <p>
      Tudo abaixo é <code>VCard</code>, <code>VAvatar</code>, <code>VStatusMark</code>, <code>VThoughtLine</code>,
      <code>VAgentChip</code>, <code>VDiffStat</code>, <code>VActionList</code>, <code>VAudioRecorder</code> e
      <code>VPromptBar</code>. Escreva algo e envie para ver os estados de execução.
    </p>
  </article>

  <ClientOnly>
    <div class="chat" data-test="ia-chat-demo">
      <VCard variant="outlined" class="chat__main" aria-label="Conversa com o agente">
        <template #title>
          <span class="chat__head">
            <VAvatar initials="NA" size="sm" status="online" alt="Agente Nova" />
            Agente Nova
            <VStatusMark :state="runState" size="sm" :label="busy ? 'Respondendo' : runState === 'success' ? 'Pronto' : 'Aguardando'" />
          </span>
        </template>
        <div class="chat__log" aria-live="polite">
          <div v-for="m in messages" :key="m.id" class="chat__msg" :class="`chat__msg--${m.from}`">
            <VAvatar v-if="m.from === 'agent'" initials="NA" size="xs" decorative />
            <div class="chat__body">
              <VThoughtLine v-if="m.thought" :label="m.thought.label" :steps="m.thought.steps" :duration="m.thought.duration" />
              <div v-if="m.tools?.length" class="chat__tools">
                <VAgentChip v-for="t in m.tools" :key="t.label" :label="t.label" :status="t.status" :duration-ms="t.durationMs" />
              </div>
              <p v-if="m.text" class="chat__text" v-html="md(m.text)" />
              <div v-if="m.diff" class="chat__diff">
                <span>patch no checkout</span>
                <VDiffStat :additions="m.diff.additions" :deletions="m.diff.deletions" blocks />
              </div>
            </div>
          </div>
        </div>
        <template #footer>
          <div class="chat__composer">
            <VAudioRecorder
              v-if="voice"
              state="ready"
              :elapsed="0"
              :duration="14"
              :levels="levels"
              size="sm"
              closable
              aria-label="Nota de voz gravada"
              @close="voice = false"
              @discard="voice = false"
            />
            <VPromptBar
              v-model="prompt"
              :busy="busy"
              placeholder="Pergunte ao agente…"
              aria-label="Mensagem para o agente"
              :dictation="false"
              @send="send"
              @stop="stop"
            />
            <div class="chat__hint">
              <VButton size="sm" variant="ghost" @click="voice = !voice">{{ voice ? 'Esconder nota de voz' : 'Mostrar nota de voz' }}</VButton>
              <span><VKbd :keys="['Enter']" size="sm" /> envia</span>
            </div>
          </div>
        </template>
      </VCard>
      <VActionList class="chat__side" variant="card" size="sm" :sections="envSections" aria-label="Ambiente do agente" />
    </div>
    <template #fallback><div class="chat chat--ph" aria-hidden="true" /></template>
  </ClientOnly>

  <article class="prose ia">
    <h2 id="componentes">Componentes de IA</h2>
    <p>Estes {{ iaItems.length }} componentes existem por causa de interfaces com agentes, por isso ficam nesta seção e não nos grupos genéricos.</p>
    <div class="ia__cards">
      <NuxtLink v-for="c in iaItems" :key="c.slug" :to="pathFor(c)" class="ia__card">
        <span class="ia__card-name">{{ c.name }} <span aria-hidden="true">→</span></span>
        <span class="ia__card-desc" v-html="md(WHY[c.name] ?? c.description)" />
      </NuxtLink>
    </div>

    <h3>Também úteis em interfaces de IA</h3>
    <p>Ficam no grupo do seu propósito principal, mas aparecem muito em telas de agentes:</p>
    <table>
      <thead><tr><th>Componente</th><th>Grupo</th><th>Uso com IA</th></tr></thead>
      <tbody>
        <tr v-for="r in RELATED" :key="r.name">
          <td><NuxtLink v-if="entry(r.name)" :to="pathFor(entry(r.name)!)"><code>{{ r.name }}</code></NuxtLink></td>
          <td>{{ byCategory.find((c) => c.id === entry(r.name)?.category)?.label }}</td>
          <td v-html="md(r.why)" />
        </tr>
      </tbody>
    </table>

    <h2 id="a2ui">A2UI: o agente descreve, a ui-nova renderiza</h2>
    <p>
      Em vez de responder só com texto, o agente envia mensagens JSON do protocolo A2UI v1.0, e o app as renderiza com os
      componentes da ui-nova. O renderer é o pacote <code>{{ a2ui.package.name }}</code> {{ a2ui.package.version }}, sobre o <code>@a2ui/web_core</code> {{ a2ui.package.webCore }}, com o catálogo de {{ a2ui.catalog.components.length }} componentes.
    </p>
    <div class="ia__cards">
      <NuxtLink v-for="g in a2uiPages" :key="g.to" :to="g.to" class="ia__card">
        <span class="ia__card-name">{{ g.title }} <span aria-hidden="true">→</span></span>
        <span class="ia__card-desc">{{ g.description }}</span>
      </NuxtLink>
    </div>

    <h2 id="decisoes">Decisões do A2UI</h2>
    <p>
      As {{ decisoes.length }} decisões de projeto estão aplicadas no catálogo, nos exemplos e no pacote
      <code>{{ a2ui.package.name }}</code>. Detalhes e opções consideradas estão em
      <NuxtLink to="/docs/ia/a2ui/decisoes">Decisões</NuxtLink>.
    </p>
    <table>
      <thead><tr><th>#</th><th>Decisão</th><th>Escolha</th><th>Situação</th></tr></thead>
      <tbody>
        <tr v-for="d in decisoes" :key="d.id">
          <td><NuxtLink :to="`/docs/ia/a2ui/decisoes#${d.id.toLowerCase()}`">{{ d.id }}</NuxtLink></td>
          <td v-html="md(d.decision)" />
          <td v-html="md(d.adopted)" />
          <td><VBadge size="sm" :variant="d.status === 'aplicado' ? 'success' : 'primary'">{{ d.status }}</VBadge></td>
        </tr>
      </tbody>
    </table>
  </article>
</div>
</template>

<style scoped>
.ia__cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin: 16px 0;
}
.ia__card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 16px;
  border: 1px solid var(--site-border);
  border-radius: var(--site-radius);
  background: var(--site-surface);
  text-decoration: none;
  color: var(--site-text);
  transition: border-color 0.2s var(--site-ease), box-shadow 0.2s var(--site-ease);
}
.ia__card:hover {
  border-color: var(--site-accent);
  box-shadow: var(--site-shadow-float);
}
.ia__card-name {
  font-weight: 600;
  color: var(--site-accent-text);
}
.ia__card-desc {
  font-size: 13px;
  line-height: 1.5;
  color: var(--site-text-muted);
}
.chat {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 240px;
  gap: 16px;
  max-width: 1000px;
  margin: 8px 0 24px;
  align-items: start;
}
.chat--ph {
  min-height: 520px;
}
.chat__head {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}
.chat__log {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-height: 460px;
  overflow-y: auto;
  padding: 4px 2px;
}
.chat__msg {
  display: flex;
  gap: 10px;
  align-items: flex-start;
}
.chat__msg--user {
  justify-content: flex-end;
}
.chat__msg--user .chat__body {
  max-width: 75%;
  padding: 10px 14px;
  border-radius: var(--v-radius-lg) var(--v-radius-lg) var(--v-radius-sm) var(--v-radius-lg);
  background: var(--site-accent-soft);
  color: var(--site-text);
}
.chat__body {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}
.chat__tools {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.chat__text {
  margin: 0;
  line-height: 1.55;
}
.chat__diff {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: var(--site-text-muted);
}
.chat__composer {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
}
.chat__hint {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  color: var(--site-text-muted);
}
@media (max-width: 900px) {
  .chat {
    grid-template-columns: 1fr;
  }
  .ia__cards {
    grid-template-columns: 1fr;
  }
}
</style>
