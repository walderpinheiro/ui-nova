// https://nuxt.com/docs/api/configuration/nuxt-config
const themeScript = `(function(){try{var k='v-theme',s=localStorage.getItem(k);var t=(s==='light'||s==='dark')?s:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','light');}})();`

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  ssr: true,
  css: ['vueui-nova-kit/style.css', '@vueui-nova/a2ui/style.css', '~/assets/css/main.css'],
  vue: {
    // os exemplos das stories são templates em string, compilados em runtime
    runtimeCompiler: true,
  },
  app: {
    head: {
      htmlAttrs: { lang: 'pt-BR' },
      title: 'Nova UI — componentes Vue 3',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Documentação do vueui-nova-kit: componentes Vue 3 com motion, temas e acessibilidade.' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap',
        },
      ],
      script: [{ innerHTML: themeScript, tagPosition: 'head' }],
    },
  },
  build: { transpile: ['vueui-nova-kit', '@vueui-nova/a2ui'] },
  vite: {
    optimizeDeps: { include: ['vueui-nova-kit', '@vueui-nova/a2ui'] },
    // o CSS da lib (rc.4) contém @media(min-width:var(--v-breakpoint-*)), que o
    // lightningcss rejeita; o minificador do esbuild apenas preserva a regra.
    build: { cssMinify: 'esbuild' },
  },
  typescript: { strict: true },
})
