<script setup lang="ts">
import type { IndexEntry } from '~/composables/useDocsIndex'

definePageMeta({ layout: 'docs' })
useHead({ title: 'Introdução — Nova UI' })

const { version, components, byCategory, pathFor, componentCount, moduleCount } = useDocsIndex()
const implemented = computed(() => components.filter((c) => c.implemented && c.kind !== 'module').length)
const topLevel = (items: IndexEntry[]) => items.filter((c) => !c.navParent)
const subCount = (items: IndexEntry[]) => items.filter((c) => !!c.navParent).length
const guides = GUIDE_PAGES.filter((g) => g.to !== '/docs')

const quick = `npm install vueui-nova-kit`
</script>

<template>
  <article class="prose intro">
    <p class="eyebrow">Guia · Começando</p>
    <h1>Introdução</h1>
    <p class="lead">
      O <strong>vueui-nova-kit</strong> é uma biblioteca de componentes Vue 3 com motion de verdade,
      temas light/dark por tokens CSS e atenção a acessibilidade. Esta documentação é gerada a partir
      do código-fonte da lib: descrições, props, eventos, slots e exemplos vêm dos arquivos
      <code>*.types.ts</code> e <code>*.stories.ts</code>.
    </p>

    <div class="intro__stats">
      <div><strong>{{ implemented }}</strong><span>componentes implementados</span></div>
      <div><strong>{{ moduleCount }}</strong><span>composables e utilitários</span></div>
      <div><strong>{{ byCategory.length }}</strong><span>grupos por propósito</span></div>
      <div><strong>v{{ version }}</strong><span>versão da lib</span></div>
    </div>

    <CodeBlock :code="quick" lang="bash" title="Terminal" />

    <h2 id="guias">Guias</h2>
    <div class="intro__guides">
      <NuxtLink v-for="g in guides" :key="g.to" :to="g.to" class="intro__guide">
        <span class="intro__guide-title">{{ g.title }} <span aria-hidden="true">→</span></span>
        <span class="intro__guide-desc">{{ g.description }}</span>
      </NuxtLink>
    </div>

    <h2 id="como-ler">Como ler uma página de componente</h2>
    <ul>
      <li><strong>Playground</strong> — controles gerados a partir das props tipadas; o snippet de código acompanha os controles e pode ser copiado.</li>
      <li><strong>Exemplos</strong> — as stories do Storybook da lib, renderizadas ao vivo, com o código de cada uma.</li>
      <li><strong>Props, Events e Slots</strong> — tabelas extraídas dos arquivos <code>*.types.ts</code>.</li>
      <li>Componentes sem stories ou sem tipos têm uma página mínima, sem props inventadas.</li>
    </ul>

    <h2 id="categorias">Componentes por propósito</h2>
    <p>
      Os {{ componentCount }} componentes estão agrupados pelo que fazem na interface, não pela pasta em que vivem na lib.
      Subcomponentes, como <code>VToolbarButton</code>, aparecem junto do componente pai. Os composables e utilitários
      ficam num grupo à parte, e os componentes de agentes ganharam uma <NuxtLink to="/docs/ia">seção de IA</NuxtLink> própria.
    </p>
    <div class="intro__cats">
      <section v-for="cat in byCategory" :key="cat.id" class="intro__cat" :class="{ 'intro__cat--ia': cat.id === 'ia' }">
        <header>
          <h3>
            <NuxtLink v-if="cat.id === 'ia'" to="/docs/ia">{{ cat.label }}</NuxtLink>
            <template v-else>{{ cat.label }}</template>
          </h3>
          <span class="intro__count">{{ topLevel(cat.items).length }}<template v-if="subCount(cat.items)"> + {{ subCount(cat.items) }} partes</template></span>
        </header>
        <p>{{ CATEGORY_DESCRIPTIONS[cat.id] ?? '' }}</p>
        <ul>
          <li v-for="c in topLevel(cat.items).slice(0, 8)" :key="c.slug">
            <NuxtLink :to="pathFor(c)">{{ c.name }}</NuxtLink>
          </li>
          <li v-if="topLevel(cat.items).length > 8" class="intro__more">+ {{ topLevel(cat.items).length - 8 }} na barra lateral</li>
        </ul>
      </section>
    </div>
  </article>
</template>

<style scoped>
.intro__stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin: 0 0 24px;
}
.intro__stats > div {
  padding: 16px 18px;
  border: 1px solid var(--site-accent-line);
  border-radius: var(--site-radius);
  background: var(--site-accent-softer);
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.intro__stats strong {
  font-family: var(--site-serif);
  font-weight: 400;
  font-size: 34px;
  line-height: 1;
  color: var(--site-accent-text);
}
.intro__stats span {
  font-size: 13px;
  color: var(--site-text-muted);
}
.intro__guides {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}
.intro__guide {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 16px;
  border: 1px solid var(--site-border);
  border-radius: var(--site-radius);
  text-decoration: none;
  color: var(--site-text);
  background: var(--site-surface);
  transition: border-color 0.2s var(--site-ease), transform 0.2s var(--site-ease), box-shadow 0.2s var(--site-ease);
}
.intro__guide:hover {
  border-color: var(--site-accent);
  transform: translateY(-2px);
  box-shadow: var(--site-shadow-float);
}
.intro__guide-title {
  font-weight: 600;
  color: var(--site-accent-text);
}
.intro__guide-desc {
  font-size: 13px;
  color: var(--site-text-muted);
  line-height: 1.5;
}
.intro__cats {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.intro__cat {
  padding: 16px 18px;
  border: 1px solid var(--site-border);
  border-radius: var(--site-radius);
  background: var(--site-surface);
}
.intro__cat header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.intro__cat h3 {
  margin: 0;
}
.intro__count {
  font-size: 12px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--site-accent-soft);
  color: var(--site-accent-text);
}
.intro__cat p {
  margin: 4px 0 8px;
  font-size: 13px;
  color: var(--site-text-muted);
}
.intro__cat ul {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 4px 12px;
  font-size: 14px;
}
.intro__cat li + li {
  margin-top: 0;
}
.intro__cat a {
  text-decoration: none;
}
.intro__cat--ia {
  border-color: var(--site-accent-line);
  background: var(--site-accent-softer);
}
.intro__more {
  color: var(--site-text-muted);
  font-size: 13px;
}
@media (max-width: 760px) {
  .intro__stats,
  .intro__guides,
  .intro__cats {
    grid-template-columns: 1fr;
  }
}
</style>
