<script setup lang="ts">
defineProps<{
  props: { name: string; type: string; expandedType: string; required: boolean; description: string; deprecated: boolean; default?: string | null }[]
  events: { name: string; payload: string; description: string }[]
  slots: { name: string; props: string[] }[]
}>()
const short = (t: string) => (t.length > 90 ? t.slice(0, 88) + '…' : t)
</script>

<template>
  <div class="api">
    <h2 id="props">Props</h2>
    <div v-if="props.length" class="api__wrap">
      <table class="api__table" role="table">
        <thead role="rowgroup">
          <tr role="row"><th role="columnheader">Prop</th><th role="columnheader">Tipo</th><th role="columnheader">Default</th><th role="columnheader">Descrição</th></tr>
        </thead>
        <tbody role="rowgroup">
          <tr v-for="p in props" :key="p.name" role="row">
            <td role="cell">
              <code class="api__name">{{ p.name }}</code>
              <span v-if="p.required" class="api__req" title="obrigatória">*</span>
              <VBadge v-if="p.deprecated" size="sm" variant="warning">deprecated</VBadge>
            </td>
            <td role="cell" data-label="Tipo"><code class="api__type" :title="p.expandedType">{{ short(p.type) }}</code>
              <div v-if="p.expandedType !== p.type && p.expandedType.length < 140" class="api__expanded">{{ p.expandedType }}</div>
            </td>
            <td role="cell" data-label="Default" :class="{ 'api__cell--empty': !p.default }"><code v-if="p.default" class="api__default">{{ p.default }}</code><span v-else class="api__none">—</span></td>
            <td v-if="p.description" role="cell" class="api__desc" v-html="inlineMd(p.description)" />
            <td v-else role="cell" class="api__desc api__cell--empty">—</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p v-else class="api__empty">Sem props públicas.</p>

    <h2 id="events">Events</h2>
    <div v-if="events.length" class="api__wrap">
      <table class="api__table" role="table">
        <thead role="rowgroup"><tr role="row"><th role="columnheader">Evento</th><th role="columnheader">Payload</th><th role="columnheader">Descrição</th></tr></thead>
        <tbody role="rowgroup">
          <tr v-for="e in events" :key="e.name" role="row">
            <td role="cell"><code class="api__name">@{{ e.name }}</code></td>
            <td role="cell" data-label="Payload" :class="{ 'api__cell--empty': !e.payload }"><code v-if="e.payload" class="api__type">{{ e.payload }}</code><span v-else class="api__none">—</span></td>
            <td v-if="e.description" role="cell" class="api__desc" v-html="inlineMd(e.description)" />
            <td v-else role="cell" class="api__desc api__cell--empty">—</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p v-else class="api__empty">Não emite eventos.</p>

    <h2 id="slots">Slots</h2>
    <div v-if="slots.length" class="api__wrap">
      <table class="api__table" role="table">
        <thead role="rowgroup"><tr role="row"><th role="columnheader">Slot</th><th role="columnheader">Props do slot</th></tr></thead>
        <tbody role="rowgroup">
          <tr v-for="s in slots" :key="s.name" role="row">
            <td role="cell"><code class="api__name">#{{ s.name }}</code></td>
            <td role="cell" data-label="Props" :class="{ 'api__cell--empty': !s.props.length }"><template v-if="s.props.length"><code v-for="sp in s.props" :key="sp" class="api__type api__sp">{{ sp }}</code></template><span v-else class="api__none">—</span></td>
          </tr>
        </tbody>
      </table>
    </div>
    <p v-else class="api__empty">Sem slots.</p>
  </div>
</template>

<style scoped>
.api h2 {
  font-size: 22px;
  font-weight: 600;
  margin: 48px 0 14px;
}
.api__wrap {
  border: 1px solid var(--site-border);
  border-radius: var(--site-radius);
  overflow-x: auto;
  background: var(--site-surface);
}
.api__table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13.5px;
}
.api__table th {
  text-align: left;
  font-size: 11.5px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--site-text-muted);
  padding: 10px 14px;
  background: var(--site-accent-softer);
  border-bottom: 1px solid var(--site-border);
  white-space: nowrap;
}
.api__table td {
  padding: 11px 14px;
  border-bottom: 1px solid var(--site-border);
  vertical-align: top;
}
.api__table tr:last-child td {
  border-bottom: 0;
}
.api__table code {
  white-space: normal;
  word-break: break-word;
}
.api__table code.api__name {
  font-weight: 600;
  white-space: nowrap;
  word-break: normal;
}
.api__type {
  color: var(--site-text) !important;
  background: var(--site-muted) !important;
  border-color: var(--site-border) !important;
}
.api__sp + .api__sp {
  margin-left: 6px;
}
.api__expanded {
  font: 11.5px/1.4 var(--site-mono);
  color: var(--site-text-muted);
  margin-top: 4px;
}
.api__req {
  color: var(--v-color-error-strong);
  margin: 0 4px;
  font-weight: 600;
}
.api__desc {
  color: var(--site-text-muted);
  min-width: 180px;
}
.api__none {
  color: var(--site-text-muted);
}
.api__empty {
  color: var(--site-text-muted);
}
.api__desc :deep(code) {
  font-size: 0.92em;
}
/* a coluna de tipo não encolhe a ponto de quebrar "boolean" letra por letra */
.api__table td[data-label='Tipo'],
.api__table td[data-label='Payload'] {
  min-width: 132px;
}

/*
 * Celular: quatro colunas não cabem em 390px. Cada prop vira um bloco (nome, tipo, default, descrição
 * um embaixo do outro), nada rola de lado e nada é cortado na borda do cartão.
 */
@media (max-width: 640px) {
  .api__wrap {
    overflow-x: visible;
  }
  .api__table,
  .api__table tbody,
  .api__table tr,
  .api__table td {
    display: block;
  }
  .api__table thead {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  .api__table tr {
    padding: 12px 14px;
    border-bottom: 1px solid var(--site-border);
  }
  .api__table tr:last-child {
    border-bottom: 0;
  }
  .api__table td {
    padding: 0;
    border: 0;
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .api__table td[data-label='Tipo'],
  .api__table td[data-label='Payload'] {
    min-width: 0;
  }
  .api__table td + td {
    margin-top: 6px;
  }
  .api__table td[data-label]::before {
    content: attr(data-label);
    display: inline-block;
    min-width: 58px;
    margin-right: 8px;
    font-size: 11.5px;
    color: var(--site-text-muted);
  }
  .api__table td.api__cell--empty {
    display: none;
  }
  .api__table code.api__name {
    white-space: normal;
    overflow-wrap: anywhere;
  }
  .api__desc {
    min-width: 0;
  }
}
</style>
