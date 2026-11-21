<script setup lang="ts">
useHead({ title: 'Nova UI — componentes Vue 3 com motion, temas e acessibilidade' })

const { version, tokenCount, components, categories } = useDocsIndex()
const componentTotal = components.filter((c) => c.implemented && c.kind !== 'module').length
const moduleTotal = components.filter((c) => c.kind === 'module').length
const storyCount = components.reduce((n, c) => n + (c.stories || 0), 0)

/* ---------- estado dos cards do hero (componentes reais) ---------- */
const plan = ref('pro')
const planOptions = [
  { value: 'starter', label: 'Starter' },
  { value: 'pro', label: 'Pro — R$ 49/mês' },
  { value: 'team', label: 'Team' },
  { value: 'enterprise', label: 'Enterprise' },
]
const notify = ref(true)
const autosave = ref(false)
const tab = ref('visao')
const tabItems = [
  { value: 'visao', label: 'Visão geral' },
  { value: 'uso', label: 'Uso' },
  { value: 'faturas', label: 'Faturas' },
]
const chartData = [
  { label: 'S', value: 32, display: '32k' },
  { label: 'T', value: 48, display: '48k' },
  { label: 'Q', value: 41, display: '41k' },
  { label: 'Q', value: 66, display: '66k' },
  { label: 'S', value: 54, display: '54k' },
  { label: 'S', value: 72, display: '72k' },
  { label: 'D', value: 60, display: '60k' },
]
const period = ref('7d')

/* VSelect aberto: o painel é o real; abrimos via clique no gatilho após montar */
const selectWrap = ref<HTMLElement | null>(null)
onMounted(() => {
  requestAnimationFrame(() => {
    const trigger = selectWrap.value?.querySelector<HTMLButtonElement>('.v-select__trigger, button[aria-haspopup]')
    trigger?.click()
  })
})

/* ---------- reveal on scroll ---------- */
let io: IntersectionObserver | null = null
onMounted(() => {
  const root = document.querySelector<HTMLElement>('.landing')
  const els = document.querySelectorAll<HTMLElement>('.landing .reveal')
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach((el) => el.classList.add('is-visible'))
    return
  }
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible')
          io?.unobserve(e.target)
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  )
  // só esconde os blocos depois que o JS montou: sem JS o conteúdo continua visível
  root?.classList.add('reveal-ready')
  els.forEach((el) => io!.observe(el))
})
onBeforeUnmount(() => io?.disconnect())

/* ---------- seções ---------- */
const stack = ['Vue 3', 'Nuxt', 'Vite', 'TypeScript', 'Storybook', 'Vitest']

const motionPress = ref(0)
const themeA = ref(true)
const a11ySeg = ref('teclado')

const installCode = `npm install vueui-nova-kit`
const usageCode = `<script setup lang="ts">
import { VButton, VSelect } from 'vueui-nova-kit'
import 'vueui-nova-kit/style.css'
<\/script>

<template>
  <VButton variant="primary">Começar</VButton>
</template>`
</script>

