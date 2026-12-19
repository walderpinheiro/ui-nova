<script setup lang="ts">
definePageMeta({ layout: 'docs' })
useHead({ title: 'Configuração de tema — Nova UI' })

const { resolved, set, sync } = useSiteTheme()
onMounted(sync)

const attr = `<!-- o tema vem do atributo data-theme em um ancestral (normalmente <html>) -->
<html data-theme="light">  <!-- claro -->
<html data-theme="dark">   <!-- escuro -->
<html data-theme="system"> <!-- segue prefers-color-scheme -->`

const useThemeCode = `<script setup lang="ts">
import { useTheme, VButton } from 'vueui-nova-kit'

const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme({
  default: 'system',      // 'light' | 'dark' | 'system'
  storageKey: 'v-theme',  // false desativa a persistência
  // target: document.documentElement (padrão)
})
<\/script>

<template>
  <VButton variant="secondary" @click="toggleTheme()">
    Tema: {{ resolvedTheme }}
  </VButton>
  <VButton variant="ghost" @click="setTheme('system')">Seguir o sistema</VButton>
</template>`

const scoped = `<!-- data-theme vale para a subárvore: dá para ter uma seção escura numa página clara -->
<section data-theme="dark">
  <VCard>Sempre escuro</VCard>
</section>

<!-- as classes v-theme-dark e v-theme-light fazem o mesmo -->
<section class="v-theme-dark">
  <VCard>Sempre escuro</VCard>
</section>`

const noFlash = `// nuxt.config.ts — aplica o tema salvo antes da primeira pintura
const themeScript = \`(function(){try{
  var s = localStorage.getItem('v-theme');
  var t = (s === 'light' || s === 'dark') ? s
    : (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', t);
}catch(e){}})();\`

export default defineNuxtConfig({
  app: { head: { script: [{ innerHTML: themeScript, tagPosition: 'head' }] } },
})`

const own = `/* seus estilos também podem reagir ao tema usando os tokens */
.minha-caixa {
  background: var(--v-color-surface);
  color: var(--v-color-text);
  border: 1px solid var(--v-color-border);
}
.meu-selo {
  background: var(--v-color-primary);
  color: var(--v-color-on-primary); /* branco no claro, escuro no tema escuro */
}
[data-theme='dark'] .minha-caixa {
  box-shadow: none;
}`
</script>

<template>
  <article class="prose">
    <p class="eyebrow">Guia · Fundamentos</p>
    <h1>Configuração de tema</h1>
    <p class="lead">
      Light e dark são definidos por tokens CSS. Basta mudar o atributo <code>data-theme</code>; nenhum
      componente precisa ser re-renderizado.
    </p>

    <h2 id="data-theme">O atributo data-theme</h2>
    <p>
      Os tokens <code>--v-*</code> têm valores padrão em <code>:root</code> e são redefinidos em
      <code>[data-theme="dark"]</code>. Com <code>system</code>, a lib usa a media query
      <code>prefers-color-scheme</code>.
    </p>
    <CodeBlock :code="attr" lang="html" title="index.html" />
    <p>
      No escuro, superfícies, texto e bordas trocam de valor, e a escala da primária inverte: a cor de destaque é
      tinta escura no claro e fica clara no escuro. Por isso o texto sobre a primária vem de
      <code>--v-color-on-primary</code>, que acompanha o tema. Nos seus estilos, use esse token em vez de branco
      fixo.
    </p>

    <h2 id="runtime">Troca em runtime com useTheme()</h2>
    <p>
      O composable <code>useTheme()</code> aplica o atributo, persiste a escolha em
      <code>localStorage</code> e expõe o tema resolvido (<code>light</code> ou <code>dark</code>).
    </p>
    <div class="demo">
      <div class="demo__row">
        <span class="demo__label">Tema deste site agora: <strong>{{ resolved }}</strong></span>
        <div class="demo__btns">
          <VButton size="sm" :variant="resolved === 'light' ? 'primary' : 'secondary'" @click="set('light')">Light</VButton>
          <VButton size="sm" :variant="resolved === 'dark' ? 'primary' : 'secondary'" @click="set('dark')">Dark</VButton>
        </div>
      </div>
      <div class="demo__preview">
        <VBadge variant="primary">Primária</VBadge>
        <VTag variant="soft">Tag</VTag>
        <VSwitch :model-value="resolved === 'dark'" label="Modo escuro" @update:model-value="(v: boolean) => set(v ? 'dark' : 'light')" />
      </div>
    </div>
    <CodeBlock :code="useThemeCode" lang="vue" title="ThemeSwitch.vue" />
    <p>
      Veja a <NuxtLink to="/docs/components/usetheme">referência completa de useTheme</NuxtLink>.
    </p>

    <h2 id="escopo">Tema por seção</h2>
    <p>Como o tema é um atributo, ele vale para toda a subárvore e pode ser aplicado só em uma seção.</p>
    <CodeBlock :code="scoped" lang="html" />

    <h2 id="sem-flash">Evitando flash (SSR)</h2>
    <p>
      Em apps renderizados no servidor, aplique o tema salvo com um script inline no
      <code>&lt;head&gt;</code>, antes da primeira pintura. Este site usa exatamente este script.
    </p>
    <CodeBlock :code="noFlash" lang="ts" title="nuxt.config.ts" />

    <h2 id="toggle">O toggle deste site</h2>
    <p>
      O botão de sol/lua no cabeçalho chama <code>useTheme().setTheme()</code> e grava a escolha na
      chave <code>v-theme</code>. Na primeira visita, o site segue a preferência do sistema operacional.
    </p>
    <CodeBlock :code="own" lang="css" title="app.css" />
  </article>
</template>

<style scoped>
.demo {
  margin: 16px 0;
  border: 1px solid var(--site-accent-line);
  border-radius: var(--site-radius);
  overflow: hidden;
}
.demo__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 12px 16px;
  background: var(--site-accent-softer);
  border-bottom: 1px solid var(--site-accent-line);
}
.demo__label {
  font-size: 14px;
}
.demo__btns {
  display: flex;
  gap: 8px;
}
.demo__preview {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  padding: 24px 16px;
  background: var(--site-surface);
}
:deep(.code) {
  margin: 16px 0;
}
</style>
