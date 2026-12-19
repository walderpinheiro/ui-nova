<script setup lang="ts">
import {
  useTheme,
  useReducedMotion,
  useSpringValue,
  usePointerDrag,
  useAudioRecorder,
  isAudioRecordingSupported,
  rubberBand,
  springStep,
  V_MOTION_DURATION,
  V_MOTION_EASING,
  vMotionDuration,
} from 'vueui-nova-kit'
import type { VMotionDurationName } from 'vueui-nova-kit'

const props = defineProps<{ name: string }>()

const themeTarget = ref<HTMLElement | null>(null)
const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme({
  target: () => themeTarget.value,
  storageKey: false,
  default: 'dark',
})
onMounted(() => setTheme(theme.value))

const reduced = useReducedMotion()

const springTarget = ref(28)
const { value: springValue, jump } = useSpringValue(springTarget)
function toggleSpring() {
  springTarget.value = springTarget.value < 50 ? 88 : 28
}
function stepOnce() {
  const r = springStep(springValue.value, springTarget.value, 0, 180, 18)
  jump(r.value)
}

const dragEl = ref<HTMLElement | null>(null)
const { offset, dragging, onPointerDown, onPointerMove, onPointerUp } = usePointerDrag(dragEl, {
  axis: 'x',
  min: -72,
  max: 72,
  rubberBand: true,
})
const rubberPreview = computed(() => rubberBand(offset.value, -72, 72))

const actions = ['Cortar', 'Copiar', 'Colar']

// motionTokens: as três curvas lado a lado, com a duração escolhida
const motionOptions = (Object.keys(V_MOTION_DURATION) as VMotionDurationName[]).map((k) => ({
  value: k,
  label: `${k} · ${V_MOTION_DURATION[k]}ms`,
}))
const motionName = ref<VMotionDurationName>('layout')
const motionSlow = ref(false)
const motionOn = ref(false)
const motionCurves = [
  { key: 'out', hint: 'entrar' },
  { key: 'inOut', hint: 'mover' },
  { key: 'in', hint: 'sair' },
] as const
const motionMs = computed(() => vMotionDuration(motionName.value) * (motionSlow.value ? 4 : 1))

const rec = useAudioRecorder()
const recSupported = isAudioRecordingSupported()
const recStatus = computed(() => rec.status.value)
const recError = computed(() => rec.error.value)
</script>

