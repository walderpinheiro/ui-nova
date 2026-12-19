import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { computed, onBeforeUnmount, ref } from 'vue'
import VStepper from './VStepper.vue'
import VButton from '../../form/VButton/VButton.vue'
import VBadge from '../../feedback/VBadge/VBadge.vue'
import { DEFAULT_STEPPER_STEPS } from './mountVStepper'

const meta = {
  title: 'navigation/VStepper',
  component: VStepper,
  args: {
    modelValue: 'profile',
    steps: DEFAULT_STEPPER_STEPS,
    size: 'md',
    variant: 'default',
  },
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    variant: { control: 'select', options: ['default', 'primary', 'subtle'] },
  },
} satisfies Meta<typeof VStepper>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Padrão**. Estado padrão do componente; use a aba **Controls** para experimentar as props ao vivo.' } },
  },
}

export const FirstStep: Story = {
  parameters: {
    docs: { description: { story: 'Variação **First Step**. Props: `modelValue="account"`.' } },
  },
  args: { modelValue: 'account' },
}

export const LastStep: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Last Step**. Props: `modelValue="confirm"`.' } },
  },
  args: { modelValue: 'confirm' },
}

export const WithDescriptions: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Com Descriptions**. Props: `modelValue="profile"`.' } },
  },
  args: {
    modelValue: 'profile',
    steps: [
      { value: 'account', label: 'Account', description: 'Sign in details' },
      { value: 'profile', label: 'Profile', description: 'Personal info' },
      { value: 'review', label: 'Review', description: 'Verify data' },
      { value: 'confirm', label: 'Confirm', description: 'Finish setup' },
    ],
  },
}

export const Interactive: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Interativo**. Interativo: o estado é mantido na própria story (`v-model`).' } },
  },
  render: (args) => ({
    components: { VStepper },
    setup() {
      const current = ref(args.modelValue ?? 'account')
      return { args, current }
    },
    template: `
      <div>
        <VStepper v-bind="args" v-model="current" />
        <p style="margin-top:12px;color:var(--v-color-text-muted);font-size:14px;">Current step: {{ current }}</p>
      </div>
    `,
  }),
}

export const Pipeline: Story = {
  name: 'Pipeline em execução',
  parameters: {
    docs: {
      description: {
        story:
          'Etapas com estado: concluída (verde com check), em execução (`running`, indicador girando e conector que enche com `progress`) e pendente. `meta` mostra a duração em fonte mono.',
      },
    },
  },
  render: () => ({
    components: { VStepper, VButton, VBadge },
    setup() {
      const names = ['Build', 'Testes', 'Análise', 'Deploy', 'Verificação']
      const total = [38, 72, 21, 54, 12]
      const index = ref(0)
      const elapsed = ref(0)
      const running = ref(false)
      const done = ref(false)
      let timer: ReturnType<typeof setInterval> | null = null
      const fmt = (s: number) => (s >= 60 ? `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, '0')}s` : `${s}s`)
      const steps = computed(() =>
        names.map((label, i) => ({
          value: i,
          label,
          meta:
            done.value || i < index.value
              ? fmt(total[i])
              : i === index.value && running.value
                ? fmt(Math.round(elapsed.value * total[i]))
                : '–',
        })),
      )
      const stop = () => {
        if (timer) clearInterval(timer)
        timer = null
        running.value = false
      }
      const start = () => {
        stop()
        index.value = 0
        elapsed.value = 0
        done.value = false
        running.value = true
        timer = setInterval(() => {
          elapsed.value = Math.min(1, elapsed.value + 0.125)
          if (elapsed.value < 1) return
          if (index.value === names.length - 1) {
            done.value = true
            stop()
            return
          }
          index.value += 1
          elapsed.value = 0
        }, 300)
      }
      onBeforeUnmount(stop)
      const status = computed(() => (done.value ? 'Concluído' : running.value ? `Etapa ${index.value + 1}/${names.length}` : 'Pronto'))
      return { steps, index, elapsed, running, done, start, stop, status }
    },
    template: `
      <div style="display:flex;flex-direction:column;gap:20px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
          <strong style="font-size:14px;">Release 2.4.0</strong>
          <VBadge :variant="done ? 'success' : 'neutral'" size="sm">{{ status }}</VBadge>
        </div>
        <VStepper
          :steps="steps"
          :model-value="done ? 4 : index"
          :running="running"
          :progress="running ? elapsed : undefined"
          aria-label="Etapas do release"
        />
        <div>
          <VButton v-if="!running" variant="primary" size="sm" @click="start">{{ done ? 'Rodar de novo' : 'Rodar pipeline' }}</VButton>
          <VButton v-else variant="outline" size="sm" @click="stop">Cancelar</VButton>
        </div>
      </div>
    `,
  }),
}

export const Disabled: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Desabilitado**. Props: `disabled=true`.' } },
  },
  args: { disabled: true },
}

export const Loading: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Carregando**. Props: `loading=true`.' } },
  },
  args: { loading: true },
}

export const Sizes: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Tamanhos**.' } },
  },
  render: () => ({
    components: { VStepper },
    template: `
      <div style="display:flex;flex-direction:column;gap:24px;">
        <VStepper size="sm" model-value="profile" />
        <VStepper size="md" model-value="profile" />
        <VStepper size="lg" model-value="profile" />
      </div>
    `,
  }),
}

export const Variants: Story = {
  parameters: {
    docs: { description: { story: 'Variação **Variantes**.' } },
  },
  render: () => ({
    components: { VStepper },
    template: `
      <div style="display:flex;flex-direction:column;gap:24px;">
        <VStepper variant="default" model-value="review" />
        <VStepper variant="primary" model-value="review" />
        <VStepper variant="subtle" model-value="review" />
      </div>
    `,
  }),
}
