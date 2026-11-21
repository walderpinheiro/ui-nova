<script setup lang="ts">
import a2ui from '~/generated/a2ui.json'

definePageMeta({ layout: 'docs' })
useHead({ title: 'A2UI — visão geral · Nova UI' })

const libComponents = a2ui.catalog.components.filter((c) => !c.primitive).length
const primitives = a2ui.catalog.components.filter((c) => c.primitive)
const waves = a2ui.waves.filter((w) => w.wave !== 'Total ui-nova')
const lotes = a2ui.lotes
const pkg = a2ui.package
const conformance = a2ui.conformance
const toAgent = a2ui.messages.filter((m) => m.direction.startsWith('renderer'))
const toRenderer = a2ui.messages.filter((m) => m.direction.startsWith('agente'))
const md = inlineMd
</script>

<template>
  <div>
  <article class="prose a2">
    <p class="eyebrow">IA · A2UI</p>
    <h1>A2UI</h1>
    <div class="a2__status">
      <VBadge variant="success">{{ pkg.name }} {{ pkg.version }}</VBadge>
      <VBadge variant="subtle">@a2ui/web_core {{ pkg.webCore }}</VBadge>
      <VBadge variant="subtle">Protocolo A2UI v{{ a2ui.catalog.protocolVersion }}</VBadge>
      <VBadge variant="subtle">Catálogo v1: {{ a2ui.catalog.components.length }} componentes</VBadge>
    </div>
    <p class="lead">
      A2UI (Agent-to-UI) é um protocolo aberto em que o agente responde com uma <strong>descrição de interface</strong> em
      JSON, em vez de texto ou HTML. O app recebe essas mensagens e monta a tela com os próprios componentes. A ui-nova é um
      catálogo A2UI completo, e o pacote <code>@vueui-nova/a2ui</code> é o renderer Vue.
    </p>
    <VAlert
      variant="success"
      :title="`${pkg.name} ${pkg.version}: renderer estável`"
      :description="`Catálogo v1 com ${a2ui.catalog.components.length} componentes, gerado do código da lib. O protocolo roda sobre o @a2ui/web_core ${pkg.webCore}, com a suíte de conformance oficial da v1.0 no pacote (${conformance.passed} casos aprovados). É esse pacote que renderiza os exemplos e a galeria desta documentação.`"
    />

    <h2 id="o-que-e">O que é o A2UI v1.0</h2>
    <ul>
      <li><strong>Versão-alvo: v1.0</strong>, a atual. A v0.9 é a anterior e a v0.8 (<code>beginRendering</code>, <code>surfaceUpdate</code>) está deprecada.</li>
      <li>O agente manda uma <strong>lista plana de componentes</strong> com ids, um deles <code>root</code>, e um <strong>data model</strong> separado. Valores podem ser literais, <code>{"@path": "/x"}</code> ou chamadas de função <code>{"@call": …}</code>.</li>
      <li>Inputs escrevem só no data model <strong>local</strong>. O agente recebe os valores quando uma <code>action</code> dispara, com o <code>context</code> já resolvido.</li>
      <li>O agente só pode usar componentes do <strong>catálogo</strong> que o app anuncia. Prop ou componente inventado vira <code>error</code> com <code>path</code>, para o agente se corrigir.</li>
      <li>O protocolo não depende de transporte: funciona sobre A2A, AG-UI, MCP, WebSocket ou SSE/JSONL. O tema fica 100% no app, porque a v1.0 removeu <code>theme</code> da mensagem.</li>
    </ul>

    <h2 id="fluxo">Fluxo de mensagens</h2>
  </article>

  <div class="flow" role="img" aria-label="Fluxo: o agente envia createSurface, updateComponents e updateDataModel pelo transporte ao renderer, que monta a tela com componentes da ui-nova; o renderer devolve action e error ao agente.">
    <div class="flow__node">
      <span class="flow__kicker">Agente</span>
      <strong>LLM + skill ui-nova-a2ui</strong>
      <span>Gera JSON só com o catálogo</span>
    </div>
    <div class="flow__wire">
      <div class="flow__arrow flow__arrow--fwd">
        <code v-for="m in ['createSurface', 'updateComponents', 'updateDataModel', 'deleteSurface']" :key="m">{{ m }}</code>
      </div>
      <span class="flow__transport">transporte: A2A · AG-UI · MCP · WebSocket · SSE</span>
      <div class="flow__arrow flow__arrow--back">
        <code>action</code><code>error</code>
      </div>
    </div>
    <div class="flow__node flow__node--accent">
      <span class="flow__kicker">Renderer</span>
      <strong>@vueui-nova/a2ui</strong>
      <span>valida, guarda o data model, resolve bindings e despacha actions</span>
    </div>
    <div class="flow__down" aria-hidden="true">↓</div>
    <div class="flow__node flow__node--lib">
      <span class="flow__kicker">Tela</span>
      <strong>vueui-nova-kit</strong>
      <span>V* com os tokens --v-* e o tema do app</span>
    </div>
  </div>

  <article class="prose a2">
    <table>
      <thead><tr><th>Direção</th><th>Mensagem</th><th>Campos principais</th></tr></thead>
      <tbody>
        <tr v-for="m in [...toRenderer, ...toAgent]" :key="m.message">
          <td class="a2__nowrap">{{ m.direction }}</td>
          <td><code>{{ m.message }}</code></td>
          <td v-html="md(m.fields)" />
        </tr>
      </tbody>
    </table>

    <h2 id="ui-nova">Como a ui-nova se encaixa</h2>
    <ul>
      <li>
        <strong>Catálogo:</strong> <NuxtLink to="/docs/ia/a2ui/catalogo">{{ a2ui.catalog.components.length }} componentes</NuxtLink>
        ({{ libComponents }} da lib e {{ primitives.length }} primitivos do adapter: {{ primitives.map((p) => p.name).join(', ') }}),
        {{ a2ui.catalog.functions.length }} funções do catálogo básico e {{ a2ui.catalog.iconCount }} ícones. Ele é gerado do código da lib e
        está em <a :href="a2ui.catalog.url" target="_blank" rel="noopener"><code>{{ a2ui.catalog.url }}</code></a>.
      </li>
      <li><strong>Renderer:</strong> um adapter Vue sobre <code>@a2ui/web_core</code>, o núcleo dos renderers oficiais (React, Lit, Angular). Não existe renderer Vue oficial.</li>
      <li><strong>Mapeamento:</strong> cada componente do catálogo aponta para um V*. O <code>bind</code> vira <code>v-model</code>, os eventos viram <code>action</code> e <code>@accessibility</code> vira <code>aria-*</code>.</li>
      <li><strong>Skills:</strong> <NuxtLink to="/docs/ia/a2ui/skills">{{ a2ui.skills.length }} skills</NuxtLink> ensinam agentes a usar a lib e gerar payloads válidos.</li>
    </ul>

    <h3>Os 111 componentes da lib no catálogo</h3>
    <table>
      <thead><tr><th>Grupo</th><th>Quantidade</th><th>Critério</th></tr></thead>
      <tbody>
        <tr v-for="w in waves" :key="w.wave">
          <td><VBadge :variant="w.wave === 'v1' ? 'success' : 'neutral'">{{ w.wave === 'v1' ? 'catálogo v1' : 'fora do catálogo' }}</VBadge></td>
          <td>{{ w.count }}</td>
          <td>
            {{
              w.wave === 'v1'
                ? 'Serializável e útil para agentes. Componentes compostos usam bind múltiplo; inputs sensíveis exigem opt-in do host (D11).'
                : 'Shell de app, composables, motion e interações que não cabem no protocolo (drag-and-drop, upload de arquivo, menus por coordenada). Cada um tem o motivo no mapeamento.'
            }}
          </td>
        </tr>
      </tbody>
    </table>

    <h3>API</h3>
    <CodeBlock v-for="(s, i) in a2ui.apiSnippets" :key="i" :code="s.code" :lang="s.lang" :title="s.lang === 'vue' ? 'Componente' : 'Renderer'" />

    <h2 id="entrega">Entrega</h2>
    <p>Todos os lotes do plano estão concluídos na versão {{ pkg.version }}.</p>
    <ol class="road">
      <li v-for="l in lotes" :key="l.id" class="road__item road__item--done">
        <div class="road__head">
          <span class="road__id">{{ l.id }}</span>
          <strong>{{ l.title }}</strong>
          <VBadge size="sm" variant="success">concluído</VBadge>
        </div>
        <p v-if="l.scope" class="road__scope" v-html="md(l.scope)" />
        <p v-if="l.result" class="road__done"><span>Resultado:</span> <span v-html="md(l.result)" /></p>
      </li>
    </ol>

    <h2 id="conformance">Conformance</h2>
    <p>
      O pacote roda os casos oficiais da v1.0 (<code>adapter_conformance</code>, <code>actions</code> e <code>accessibility</code>)
      a cada <code>npm test</code>: {{ conformance.passed }} aprovados e {{ conformance.skipped }} não aplicáveis a este renderer, cada um com o motivo.
    </p>
    <table>
      <thead><tr><th>Caso não aplicável</th><th>Motivo</th></tr></thead>
      <tbody>
        <tr v-for="c in conformance.notApplicable" :key="c.name">
          <td><code>{{ c.name }}</code></td>
          <td>{{ c.reason }}</td>
        </tr>
      </tbody>
    </table>

    <h2 id="continuar">Por onde continuar</h2>
    <p>
      As {{ a2ui.decisoes.length }} decisões de projeto estão em <NuxtLink to="/docs/ia/a2ui/decisoes">Decisões</NuxtLink>.
      A <NuxtLink to="/docs/ia/a2ui/galeria">galeria</NuxtLink> mostra cada componente do catálogo renderizado, e os
      <NuxtLink to="/docs/ia/a2ui/exemplos">exemplos</NuxtLink> rodam fluxos completos no renderer.
    </p>
  </article>