<template>
  <div class="landing">
    <a class="skip" href="#conteudo">Pular para o conteúdo</a>

    <div class="announce">
      <span>vueui-nova-kit {{ version }} — {{ componentTotal }} componentes e {{ moduleTotal }} composables documentados.</span>
      <NuxtLink to="/docs/ia">Nova seção de IA e A2UI <span aria-hidden="true">→</span></NuxtLink>
    </div>

    <SiteHeader />

    <main id="conteudo">
      <!-- ================= HERO ================= -->
      <section class="hero" aria-labelledby="hero-title">
        <div class="hero__bg" aria-hidden="true" />
        <div class="hero__copy site-wrap">
          <p class="pill rise" style="--delay: 40ms">
            <span class="pill__dot" aria-hidden="true" />
            Biblioteca de componentes Vue 3
          </p>
          <h1 id="hero-title" class="hero__title serif rise" style="--delay: 120ms">
            Interfaces com movimento
            <span class="hero__title-light">que parecem vivas.</span>
          </h1>
          <p class="hero__sub rise" style="--delay: 220ms">
            Componentes acessíveis, temas light/dark por tokens e animações com springs, prontos para
            Nuxt e Vite. Instale, importe e personalize sem reescrever nada.
          </p>
          <div class="hero__ctas rise" style="--delay: 300ms">
            <VButton variant="primary" size="lg" shape="pill" @click="navigateTo('/docs/instalacao')">
              Começar
              <template #icon-end>
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
              </template>
            </VButton>
            <VButton variant="outline" size="lg" shape="pill" class="hero__outline" @click="navigateTo('/docs/components/vbutton')">
              Ver componentes
            </VButton>
          </div>
          <p class="hero__install rise" style="--delay: 360ms">
            <code>npm install vueui-nova-kit</code>
          </p>
        </div>

        <!-- cards flutuantes com componentes reais -->
        <div class="stage site-wrap">
          <div class="float f-select" style="--rot: -4deg; --delay: 420ms">
            <p class="float__title">Plano</p>
            <div ref="selectWrap" class="f-select__wrap">
              <ClientOnly>
                <VSelect v-model="plan" :options="planOptions" label="Escolha o plano" :teleport="false" size="md" />
                <template #fallback><div class="skel" style="height: 64px" /></template>
              </ClientOnly>
            </div>
          </div>

          <div class="float f-switch" style="--rot: 3deg; --delay: 520ms">
            <p class="float__title">Preferências</p>
            <div class="f-switch__list">
              <VSwitch v-model="notify" label="Notificações" description="Avisar quando um deploy terminar" />
              <VSwitch v-model="autosave" label="Salvar automaticamente" />
            </div>
          </div>

          <div class="float f-tags" style="--rot: -2deg; --delay: 600ms">
            <div class="f-tags__row">
              <VBadge variant="primary">Novo</VBadge>
              <VBadge variant="success">Estável</VBadge>
              <VBadge variant="count" count="12" />
            </div>
            <div class="f-tags__row">
              <VTag variant="soft">motion</VTag>
              <VTag variant="outline">a11y</VTag>
              <VTag>tokens</VTag>
            </div>
          </div>

          <div class="float f-tabs" style="--rot: 2.5deg; --delay: 460ms">
            <VTabs v-model="tab" :items="tabItems" variant="pill" size="sm" aria-label="Seções da conta">
              <p class="f-tabs__body">
                {{ tab === 'visao' ? 'Tudo em dia. Próxima cobrança em 12 de dez.' : tab === 'uso' ? '82% da cota de builds usada neste mês.' : '3 faturas pagas · nenhuma em aberto.' }}
              </p>
            </VTabs>
          </div>

          <div class="float f-chart" style="--rot: -1.5deg; --delay: 680ms">
            <div class="f-chart__head">
              <div>
                <p class="float__title">Instalações</p>
                <p class="f-chart__value serif">412k</p>
              </div>
              <VSegmentedControl
                v-model="period"
                :options="[{ value: '7d', label: '7d' }, { value: '30d', label: '30d' }]"
                size="sm"
                aria-label="Período"
              />
            </div>
            <VBarChart :data="chartData" :active="5" :height="120" variant="pill" tone="primary" show-value="active" aria-label="Instalações por dia" />
          </div>

          <div class="float f-stat" style="--rot: 4deg; --delay: 760ms">
            <VStatCard label="Tempo até o primeiro render" value="38 ms" caption="mediana, últimas 24h" delta="-12%" trend="up" variant="plain" size="sm" />
          </div>
        </div>
      </section>

      <!-- ================= STRIP ================= -->
      <section class="strip site-wrap reveal" aria-label="Números e ecossistema">
        <p class="strip__lead">Feito para o ecossistema que você já usa</p>
        <ul class="strip__logos">
          <li v-for="s in stack" :key="s">{{ s }}</li>
        </ul>
        <dl class="strip__stats">
          <div><dt>Componentes</dt><dd class="serif">{{ componentTotal }}</dd></div>
          <div><dt>Composables e utilitários</dt><dd class="serif">{{ moduleTotal }}</dd></div>
          <div><dt>Exemplos ao vivo</dt><dd class="serif">{{ storyCount }}</dd></div>
          <div><dt>Grupos por propósito</dt><dd class="serif">{{ categories.length }}</dd></div>
          <div><dt>Tokens CSS --v-*</dt><dd class="serif">{{ tokenCount }}</dd></div>
        </dl>
      </section>

      <!-- ================= FEATURES ================= -->
      <section class="features site-wrap" aria-labelledby="features-title">
        <header class="section-head reveal">
          <p class="eyebrow">Por que Nova</p>
          <h2 id="features-title" class="serif">Detalhes que você sente <span class="light">antes de perceber.</span></h2>
        </header>

        <div class="feat reveal">
          <div class="feat__text">
            <p class="eyebrow">Motion</p>
            <h3 class="serif">Springs, não só transições.</h3>
            <p>
              Cada componente tem estados de entrada, pressão e foco com durações em tokens e curvas de mola.
              A prop <code>motion</code> escolhe entre <em>default</em>, <em>expressive</em> e <em>none</em>.
            </p>
            <NuxtLink to="/docs/customizacao#motion">Tokens de motion →</NuxtLink>
          </div>
          <div class="feat__demo">
            <div class="demo-card">
              <VButton variant="primary" motion="expressive" @click="motionPress++">Pressione ({{ motionPress }})</VButton>
              <VSwitch v-model="notify" motion="expressive" label="Spring" />
              <VProgress variant="linear" :value="72" state="determinate" aria-label="Progresso" />
            </div>
          </div>
        </div>

        <div class="feat feat--rev reveal">
          <div class="feat__text">
            <p class="eyebrow">Temas</p>
            <h3 class="serif">Light e dark com um atributo.</h3>
            <p>
              Todos os valores vêm de tokens <code>--v-*</code>. Troque <code>data-theme</code> em qualquer
              elemento e só aquela subárvore muda, sem re-render.
            </p>
            <NuxtLink to="/docs/tema">Configurar tema →</NuxtLink>
          </div>
          <div class="feat__demo feat__demo--split">
            <div data-theme="light" class="theme-pane">
              <VBadge variant="primary">light</VBadge>
              <VSwitch v-model="themeA" label="Ativo" size="sm" />
              <VButton size="sm" variant="primary">Salvar</VButton>
            </div>
            <div data-theme="dark" class="theme-pane">
              <VBadge variant="primary">dark</VBadge>
              <VSwitch v-model="themeA" label="Ativo" size="sm" />
              <VButton size="sm" variant="primary">Salvar</VButton>
            </div>
          </div>
        </div>

        <div class="feat reveal">
          <div class="feat__text">
            <p class="eyebrow">Acessibilidade</p>
            <h3 class="serif">Teclado, leitores de tela e foco visível.</h3>
            <p>
              Papéis ARIA corretos, navegação por setas, foco sempre visível e respeito a
              <code>prefers-reduced-motion</code>. Cada página documenta o comportamento de teclado.
            </p>
            <NuxtLink to="/docs/components/vselect#acessibilidade">Exemplo: VSelect →</NuxtLink>
          </div>
          <div class="feat__demo">
            <div class="demo-card">
              <VSegmentedControl
                v-model="a11ySeg"
                :options="[{ value: 'teclado', label: 'Teclado' }, { value: 'leitor', label: 'Leitor' }, { value: 'motion', label: 'Motion' }]"
                aria-label="Recurso"
              />
              <p class="demo-card__note">
                <template v-if="a11ySeg === 'teclado'">Use <VKbd :keys="['←', '→']" size="sm" /> para mudar e <VKbd :keys="['Tab']" size="sm" /> para sair.</template>
                <template v-else-if="a11ySeg === 'leitor'">Rótulos, estados e mudanças anunciados via <code>aria-*</code>.</template>
                <template v-else>Durações vão a zero quando o sistema pede menos movimento.</template>
              </p>
            </div>
          </div>
        </div>

        <div class="feat feat--rev reveal">
          <div class="feat__text">
            <p class="eyebrow">Reuso</p>
            <h3 class="serif">Componha, não copie.</h3>
            <p>
              Componentes pequenos que se encaixam, composables exportados (<code>useTheme</code>,
              <code>useSpringValue</code>, <code>usePointerDrag</code>) e tokens por componente para ajustes finos.
            </p>
            <NuxtLink to="/docs">Explorar a documentação →</NuxtLink>
          </div>
          <div class="feat__demo">
            <div class="demo-card demo-card--row">
              <VStatCard label="Builds" value="1.284" delta="+8%" trend="up" variant="tinted" size="sm" />
              <VStatCard label="Falhas" value="3" delta="-2" trend="down" variant="outlined" size="sm" />
            </div>
          </div>
        </div>
      </section>

      <!-- ================= INSTALL ================= -->
      <section class="install reveal" aria-labelledby="install-title">
        <div class="install__inner site-wrap">
          <div class="install__copy">
            <p class="install__eyebrow">Comece em um minuto</p>
            <h2 id="install-title" class="serif">Um comando. <span class="light">Zero configuração.</span></h2>
            <p>Funciona com Nuxt e Vite. Importe a folha de estilos uma vez e use os componentes onde quiser.</p>
            <div class="install__ctas">
              <VButton variant="inverse" shape="pill" @click="navigateTo('/docs/instalacao')">Guia de instalação</VButton>
              <NuxtLink to="/docs/customizacao" class="install__link">Personalizar tokens →</NuxtLink>
            </div>
          </div>
          <div class="install__code">
            <CodeBlock :code="installCode" lang="bash" title="Terminal" />
            <CodeBlock :code="usageCode" lang="vue" title="App.vue" />
          </div>
        </div>
      </section>
    </main>

    <footer class="foot">
      <div class="site-wrap foot__inner">
        <div class="foot__brand">
          <SiteLogo />
          <p>Componentes Vue 3 com motion, temas e acessibilidade.</p>
        </div>
        <nav class="foot__cols" aria-label="Rodapé">
          <div>
            <p>Guia</p>
            <NuxtLink to="/docs">Introdução</NuxtLink>
            <NuxtLink to="/docs/instalacao">Instalação</NuxtLink>
            <NuxtLink to="/docs/tema">Tema</NuxtLink>
            <NuxtLink to="/docs/customizacao">Customização</NuxtLink>
          </div>
          <div>
            <p>Componentes</p>
            <NuxtLink to="/docs/components/vbutton">VButton</NuxtLink>
            <NuxtLink to="/docs/components/vselect">VSelect</NuxtLink>
            <NuxtLink to="/docs/components/vtabs">VTabs</NuxtLink>
            <NuxtLink to="/docs/components/vbarchart">VBarChart</NuxtLink>
          </div>
        </nav>
      </div>
      <div class="site-wrap foot__base">
        <span>vueui-nova-kit {{ version }}</span>
        <span>Documentação gerada a partir do código-fonte.</span>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.skip {
  position: absolute;
  left: 12px;
  top: -60px;
  z-index: 100;
  padding: 8px 12px;
  border-radius: 8px;
  background: var(--site-accent);
  color: var(--site-on-accent);
}
.skip:focus {
  top: 12px;
}

