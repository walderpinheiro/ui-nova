<script setup lang="ts">
import a2ui from '~/generated/a2ui.json'

definePageMeta({ layout: 'docs' })
useHead({ title: 'Skills para agentes · Nova UI' })

const md = inlineMd
const origin = useRequestURL().origin
const install = `# baixa as 5 skills de uma vez
curl -LO ${origin}/a2ui/skills/ui-nova-skills.zip

# pessoal: vale para todos os seus projetos
mkdir -p ~/.claude/skills && unzip -o ui-nova-skills.zip -d ~/.claude/skills

# ou só neste projeto (versionado com o repo)
mkdir -p .claude/skills && unzip -o ui-nova-skills.zip -d .claude/skills`
const one = (name: string) => `curl -LO ${origin}/a2ui/skills/${name}.zip && unzip -o ${name}.zip -d ~/.claude/skills`
</script>

<template>
  <div>
    <article class="prose a2s">
      <p class="eyebrow">IA · A2UI</p>
      <h1>Skills para agentes</h1>
      <p class="lead">
        {{ a2ui.skills.length }} skills no formato Agent Skills (Claude Code e compatíveis). Cada uma tem um
        <code>SKILL.md</code> curto, que diz o que faz e quando o agente deve usá-la, e referências geradas do código da lib.
      </p>

      <h2 id="instalar">Instalação</h2>
      <CodeBlock :code="install" lang="bash" title="Terminal" />
      <VButton size="sm" variant="primary" @click="downloadFile('/a2ui/skills/ui-nova-skills.zip')">Baixar todas (.zip)</VButton>
    </article>

    <div class="a2s__list">
      <VCard v-for="s in a2ui.skills" :key="s.name" variant="outlined" :id="s.name" class="a2s__card">
        <template #title><code class="a2s__name">{{ s.name }}</code></template>
        <template #description>{{ s.title }}</template>
        <div class="a2s__body">
          <p class="a2s__desc">{{ s.description }}</p>
          <dl class="a2s__dl">
            <div v-if="s.goal"><dt>Objetivo</dt><dd v-html="md(s.goal)" /></div>
            <div v-if="s.triggers"><dt>Dispara quando</dt><dd v-html="md(s.triggers)" /></div>
            <div v-if="s.generated"><dt>Referências geradas</dt><dd v-html="md(s.generated)" /></div>
          </dl>
          <p class="a2s__files">
            <span>Arquivos:</span>
            <a v-for="f in s.files" :key="f" :href="`/a2ui/skills/${s.name}/${f}`" target="_blank" rel="noopener"><code>{{ f }}</code></a>
          </p>
          <CodeBlock :code="one(s.name)" lang="bash" title="Só esta skill" compact />
        </div>
        <template #actions>
          <div class="a2s__actions">
            <VButton size="sm" variant="secondary" @click="downloadFile(`/a2ui/skills/${s.name}/SKILL.md`, `${s.name}-SKILL.md`)">Baixar SKILL.md</VButton>
            <VButton size="sm" variant="ghost" @click="downloadFile(`/a2ui/skills/${s.name}.zip`)">Baixar .zip</VButton>
          </div>
        </template>
      </VCard>
    </div>
  </div>
</template>

<style scoped>
.a2s__list {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
  max-width: 900px;
  margin-top: 32px;
}
.a2s__name {
  font-weight: 600;
  font-size: 15px;
}
.a2s__card {
  min-width: 0;
  overflow-wrap: anywhere;
}
.a2s__files code {
  white-space: normal;
  overflow-wrap: anywhere;
}
.a2s__body {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.a2s__desc {
  margin: 0;
  font-size: 14px;
  line-height: 1.55;
}
.a2s__dl {
  display: grid;
  gap: 8px;
  margin: 0;
}
.a2s__dl div {
  display: grid;
  grid-template-columns: 170px minmax(0, 1fr);
  gap: 12px;
  font-size: 13.5px;
}
.a2s__dl dt {
  font-weight: 600;
  color: var(--site-text-muted);
}
.a2s__dl dd {
  margin: 0;
}
.a2s__files {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 10px;
  font-size: 13px;
  margin: 0;
  color: var(--site-text-muted);
}
.a2s__actions {
  display: flex;
  gap: 8px;
}
@media (max-width: 700px) {
  .a2s__dl div {
    grid-template-columns: 1fr;
    gap: 2px;
  }
}
</style>