</div>
</template>

<style scoped>
.a2__nowrap {
  white-space: nowrap;
}
.a2__status {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin: -4px 0 16px;
}
.flow {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr) minmax(0, 1fr);
  grid-template-rows: auto auto auto;
  gap: 12px 16px;
  max-width: 900px;
  margin: 8px 0 24px;
  align-items: center;
}
.flow__node {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px;
  border: 1px solid var(--site-border);
  border-radius: var(--site-radius);
  background: var(--site-surface);
  font-size: 13px;
  color: var(--site-text-muted);
}
.flow__node strong {
  color: var(--site-text);
  font-size: 15px;
}
.flow__node--accent {
  border-color: var(--site-accent);
  background: var(--site-accent-softer);
}
.flow__node--lib {
  grid-column: 3;
  grid-row: 3;
}
.flow__down {
  grid-column: 3;
  grid-row: 2;
  justify-self: center;
  color: var(--site-accent);
  font-size: 20px;
  line-height: 1;
}
.flow__kicker {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--site-accent-text);
}
.flow__wire {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: stretch;
}
.flow__arrow {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  justify-content: center;
  padding: 6px 14px;
  border-top: 2px solid var(--site-accent);
}
.flow__arrow::after {
  content: '';
  position: absolute;
  top: -7px;
  width: 0;
  height: 0;
  border-top: 6px solid transparent;
  border-bottom: 6px solid transparent;
}
.flow__arrow--fwd::after {
  right: -2px;
  border-left: 9px solid var(--site-accent);
}
.flow__arrow--back {
  border-top-style: dashed;
  border-top-color: var(--site-text-muted);
}
.flow__arrow--back::after {
  left: -2px;
  border-right: 9px solid var(--site-text-muted);
}
.flow__arrow code {
  font-size: 11.5px;
}
.flow__transport {
  text-align: center;
  font-size: 12px;
  color: var(--site-text-muted);
}
.road {
  list-style: none;
  padding: 0;
  margin: 16px 0;
  border-left: 2px solid var(--site-accent-line);
}
.road__item {
  position: relative;
  padding: 0 0 18px 20px;
  margin: 0;
}
.road__item::before {
  content: '';
  position: absolute;
  left: -7px;
  top: 5px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--site-bg);
  border: 2px solid var(--site-accent);
}
.road__item--done::before {
  background: var(--site-accent);
}
.road__head {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.road__id {
  font-family: var(--site-mono);
  font-size: 12px;
  color: var(--site-accent-text);
}
.road__scope,
.road__done {
  margin: 6px 0 0;
  font-size: 13.5px;
  color: var(--site-text-muted);
  line-height: 1.55;
}
.road__done span:first-child {
  font-weight: 600;
  color: var(--site-text);
}
@media (max-width: 860px) {
  .flow {
    grid-template-columns: 1fr;
  }
  .flow__node--lib,
  .flow__down {
    grid-column: 1;
    grid-row: auto;
  }
}
</style>
