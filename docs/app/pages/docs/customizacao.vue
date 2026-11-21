<script setup lang="ts">
import { setToken, resetTokens, useReducedMotion } from 'vueui-nova-kit'

definePageMeta({ layout: 'docs' })
useHead({ title: 'Customização de estilo — Nova UI' })

type Preset = { value: string; label: string; base: string | null }
const presets: Preset[] = [
  { value: 'padrao', label: 'Padrão', base: null },
  { value: 'purple', label: 'Roxo', base: '--v-color-purple-base' },
  { value: 'pink', label: 'Rosa', base: '--v-color-pink-base' },
  { value: 'orange', label: 'Laranja', base: '--v-color-orange-base' },
]
const radii = [
  { value: 'reto', label: 'Reto' },
  { value: 'padrao', label: 'Padrão' },
  { value: 'suave', label: 'Arredondado' },
]
const fonts = [
  { value: 'sans', label: 'Sans' },
  { value: 'mono', label: 'Mono' },
]

const color = ref('padrao')
const radius = ref('padrao')
const font = ref('sans')
const appliedGlobally = ref(false)
const reduced = useReducedMotion()
const demoSwitch = ref(true)
const demoSeg = ref('mes')

/** Escala primária derivada de outro token de paleta — só tokens, sem cor fixa. */
function scaleFrom(base: string): Record<string, string> {
  const b = `var(${base})`
  const mixBg = (p: number) => `color-mix(in srgb, ${b} ${p}%, var(--v-color-bg))`
  const mixText = (p: number) => `color-mix(in srgb, ${b} ${p}%, var(--v-color-text))`
  return {
    '--v-color-primary-50': mixBg(10),
    '--v-color-primary-100': mixBg(18),
    '--v-color-primary-200': mixBg(32),
    '--v-color-primary-300': mixBg(55),
    '--v-color-primary-400': mixBg(78),
    '--v-color-primary-500': b,
    '--v-color-primary-600': mixText(86),
    '--v-color-primary-700': mixText(72),
    '--v-color-primary-800': mixText(56),
    '--v-color-primary-900': mixText(42),
    '--v-color-primary': mixText(86),
    '--v-color-primary-hover': mixText(72),
    '--v-color-primary-text': mixText(86),
  }
}

const colorVars = computed(() => {
  const p = presets.find((x) => x.value === color.value)
  return p?.base ? scaleFrom(p.base) : {}
})

const radiusVars = computed<Record<string, string>>(() => {
  if (radius.value === 'reto')
    return {
      '--v-radius-sm': 'var(--v-radius-0)',
      '--v-radius-md': 'var(--v-radius-4)',
      '--v-button-radius': 'var(--v-radius-4)',
      '--v-card-radius': 'var(--v-radius-4)',
      '--v-segmented-radius': 'var(--v-radius-4)',
    }
  if (radius.value === 'suave')
    return {
      '--v-radius-sm': 'var(--v-radius-12)',
      '--v-radius-md': 'var(--v-radius-16)',
      '--v-button-radius': 'var(--v-radius-pill)',
      '--v-card-radius': 'var(--v-radius-24)',
      '--v-segmented-radius': 'var(--v-radius-pill)',
    }
  return {}
})

const fontVars = computed<Record<string, string>>(() =>
  font.value === 'mono' ? { '--v-font-family-sans': 'var(--v-font-family-mono)' } : {},
)

const demoStyle = computed(() => ({ ...colorVars.value, ...radiusVars.value, ...fontVars.value }))

const cssOut = computed(() => {
  const entries = Object.entries(demoStyle.value)
  if (!entries.length) return `/* valores padrão — nada a sobrescrever */`
  return `:root {\n${entries.map(([k, v]) => `  ${k}: ${v};`).join('\n')}\n}`
})

function applyGlobally() {
  resetTokens()
  for (const [k, v] of Object.entries(demoStyle.value)) setToken(k, v)
  appliedGlobally.value = Object.keys(demoStyle.value).length > 0
}
function resetGlobal() {
  resetTokens()
  appliedGlobally.value = false
}
onBeforeUnmount(() => {
  if (appliedGlobally.value) resetTokens()
})

const colorsCode = `/* app.css — importe DEPOIS de 'vueui-nova-kit/style.css' */
:root {
  /* escala da primária: 50 (mais clara) → 900 (mais escura) */
  --v-color-primary-500: var(--v-color-purple-base);
  --v-color-primary-600: color-mix(in srgb, var(--v-color-purple-base) 86%, black);
  --v-color-primary-700: var(--v-color-purple-dark);

  /* aliases semânticos usados pelos componentes */
  --v-color-primary: var(--v-color-primary-600);
  --v-color-primary-hover: var(--v-color-primary-700);
  --v-color-primary-text: var(--v-color-primary-600);
}

/* no escuro, ajuste só o que precisa de mais contraste */
[data-theme='dark'] {
  --v-color-primary-text: color-mix(in srgb, var(--v-color-purple-base) 60%, white);
}`

