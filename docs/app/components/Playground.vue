<script setup lang="ts">
import { h, resolveComponent } from 'vue'
import { hasStructuredPlaygroundSlots, playgroundSlots, wrapPlaygroundPreview } from '~/utils/playgroundSlots'
import { isDocOverlay } from '~/utils/overlayStory'

interface PropMeta {
  name: string
  type: string
  expandedType: string
  description: string
  control: { kind: string; options?: string[]; suggestions?: string[] }
  defaultValue?: unknown
  default?: string | null
}

const props = defineProps<{
  name: string
  propsMeta: PropMeta[]
  defaults: Record<string, unknown>
  initial: Record<string, unknown>
  hasModel: boolean
  hasDefaultSlot: boolean
  defaultSlotText?: string
}>()

const ADVANCED = /^(id|name|autocomplete|dataTestId|.*TestId|ariaLabel.*|.*Label|ariaValuetext|spellcheck|autocapitalize|inputmode)$/

const controls = computed(() => props.propsMeta.filter((p) => p.control.kind !== 'none'))
const primary = computed(() => controls.value.filter((p) => !ADVANCED.test(p.name)))
const advanced = computed(() => controls.value.filter((p) => ADVANCED.test(p.name)))

const clone = <T,>(v: T): T => cloneData(v)
const toJson = (v: unknown) => JSON.stringify(tagDates(v), null, 2)
function initialValues() {
  const v: Record<string, unknown> = {}
  for (const p of controls.value) {
    if (p.name in props.initial) v[p.name] = clone(props.initial[p.name])
    else if (p.name in props.defaults) v[p.name] = clone(props.defaults[p.name])
    else if (p.control.kind === 'boolean') v[p.name] = false
    else v[p.name] = undefined
  }
  // Paleta, diálogo e drawer abertos cobrem a página inteira do docs.
  if (isDocOverlay(props.name)) {
    if ('modelValue' in v) v.modelValue = false
    if ('open' in v) v.open = false
  }
  return v
}
const values = reactive<Record<string, unknown>>(initialValues())
const slotText = ref(props.defaultSlotText ?? '')
const jsonDrafts = reactive<Record<string, string>>({})
const jsonErrors = reactive<Record<string, boolean>>({})
for (const p of controls.value) if (p.control.kind === 'json') jsonDrafts[p.name] = values[p.name] === undefined ? '' : toJson(values[p.name])

function commitJson(name: string) {
  const raw = jsonDrafts[name]?.trim()
  if (!raw) {
    values[name] = undefined
    jsonErrors[name] = false
    return
  }
  try {
    values[name] = cloneData(JSON.parse(raw))
    jsonErrors[name] = false
  } catch {
    jsonErrors[name] = true
  }
}

const renderKey = ref(0)
function reset() {
  Object.assign(values, initialValues())
  for (const p of controls.value) if (p.control.kind === 'json') jsonDrafts[p.name] = values[p.name] === undefined ? '' : toJson(values[p.name])
  slotText.value = props.defaultSlotText ?? ''
  renderKey.value++
}

const cleanProps = computed(() => {
  const o: Record<string, unknown> = {}
  for (const [k, v] of Object.entries(values)) if (v !== undefined && !(v === '' && k !== 'modelValue')) o[k] = v
  return o
})

const Preview = defineComponent({
  setup() {
    return () => {
      const C = resolveComponent(props.name)
      const p: Record<string, unknown> = { ...cleanProps.value }
      if (props.hasModel) p['onUpdate:modelValue'] = (v: unknown) => (values.modelValue = v)
      // v-models nomeados (v-model:objects, v-model:selected...): o controle acompanha o componente
      for (const k of Object.keys(values)) {
        if (k !== 'modelValue' && !(`onUpdate:${k}` in p)) p[`onUpdate:${k}`] = (v: unknown) => (values[k] = v)
      }
      const structured = playgroundSlots(props.name)
      const children = structured
        ? structured
        : props.hasDefaultSlot && slotText.value
          ? { default: () => slotText.value }
          : undefined
      return wrapPlaygroundPreview(props.name, h(C as never, p, children))
    }
  },
})

const failed = ref('')
onErrorCaptured((e) => {
  failed.value = String((e as Error)?.message || e)
  return false
})
watch(values, () => (failed.value = ''), { deep: true })

const code = computed(() =>
  buildSnippet({
    name: props.name,
    values: cleanProps.value,
    defaults: props.defaults,
    hasModel: props.hasModel,
    slotText: props.hasDefaultSlot ? slotText.value : undefined,
  }),
)

const selectOptions = (p: PropMeta) => [
  ...(p.name in props.defaults ? [] : [{ value: '', label: '— (sem valor)' }]),
  ...(p.control.options || []).map((o) => ({ value: o, label: o })),
]
const setText = (n: string, v: string) => (values[n] = v === '' ? undefined : v)
const setSelect = (n: string, v: string) => (values[n] = v === '' ? undefined : v)
const setNumber = (n: string, v: number | null) => (values[n] = v == null || Number.isNaN(v) ? undefined : v)
const canvas = ref<'auto' | 'light' | 'dark'>('auto')
</script>

