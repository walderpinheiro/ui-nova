<script setup lang="ts">
definePageMeta({ layout: 'docs' })
useHead({ title: 'Instalação — Nova UI' })

const install = `npm install vueui-nova-kit
# ou
pnpm add vueui-nova-kit
yarn add vueui-nova-kit`

const styles = `// main.ts (ou um plugin do Nuxt)
import 'vueui-nova-kit/style.css'`

const globalReg = `import { createApp } from 'vue'
import * as Nova from 'vueui-nova-kit'
import 'vueui-nova-kit/style.css'
import App from './App.vue'

const app = createApp(App)

// registra todos os componentes V* exportados
for (const [name, component] of Object.entries(Nova)) {
  if (/^V[A-Z]/.test(name) && typeof component === 'object') {
    app.component(name, component)
  }
}

app.mount('#app')`

const perComponent = `<script setup lang="ts">
import { ref } from 'vue'
import { VButton, VSelect } from 'vueui-nova-kit'

const plano = ref('pro')
const opcoes = [
  { value: 'free', label: 'Free' },
  { value: 'pro', label: 'Pro' },
]
<\/script>

<template>
  <VSelect v-model="plano" :options="opcoes" label="Plano" />
  <VButton variant="primary">Assinar</VButton>
</template>`

const nuxtConfig = `// nuxt.config.ts
export default defineNuxtConfig({
  css: ['vueui-nova-kit/style.css'],
  build: { transpile: ['vueui-nova-kit'] },
})`

const nuxtPlugin = `// plugins/nova.ts — registro global (opcional)
import * as Nova from 'vueui-nova-kit'

export default defineNuxtPlugin((nuxtApp) => {
  for (const [name, component] of Object.entries(Nova)) {
    if (/^V[A-Z]/.test(name) && typeof component === 'object') {
      nuxtApp.vueApp.component(name, component)
    }
  }
})`

const viteMain = `// src/main.ts — projeto Vite + Vue 3
import { createApp } from 'vue'
import 'vueui-nova-kit/style.css'
import App from './App.vue'

createApp(App).mount('#app')`

const viteConfig = `// vite.config.ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
})`
</script>

<template>
  <article class="prose">
    <p class="eyebrow">Guia · Começando</p>
    <h1>Instalação</h1>
    <p class="lead">
      Instale o pacote, importe a folha de estilos uma única vez e use os componentes, registrando-os
      globalmente ou importando só o que precisa.
    </p>

    <h2 id="pacote">1. Instale o pacote</h2>
    <p>Requer Vue <code>^3.3</code>. O pacote é publicado como ESM e CJS.</p>
    <CodeBlock :code="install" lang="bash" title="Terminal" />

    <h2 id="estilos">2. Importe os estilos e tokens</h2>
    <p>
      O arquivo <code>vueui-nova-kit/style.css</code> contém os estilos de todos os componentes
      <strong>e</strong> os tokens de design (<code>--v-color-*</code>, <code>--v-radius-*</code>,
      <code>--v-space-*</code>, <code>--v-font-*</code>, <code>--v-motion-*</code>), já com as variações para
      <code>[data-theme="dark"]</code>. Importe-o uma vez, antes dos seus próprios estilos, para conseguir
      sobrescrever tokens com facilidade.
    </p>
    <CodeBlock :code="styles" lang="ts" title="main.ts" />
    <div class="callout">
      <strong>Só os tokens.</strong>
      Para usar apenas as variáveis, sem os estilos dos componentes, importe <code>vueui-nova-kit/tokens.css</code>.
      Os helpers de tokens em runtime (<code>setToken</code>, <code>resetTokens</code>, <code>listTokens</code>) vêm da
      entrada principal e de <code>vueui-nova-kit/tokens</code>; veja <NuxtLink to="/docs/customizacao">Customização de estilo</NuxtLink>.
    </div>

    <h2 id="registro">3. Registre os componentes</h2>
    <h3>Global</h3>
    <p>Prático para protótipos e apps que usam muitos componentes: todos ficam disponíveis em qualquer template.</p>
    <CodeBlock :code="globalReg" lang="ts" title="main.ts" />
    <h3>Por componente (recomendado)</h3>
    <p>Importe apenas o que usa. Com bundlers modernos, os componentes não usados ficam de fora do bundle.</p>
    <CodeBlock :code="perComponent" lang="vue" title="Assinatura.vue" />

    <h2 id="nuxt">Nuxt</h2>
    <p>
      Adicione o CSS em <code>nuxt.config.ts</code> e, se quiser registro global, um plugin. Os componentes
      funcionam com SSR; para evitar flash de tema, veja
      <NuxtLink to="/docs/tema#sem-flash">o script anti-flash</NuxtLink>.
    </p>
    <CodeBlock :code="nuxtConfig" lang="ts" title="nuxt.config.ts" />
    <CodeBlock :code="nuxtPlugin" lang="ts" title="plugins/nova.ts" />

    <h2 id="vite">Vite</h2>
    <p>Nenhuma configuração extra além do plugin padrão do Vue.</p>
    <CodeBlock :code="viteMain" lang="ts" title="src/main.ts" />
    <CodeBlock :code="viteConfig" lang="ts" title="vite.config.ts" />

    <h2 id="proximos">Próximos passos</h2>
    <ul>
      <li><NuxtLink to="/docs/tema">Configurar light/dark</NuxtLink></li>
      <li><NuxtLink to="/docs/customizacao">Personalizar cores, raios e tipografia</NuxtLink></li>
      <li><NuxtLink to="/docs/components/vbutton">Explorar o primeiro componente: VButton</NuxtLink></li>
    </ul>
  </article>
</template>

<style scoped>
.callout {
  margin: 20px 0;
  padding: 14px 16px;
  border-left: 3px solid var(--site-accent);
  border-radius: 0 var(--site-radius) var(--site-radius) 0;
  background: var(--site-accent-softer);
  font-size: 14px;
}
.callout strong {
  display: block;
  margin-bottom: 4px;
}
:deep(.code) {
  margin: 16px 0;
}
</style>
