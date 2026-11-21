<script setup lang="ts">
import a2ui from '~/generated/a2ui.json'

definePageMeta({ layout: 'docs' })
useHead({ title: 'A2UI — decisões · Nova UI' })
const md = inlineMd
</script>

<template>
  <div>
    <article class="prose a2d">
      <p class="eyebrow">IA · A2UI</p>
      <h1>Decisões</h1>
      <p class="lead">
        As {{ a2ui.decisoes.length }} decisões de projeto do renderer A2UI da ui-nova. Todas estão aplicadas no catálogo,
        nos exemplos e no pacote {{ a2ui.package.name }} {{ a2ui.package.version }}. A coluna “Onde está aplicada” mostra onde
        conferir cada uma.
      </p>
    </article>
    <div class="prose a2d a2d--wide">
      <table>
        <thead><tr><th>#</th><th>Decisão</th><th>Escolha adotada</th><th>Onde está aplicada</th><th>Opções consideradas</th></tr></thead>
        <tbody>
          <tr v-for="d in a2ui.decisoes" :key="d.id" :id="d.id.toLowerCase()">
            <td>
              <div class="a2d__id">
                <strong>{{ d.id }}</strong>
                <VBadge size="sm" :variant="d.status === 'aplicado' ? 'success' : 'primary'">{{ d.status }}</VBadge>
              </div>
            </td>
            <td><strong v-html="md(d.decision)" /></td>
            <td v-html="md(d.adopted)" />
            <td v-html="md(d.where)" />
            <td class="a2d__muted" v-html="md(d.options)" />
          </tr>
        </tbody>
      </table>
      <h2 id="riscos">Riscos e como foram tratados</h2>
      <table>
        <thead><tr><th>#</th><th>Risco</th><th>Prob.</th><th>Impacto</th><th>Tratamento</th></tr></thead>
        <tbody>
          <tr v-for="r in a2ui.riscos" :key="r.id">
            <td>{{ r.id }}</td>
            <td v-html="md(r.risk)" />
            <td>{{ r.prob }}</td>
            <td>{{ r.impact }}</td>
            <td v-html="md(r.mitigation)" />
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.a2d--wide {
  max-width: 1100px;
  min-width: 0;
}
.a2d--wide :deep(table) {
  width: 100%;
  table-layout: fixed;
}
.a2d--wide :deep(td),
.a2d--wide :deep(td code) {
  overflow-wrap: anywhere;
  white-space: normal;
}
.a2d--wide :deep(table:first-of-type th:nth-child(1)) {
  width: 92px;
}
.a2d--wide :deep(table:first-of-type th:nth-child(2)) {
  width: 15%;
}
.a2d__id {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
}
.a2d__muted {
  color: var(--v-color-text-muted);
}
</style>