/* ---------- announce ---------- */
.announce {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  padding: 10px 16px;
  font-size: 14px;
  background: var(--v-color-primary-700);
  color: var(--v-color-on-primary);
}
.announce a {
  color: inherit;
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: color-mix(in srgb, currentColor 50%, transparent);
}

/* ---------- hero ---------- */
.hero {
  position: relative;
  overflow: hidden;
  padding: 88px 0 0;
  isolation: isolate;
}
.hero__bg {
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    radial-gradient(60% 50% at 50% 0%, color-mix(in srgb, var(--v-color-primary-500) 20%, transparent), transparent 70%),
    linear-gradient(
      180deg,
      color-mix(in srgb, var(--v-color-primary-500) 9%, var(--site-bg)) 0%,
      var(--site-bg) 38%,
      color-mix(in srgb, var(--v-color-primary-500) 55%, var(--site-bg)) 72%,
      var(--v-color-primary-600) 100%
    );
}
.hero__bg::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle, color-mix(in srgb, var(--v-color-primary-500) 22%, transparent) 1px, transparent 1.2px);
  background-size: 22px 22px;
  mask-image: linear-gradient(180deg, black, transparent 45%);
  -webkit-mask-image: linear-gradient(180deg, black, transparent 45%);
}
.hero__copy {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 2;
}
.pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 24px;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--site-accent-text);
  background: var(--site-accent-soft);
  border: 1px solid var(--site-accent-line);
}
.pill__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--site-accent);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--v-color-primary-500) 22%, transparent);
}
.hero__title {
  margin: 0;
  font-size: clamp(46px, 7.4vw, 96px);
  line-height: 0.98;
  letter-spacing: -0.035em;
  color: var(--site-text);
  max-width: 14ch;
}
.hero__title-light {
  display: block;
  font-style: italic;
  color: color-mix(in srgb, var(--site-accent-text) 78%, var(--site-bg));
}
.hero__sub {
  max-width: 500px;
  margin: 24px 0 0;
  font-size: 18px;
  line-height: 1.6;
  color: var(--site-text-muted);
}
.hero__ctas {
  display: flex;
  gap: 12px;
  margin-top: 32px;
  flex-wrap: wrap;
  justify-content: center;
}
.hero__outline {
  background: color-mix(in srgb, var(--site-surface) 70%, transparent);
}
.hero__install {
  margin: 18px 0 0;
  font-size: 13px;
  color: var(--site-text-muted);
}