const radiiCode = `:root {
  /* escala: --v-radius-0 | 4 | 8 | 12 | 16 | 24 | pill | full | circle */
  --v-radius-sm: var(--v-radius-4);
  --v-radius-md: var(--v-radius-8);
  --v-radius-lg: var(--v-radius-12);

  /* tokens por componente (resolvidos no :root — sobrescreva também) */
  --v-button-radius: var(--v-radius-pill);
  --v-card-radius: var(--v-radius-24);
}`

const spaceCode = `:root {
  /* escala de espaçamento: 0 | 1 | 2 | 3 | 4 | 6 | 8 | 12 | 16 | 24 (×4px) */
  --v-space-2: 6px;
  --v-space-3: 10px;
  --v-space-4: 14px;
}`

const typeCode = `:root {
  --v-font-family-sans: 'Geist', system-ui, sans-serif;
  --v-font-family-mono: 'JetBrains Mono', ui-monospace, monospace;

  /* tamanhos: caption, text-small | medium | large, h1–h5, display-1 | 2 */
  --v-font-size-text-medium: 15px;
  --v-font-weight-medium: 550;
}`

const motionCode = `:root {
  /* durações */
  --v-motion-fast: 0.1s;      /* hover, foco */
  --v-motion-normal: 0.16s;   /* transições padrão */
  --v-motion-slow: 0.3s;      /* painéis, overlays */
  --v-motion-emphasis: 0.42s; /* entradas destacadas */
  --v-motion-press: 80ms;     /* feedback de clique */

  /* curvas */
  --v-ease-standard: cubic-bezier(0.2, 0, 0, 1);
  --v-ease-out: cubic-bezier(0, 0, 0.2, 1);
  --v-ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
}`

const runtimeCode = `import { setToken, resetTokens, listTokens } from 'vueui-nova-kit'

setToken('--v-color-primary-500', 'var(--v-color-pink-base)') // aplica no <html>
listTokens()   // [{ name: '--v-color-bg', value: '...' }, ...]
resetTokens()  // desfaz tudo que foi alterado via setToken`

const reducedCode = `<script setup lang="ts">
import { useReducedMotion, VButton } from 'vueui-nova-kit'

const reduced = useReducedMotion() // Ref<boolean>, reage à preferência do SO
<\/script>

<template>
  <!-- todo componente animado aceita motion="default" | "expressive" | "none" -->
  <VButton :motion="reduced ? 'none' : 'expressive'">Salvar</VButton>
</template>`
</script>