<template>
  <section class="pg" aria-label="Playground interativo">
    <div class="pg__stage" :data-theme="canvas === 'auto' ? undefined : canvas">
      <div class="pg__stage-bar">
        <span class="pg__badge">Playground</span>
        <div class="pg__stage-actions">
          <VSegmentedControl
            v-model="canvas"
            size="sm"
            aria-label="Tema do canvas"
            :options="[
              { value: 'auto', label: 'Site' },
              { value: 'light', label: 'Light' },
              { value: 'dark', label: 'Dark' },
            ]"
          />
          <VButton size="sm" variant="ghost" @click="reset">Resetar</VButton>
        </div>
      </div>
      <div class="pg__canvas">
        <p v-if="failed" class="pg__error">Combinação de props inválida para o preview: {{ failed }}</p>
        <Preview v-else :key="renderKey" />
      </div>
    </div>

    <div class="pg__controls">
      <div v-if="hasDefaultSlot && !hasStructuredPlaygroundSlots(name)" class="pg__row pg__row--wide">
        <label class="pg__label" for="pg-slot">default <span>slot</span></label>
        <VTextInput id="pg-slot" v-model="slotText" size="sm" placeholder="Conteúdo do slot" aria-label="Conteúdo do slot default" />
      </div>
      <template v-for="group in [primary, advanced]" :key="group === primary ? 'p' : 'a'">
        <details v-if="group === advanced && group.length" class="pg__adv">
          <summary>Props avançadas ({{ group.length }})</summary>
          <div class="pg__grid">
            <PlaygroundControl
              v-for="p in group"
              :key="p.name"
              :p="p"
              :values="values"
              :json-drafts="jsonDrafts"
              :json-errors="jsonErrors"
              :select-options="selectOptions(p)"
              @text="setText" @select="setSelect" @number="setNumber" @json="commitJson"
            />
          </div>
        </details>
        <div v-else-if="group === primary" class="pg__grid">
          <PlaygroundControl
            v-for="p in group"
            :key="p.name"
            :p="p"
            :values="values"
            :json-drafts="jsonDrafts"
            :json-errors="jsonErrors"
            :select-options="selectOptions(p)"
            @text="setText" @select="setSelect" @number="setNumber" @json="commitJson"
          />
        </div>
      </template>
      <p v-if="!controls.length" class="pg__empty">Este componente não tem props configuráveis.</p>
    </div>

    <CodeBlock :code="code" lang="vue" :title="`${name}.vue — reflete os controles`" class="pg__code" />
  </section>
</template>

<style scoped>
.pg {
  border: 1px solid var(--site-border);
  border-radius: calc(var(--site-radius) + 6px);
  background: var(--site-surface);
  overflow: hidden;
}
.pg__stage {
  background-color: var(--v-color-bg);
  background-image: radial-gradient(color-mix(in srgb, var(--v-color-primary-500) 22%, transparent) 1px, transparent 1px);
  background-size: 18px 18px;
  color: var(--v-color-text);
  border-bottom: 1px solid var(--site-border);
}
.pg__stage-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px 0 14px;
}
.pg__stage-actions {
  display: flex;
  gap: 8px;
  align-items: center;
}
.pg__badge {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--v-color-primary-text);
}
.pg__canvas {
  min-height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 28px 48px;
}
.pg__canvas > :deep(*) {
  max-width: 100%;
}
.pg__error {
  color: var(--v-color-text-muted);
  font-size: 13px;
}
.pg__controls {
  padding: 18px;
  display: grid;
  gap: 14px;
}
.pg__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(220px, 100%), 1fr));
  gap: 14px 18px;
}
.pg__row--wide {
  display: grid;
  gap: 6px;
  max-width: 460px;
}
.pg__label {
  font: 500 12px/1.2 var(--site-mono);
  color: var(--site-text);
}
.pg__label span {
  color: var(--site-text-muted);
  font-weight: 400;
}
.pg__adv summary {
  cursor: pointer;
  font-size: 13px;
  font-weight: 500;
  color: var(--site-accent-text);
  margin-bottom: 12px;
}
.pg__empty {
  color: var(--site-text-muted);
  font-size: 14px;
  margin: 0;
}
.pg__code {
  margin: 0 18px 18px;
}
/* Celular: menos respiro em volta, mais largura para o componente e os controles. */
@media (max-width: 640px) {
  .pg__canvas {
    min-height: 200px;
    padding: 28px 12px 32px;
  }
  .pg__controls {
    padding: 14px;
  }
  .pg__code {
    margin: 0 14px 14px;
  }
}
</style>