/* ---------- floating stage ---------- */
.stage {
  position: relative;
  height: 600px;
  margin-top: -40px;
}
.float {
  position: absolute;
  padding: 18px;
  border-radius: 18px;
  background: var(--site-surface);
  border: 1px solid color-mix(in srgb, var(--site-border) 80%, transparent);
  box-shadow: var(--site-shadow-float);
  transform: rotate(var(--rot, 0deg));
  animation:
    site-float-in 0.9s var(--site-ease) both,
    site-bob 7s ease-in-out 1.2s infinite;
  animation-delay: var(--delay, 0ms), calc(var(--delay, 0ms) + 1s);
}
.float:nth-child(even) {
  animation-duration: 0.9s, 8.5s;
}
.float__title {
  margin: 0 0 10px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--site-text-muted);
}
.skel {
  border-radius: 10px;
  background: var(--site-muted);
}

.f-select {
  left: -16px;
  top: -250px;
  width: 280px;
  z-index: 3;
}
.f-select__wrap {
  height: 270px;
}
.f-select__wrap :deep(.v-select__control-shell) {
  position: relative;
}
.f-select__wrap :deep(.v-select__panel) {
  position: absolute !important;
  top: calc(100% + 6px) !important;
  left: 0 !important;
  right: 0 !important;
  bottom: auto !important;
  width: auto !important;
  max-height: none !important;
  transform: none !important;
}
.f-switch {
  left: 4%;
  top: 150px;
  width: 300px;
}
.f-switch__list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.f-tags {
  right: -16px;
  top: -230px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.f-tags__row {
  display: flex;
  gap: 8px;
  align-items: center;
}
.f-tabs {
  right: -28px;
  top: -110px;
  width: 300px;
}
.f-tabs__body {
  margin: 14px 2px 0;
  font-size: 14px;
  color: var(--site-text-muted);
  min-height: 42px;
}
.f-chart {
  left: 50%;
  margin-left: -230px;
  top: 150px;
  width: 460px;
  z-index: 2;
}
.f-chart__head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
}
.f-chart__head .float__title {
  margin-bottom: 0;
}
.f-chart__value {
  margin: 0;
  font-size: 40px;
  line-height: 1.1;
  color: var(--site-accent-text);
}
.f-stat {
  right: 3%;
  top: 150px;
  width: 280px;
  padding: 8px;
}