<template>
  <div class="mdemo">
    <div v-if="name === 'useTheme'" ref="themeTarget" class="mdemo__card">
      <p class="mdemo__kicker">Preferência: <strong>{{ theme }}</strong> · resolvido: <strong>{{ resolvedTheme }}</strong></p>
      <p class="mdemo__hint">O tema vale só neste cartão (`storageKey: false`), não no restante da documentação.</p>
      <div class="mdemo__row">
        <VButton size="sm" variant="primary" @click="toggleTheme">Alternar claro/escuro</VButton>
        <VButton size="sm" variant="ghost" @click="setTheme('light')">Claro</VButton>
        <VButton size="sm" variant="ghost" @click="setTheme('dark')">Escuro</VButton>
      </div>
    </div>

    <div v-else-if="name === 'useReducedMotion'" class="mdemo__card">
      <p class="mdemo__kicker">
        prefers-reduced-motion:
        <VBadge :variant="reduced ? 'warning' : 'subtle'">{{ reduced ? 'reduce' : 'sem restrição' }}</VBadge>
      </p>
      <p class="mdemo__hint">Altere a preferência de movimento do sistema operacional para ver o valor mudar.</p>
    </div>

    <div v-else-if="name === 'useSpringValue' || name === 'springs'" class="mdemo__card">
      <p class="mdemo__kicker">Alvo {{ Math.round(springTarget) }}% · valor da mola {{ springValue.toFixed(1) }}%</p>
      <div class="mdemo__track" aria-hidden="true">
        <div class="mdemo__fill" :style="{ width: Math.max(0, Math.min(100, springValue)) + '%' }" />
      </div>
      <div class="mdemo__row">
        <VButton size="sm" variant="primary" @click="toggleSpring">Alternar alvo</VButton>
        <VButton v-if="name === 'springs'" size="sm" variant="ghost" @click="stepOnce">Um passo de springStep</VButton>
      </div>
    </div>

    <div v-else-if="name === 'usePointerDrag' || name === 'gestures'" class="mdemo__card">
      <p class="mdemo__kicker">
        Arraste o cartão · offset {{ Math.round(offset) }} px
        <template v-if="name === 'gestures'"> · rubberBand {{ Math.round(rubberPreview) }}</template>
      </p>
      <div class="mdemo__stage">
        <div
          ref="dragEl"
          class="mdemo__knob"
          :data-dragging="dragging"
          :style="{ transform: `translateX(${offset}px)` }"
          @pointerdown="onPointerDown"
          @pointermove="onPointerMove"
          @pointerup="onPointerUp"
        >
          Arraste
        </div>
      </div>
    </div>

    <div v-else-if="name === 'useWarmTooltipGroup'" class="mdemo__card">
      <p class="mdemo__hint">Passe o ponteiro no primeiro botão e depois no seguinte: com `warm-group` o atraso some ao trocar de item.</p>
      <div class="mdemo__row">
        <VTooltip v-for="label in actions" :key="label" :content="label" warm-group="docs-demo">
          <VButton size="sm" variant="ghost">{{ label }}</VButton>
        </VTooltip>
      </div>
    </div>

    <div v-else-if="name === 'motionTokens'" class="mdemo__card">
      <p class="mdemo__kicker">
        <code>vMotionDuration('{{ motionName }}')</code> agora: <strong>{{ motionMs }}ms</strong>
      </p>
      <p class="mdemo__hint">As três curvas de `V_MOTION_EASING` com a mesma duração. Com movimento reduzido no sistema, a duração é 0 e as bolinhas pulam direto.</p>
      <div class="mdemo__row mdemo__row--controls">
        <VSelect v-model="motionName" :options="motionOptions" size="sm" aria-label="Duração" class="mdemo__select" />
        <VSwitch v-model="motionSlow" size="sm" label="4× mais lento" />
      </div>
      <div class="mdemo__curves" aria-hidden="true">
        <div v-for="c in motionCurves" :key="c.key" class="mdemo__curve">
          <span class="mdemo__curve-name"><code>{{ c.key }}</code> {{ c.hint }}</span>
          <span class="mdemo__rail">
            <span
              class="mdemo__dot"
              :data-on="motionOn"
              :style="{ transitionDuration: motionMs + 'ms', transitionTimingFunction: V_MOTION_EASING[c.key] }"
            />
          </span>
        </div>
      </div>
      <div class="mdemo__row">
        <VButton size="sm" variant="primary" @click="motionOn = !motionOn">Mover</VButton>
      </div>
    </div>

    <div v-else-if="name === 'useAudioRecorder'" class="mdemo__card">
      <p v-if="!recSupported" class="mdemo__hint">Este navegador não expõe MediaRecorder / getUserMedia.</p>
      <p v-else-if="recError" class="mdemo__hint">{{ recError }}</p>
      <div class="mdemo__row">
        <VButton v-if="recStatus === 'idle' || recStatus === 'ready'" size="sm" variant="primary" :disabled="!recSupported" @click="rec.start">
          Gravar
        </VButton>
        <VAudioRecorder
          v-if="recStatus !== 'idle'"
          :state="recStatus"
          :elapsed="rec.elapsed.value"
          :duration="rec.duration.value"
          :levels="rec.levels.value"
          @pause="rec.pause"
          @resume="rec.resume"
          @save="rec.save"
          @stop="rec.stop"
          @play="rec.play"
          @discard="rec.discard"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.mdemo__card {
  border: 1px solid var(--site-border);
  border-radius: var(--site-radius);
  background: var(--site-surface);
  padding: 20px;
  color: var(--v-color-text, var(--site-text));
}
.mdemo__kicker {
  margin: 0 0 10px;
  font-size: 14px;
}
.mdemo__hint {
  margin: 0 0 12px;
  color: var(--site-text-muted);
  font-size: 13.5px;
}
.mdemo__row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}
.mdemo__track {
  height: 10px;
  border-radius: 999px;
  background: var(--site-accent-softer);
  margin: 8px 0 14px;
  overflow: hidden;
}
.mdemo__fill {
  height: 100%;
  border-radius: inherit;
  background: var(--v-color-primary);
}
.mdemo__row--controls {
  gap: 12px 20px;
}
.mdemo__select {
  flex: 1 1 180px;
  max-width: 240px;
  min-width: 0;
}
.mdemo__curves {
  display: grid;
  gap: 10px;
  margin: 16px 0;
}
.mdemo__curve {
  display: grid;
  grid-template-columns: minmax(0, 104px) minmax(0, 1fr);
  align-items: center;
  gap: 12px;
  font-size: 13px;
  color: var(--site-text-muted);
}
.mdemo__rail {
  position: relative;
  height: 16px;
  border-radius: 999px;
  background: var(--site-accent-softer);
}
.mdemo__dot {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--v-color-primary);
  transition-property: left;
}
.mdemo__dot[data-on='true'] {
  left: calc(100% - 14px);
}
.mdemo__stage {
  height: 88px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 12px;
  background: var(--site-accent-softer);
}
.mdemo__knob {
  touch-action: none;
  cursor: grab;
  user-select: none;
  padding: 10px 18px;
  border-radius: 12px;
  background: var(--site-surface);
  border: 1px solid var(--site-border);
  font-weight: 600;
  font-size: 13px;
}
.mdemo__knob[data-dragging='true'] {
  cursor: grabbing;
}
</style>