<template>
  <article class="prose">
    <p class="eyebrow">Guia · Fundamentos</p>
    <h1>Customização de estilo</h1>
    <p class="lead">
      Toda a aparência da lib sai de tokens CSS <code>--v-*</code>. Sobrescreva-os no
      <code>:root</code> (ou em qualquer elemento) para mudar cores, raios, espaçamento, tipografia e motion,
      sem tocar nos componentes.
    </p>

    <h2 id="ao-vivo">Experimente ao vivo</h2>
    <p>
      Os controles abaixo mudam tokens apenas dentro da caixa de exemplo. Os novos valores derivam de outros
      tokens da paleta (<code>--v-color-purple-base</code>, <code>--v-color-pink-base</code>…).
    </p>
    <div class="custom">
      <div class="custom__controls">
        <div class="custom__field">
          <span>Primária</span>
          <VSegmentedControl v-model="color" :options="presets.map(({ value, label }) => ({ value, label }))" size="sm" aria-label="Cor primária" />
        </div>
        <div class="custom__field">
          <span>Raios</span>
          <VSegmentedControl v-model="radius" :options="radii" size="sm" aria-label="Raios" />
        </div>
        <div class="custom__field">
          <span>Fonte</span>
          <VSegmentedControl v-model="font" :options="fonts" size="sm" aria-label="Fonte" />
        </div>
      </div>
      <div class="custom__preview" :style="demoStyle">
        <VCard title="Plano Pro" description="Tudo que seu time precisa para lançar mais rápido." variant="outlined" size="sm">
          <div class="custom__card-body">
            <VBadge variant="primary">Popular</VBadge>
            <VSwitch v-model="demoSwitch" label="Cobrança anual" size="sm" />
            <VSegmentedControl
              v-model="demoSeg"
              :options="[{ value: 'mes', label: 'Mensal' }, { value: 'ano', label: 'Anual' }]"
              size="sm"
              aria-label="Período"
            />
          </div>
        </VCard>
        <div class="custom__btns">
          <VButton variant="primary">Assinar agora</VButton>
          <VButton variant="secondary">Comparar planos</VButton>
          <VButton variant="outline">Falar com vendas</VButton>
        </div>
      </div>
      <div class="custom__foot">
        <ClientOnly>
          <VButton size="sm" variant="secondary" @click="applyGlobally">Aplicar no site todo (setToken)</VButton>
          <VButton v-if="appliedGlobally" size="sm" variant="ghost" @click="resetGlobal">Restaurar (resetTokens)</VButton>
        </ClientOnly>
      </div>
    </div>
    <CodeBlock :code="cssOut" lang="css" title="CSS gerado" />

    <h2 id="cores">Cores</h2>
    <p>
      A primária tem uma escala de <code>--v-color-primary-50</code> a <code>--v-color-primary-900</code> e
      três aliases semânticos: <code>--v-color-primary</code> (fundos de ação),
      <code>--v-color-primary-hover</code> e <code>--v-color-primary-text</code> (texto e links). Superfícies
      e texto usam <code>--v-color-bg</code>, <code>--v-color-surface</code>, <code>--v-color-text</code>,
      <code>--v-color-text-muted</code> e <code>--v-color-border</code>. Estados usam
      <code>--v-color-success-*</code>, <code>--v-color-error-*</code> e <code>--v-color-info-*</code>.
    </p>
    <CodeBlock :code="colorsCode" lang="css" title="app.css" />
    <p class="hint">
      Tokens de componente (como <code>--v-button-radius</code>) são declarados no <code>:root</code> com
      base nos tokens globais. Ao sobrescrever num elemento interno, sobrescreva também o token do
      componente, como faz o exemplo acima.
    </p>

    <h2 id="raios">Raios</h2>
    <CodeBlock :code="radiiCode" lang="css" />

    <h2 id="espacamento">Espaçamento</h2>
    <CodeBlock :code="spaceCode" lang="css" />

    <h2 id="tipografia">Tipografia</h2>
    <CodeBlock :code="typeCode" lang="css" />

    <h2 id="motion">Motion</h2>
    <p>
      Durações e curvas também são tokens. Componentes com animação aceitam a prop
      <code>motion</code> (<code>default</code>, <code>expressive</code> ou <code>none</code>).
    </p>
    <CodeBlock :code="motionCode" lang="css" />

    <h2 id="runtime">Tokens em runtime</h2>
    <p>Para editores de tema ou preferências do usuário, use os helpers exportados pela entrada principal:</p>
    <CodeBlock :code="runtimeCode" lang="ts" />

    <h2 id="reduced-motion">Movimento reduzido</h2>
    <p>
      Quando o sistema operacional pede <code>prefers-reduced-motion: reduce</code>, a lib zera os tokens de
      duração (<code>--v-motion-*</code> passa a <code>0ms</code>) e desliga as animações de entrada. Este
      site faz o mesmo com suas próprias animações.
      <ClientOnly>
        Seu sistema agora: <strong>{{ reduced ? 'movimento reduzido' : 'movimento completo' }}</strong>.
      </ClientOnly>
    </p>
    <CodeBlock :code="reducedCode" lang="vue" />
  </article>
</template>

<style scoped>
.custom {
  margin: 16px 0;
  border: 1px solid var(--site-accent-line);
  border-radius: var(--site-radius);
  overflow: hidden;
  background: var(--site-surface);
}
.custom__controls {
  display: flex;
  flex-wrap: wrap;
  gap: 16px 24px;
  padding: 14px 16px;
  background: var(--site-accent-softer);
  border-bottom: 1px solid var(--site-accent-line);
}
.custom__field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.custom__field > span {
  font-size: 12px;
  font-weight: 600;
  color: var(--site-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}
.custom__preview {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  gap: 24px;
  align-items: center;
  padding: 28px 24px;
  font-family: var(--v-font-family-sans);
  background-image: radial-gradient(circle, color-mix(in srgb, var(--v-color-primary-500) 16%, transparent) 1px, transparent 1px);
  background-size: 16px 16px;
}
.custom__card-body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  margin-top: 12px;
}
.custom__btns {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}
.custom__foot {
  display: flex;
  gap: 8px;
  padding: 10px 16px;
  border-top: 1px solid var(--site-border);
  min-height: 52px;
  align-items: center;
}
.hint {
  font-size: 14px;
  color: var(--site-text-muted);
}
:deep(.code) {
  margin: 16px 0;
}
@media (max-width: 760px) {
  .custom__preview {
    grid-template-columns: 1fr;
  }
}
</style>