/* ---------- strip ---------- */
.strip {
  padding: 64px 0 24px;
  text-align: center;
}
.strip__lead {
  margin: 0 0 24px;
  color: var(--site-text-muted);
  font-size: 15px;
}
.strip__logos {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px 32px;
}
.strip__logos li {
  font-size: 26px;
  font-weight: 600;
  letter-spacing: -0.03em;
  color: color-mix(in srgb, var(--site-text-muted) 80%, var(--site-bg));
}
.strip__logos li:nth-child(odd) {
  font-family: var(--site-serif);
  font-weight: 400;
  font-size: 30px;
  font-style: italic;
}
.strip__stats {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  margin: 56px 0 0;
  border-top: 1px solid var(--site-border);
  border-bottom: 1px solid var(--site-border);
}
.strip__stats > div {
  padding: 28px 16px;
  display: flex;
  flex-direction: column-reverse;
  gap: 4px;
}
.strip__stats > div + div {
  border-left: 1px solid var(--site-border);
}
.strip__stats dt {
  font-size: 13px;
  color: var(--site-text-muted);
}
.strip__stats dd {
  margin: 0;
  font-size: 52px;
  line-height: 1;
  color: var(--site-accent-text);
}

/* ---------- features ---------- */
.features {
  padding: 96px 0 48px;
}
.section-head {
  text-align: center;
  margin-bottom: 64px;
}
.section-head h2 {
  margin: 10px auto 0;
  font-size: clamp(36px, 5vw, 60px);
  line-height: 1.04;
  max-width: 16ch;
}
.light {
  color: var(--site-text-muted);
  font-style: italic;
}
.feat {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  gap: 56px;
  align-items: center;
  padding: 40px 0;
}
.feat--rev .feat__text {
  order: 2;
}
.feat__text h3 {
  margin: 8px 0 12px;
  font-size: clamp(30px, 3.4vw, 42px);
  line-height: 1.08;
}
.feat__text p {
  color: var(--site-text-muted);
  font-size: 16px;
}
.feat__text a {
  font-weight: 500;
  text-decoration: none;
}
.feat__demo {
  padding: 40px;
  border-radius: 24px;
  background:
    radial-gradient(circle, color-mix(in srgb, var(--v-color-primary-500) 18%, transparent) 1px, transparent 1.2px) 0 0 / 18px 18px,
    linear-gradient(140deg, var(--site-accent-soft), var(--site-accent-softer));
  border: 1px solid var(--site-accent-line);
}
.demo-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 18px;
  padding: 24px;
  border-radius: 18px;
  background: var(--site-surface);
  box-shadow: var(--site-shadow-float);
}
.demo-card :deep(.v-progress) {
  align-self: stretch;
}
.demo-card--row {
  flex-direction: row;
  flex-wrap: wrap;
  align-items: stretch;
}
.demo-card--row > * {
  flex: 1 1 160px;
}
.demo-card__note {
  margin: 0;
  font-size: 14px;
  color: var(--site-text-muted);
  min-height: 44px;
}
.feat__demo--split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}
.theme-pane {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  padding: 22px;
  border-radius: 18px;
  background: var(--v-color-surface);
  color: var(--v-color-text);
  border: 1px solid var(--v-color-border);
  box-shadow: var(--site-shadow-float);
}

