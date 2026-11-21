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
      <table class="api__table">
        <thead>
          <tr><th>Prop</th><th>Tipo</th><th>Default</th><th>Descrição</th></tr>
        </thead>
        <tbody>
          <tr v-for="p in props" :key="p.name">
            <td>
              <code class="api__name">{{ p.name }}</code>
              <span v-if="p.required" class="api__req" title="obrigatória">*</span>
              <VBadge v-if="p.deprecated" size="sm" variant="warning">deprecated</VBadge>
            </td>
            <td><code class="api__type" :title="p.expandedType">{{ short(p.type) }}</code>
              <div v-if="p.expandedType !== p.type && p.expandedType.length < 140" class="api__expanded">{{ p.expandedType }}</div>
            </td>
            <td><code v-if="p.default" class="api__default">{{ p.default }}</code><span v-else class="api__none">—</span></td>
            <td class="api__desc">{{ p.description || '—' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p v-else class="api__empty">Sem props públicas.</p>

    <h2 id="events">Events</h2>
    <div v-if="events.length" class="api__wrap">
      <table class="api__table">
        <thead><tr><th>Evento</th><th>Payload</th><th>Descrição</th></tr></thead>
        <tbody>
          <tr v-for="e in events" :key="e.name">
            <td><code class="api__name">@{{ e.name }}</code></td>
            <td><code v-if="e.payload" class="api__type">{{ e.payload }}</code><span v-else class="api__none">—</span></td>
            <td class="api__desc">{{ e.description || '—' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p v-else class="api__empty">Não emite eventos.</p>

    <h2 id="slots">Slots</h2>
    <div v-if="slots.length" class="api__wrap">
      <table class="api__table">
        <thead><tr><th>Slot</th><th>Props do slot</th></tr></thead>
        <tbody>
          <tr v-for="s in slots" :key="s.name">
            <td><code class="api__name">#{{ s.name }}</code></td>
            <td><template v-if="s.props.length"><code v-for="sp in s.props" :key="sp" class="api__type api__sp">{{ sp }}</code></template><span v-else class="api__none">—</span></td>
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
</style>