/* ---------- install ---------- */
.install {
  margin: 64px 0 0;
  padding: 88px 0;
  background:
    radial-gradient(70% 90% at 85% 10%, color-mix(in srgb, var(--v-color-primary-400) 55%, transparent), transparent 70%),
    linear-gradient(135deg, var(--v-color-primary-700), var(--v-color-primary-600) 55%, var(--v-color-primary-500));
  color: var(--v-color-on-primary);
}
.install__inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  gap: 56px;
  align-items: center;
}
.install__eyebrow {
  margin: 0;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: color-mix(in srgb, var(--v-color-on-primary) 78%, transparent);
}
.install h2 {
  margin: 10px 0 16px;
  font-size: clamp(36px, 4.6vw, 58px);
  line-height: 1.04;
}
.install .light {
  color: color-mix(in srgb, var(--v-color-on-primary) 70%, transparent);
}
.install__copy > p {
  font-size: 17px;
  color: color-mix(in srgb, var(--v-color-on-primary) 86%, transparent);
}
.install__ctas {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-top: 28px;
  flex-wrap: wrap;
}
.install__link {
  color: var(--v-color-on-primary);
  font-weight: 500;
}
.install__code {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.install__code :deep(.code) {
  box-shadow: 0 24px 60px -20px color-mix(in srgb, var(--v-color-primary-900) 60%, transparent);
}

/* ---------- footer ---------- */
.foot {
  padding: 56px 0 28px;
  border-top: 1px solid var(--site-border);
}
.foot__inner {
  display: flex;
  justify-content: space-between;
  gap: 40px;
  flex-wrap: wrap;
}
.foot__brand p {
  margin: 12px 0 0;
  color: var(--site-text-muted);
  font-size: 14px;
  max-width: 300px;
}
.foot__cols {
  display: flex;
  gap: 64px;
}
.foot__cols div {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 14px;
}
.foot__cols p {
  margin: 0 0 4px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--site-text-muted);
}
.foot__cols a {
  color: var(--site-text);
  text-decoration: none;
}
.foot__cols a:hover {
  color: var(--site-accent-text);
}
.foot__base {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-top: 48px;
  padding-top: 20px;
  border-top: 1px solid var(--site-border);
  font-size: 13px;
  color: var(--site-text-muted);
}

/* ---------- responsivo ---------- */
@media (max-width: 1180px) {
  .stage {
    height: auto;
    margin-top: 56px;
    padding-bottom: 64px;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 28px;
    align-items: start;
  }
  .float {
    position: relative;
    inset: auto;
    margin: 0;
    width: auto;
  }
  .f-chart {
    grid-column: 1 / -1;
    margin-left: 0;
  }
}
@media (max-width: 860px) {
  .feat,
  .install__inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
  }
  .feat--rev .feat__text {
    order: 0;
  }
  .strip__stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .strip__stats > div:nth-child(3) {
    border-left: 0;
  }
  .strip__logos {
    justify-content: center;
  }
}
@media (max-width: 620px) {
  .stage {
    grid-template-columns: 1fr;
  }
  .feat__demo {
    padding: 20px;
  }
  .feat__demo--split {
    grid-template-columns: 1fr;
  }
  .hero__sub {
    font-size: 16px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .float {
    animation: none;
  }
}
</style>
