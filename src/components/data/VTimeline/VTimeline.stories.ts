import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { computed, onBeforeUnmount, ref } from 'vue'
import receiptIcon from '@iconify-icons/keyline-icons/receipt'
import VTimeline from './VTimeline.vue'
import VButton from '../../form/VButton/VButton.vue'

const claimSteps = [
  { id: 1, title: 'Compressor replaced', description: 'Job #4821 · 4.5 h labor · R-410A recharged.', time: 'Sep 18' },
  { id: 2, title: 'Claim prepared', description: 'Warranty matched, 9 of 10 evidence items, priced to the Carrier labor guide.', time: 'Sep 21' },
  { id: 3, title: 'Submitted to Carrier', description: 'Confirmation CW-7730418, filed as Copperline Home Services.', time: 'Today, 9:14 AM' },
  { id: 4, title: 'Carrier review', description: 'Clawback checks the Carrier portal every morning.', time: 'By Oct 13', state: 'current' as const },
  { id: 5, title: 'Payment', description: 'Credit memo, usually 6 days after approval.', time: 'About Oct 19', state: 'upcoming' as const, icon: receiptIcon },
]

const activity = [
  { id: 1, group: 'Today', title: 'You completed Launch readiness checklist', time: '4h ago', avatar: { initials: 'AM' } },
  { id: 2, group: 'Today', title: 'Lena Fischer commented on Launch readiness checklist', time: '7h ago', avatar: { initials: 'LF' } },
  { id: 3, group: 'Earlier', title: 'You created project Product Launch', time: 'Sep 2', avatar: { initials: 'AM' } },
]

const meta = {
  title: 'data/VTimeline',
  component: VTimeline,
  tags: ['autodocs'],
  args: { items: claimSteps, variant: 'steps', size: 'md', ariaLabel: 'Claim timeline' },
  argTypes: {
    items: { description: 'Itens `{ id, title, description?, time?, state?, icon?, avatar?, group? }`.', control: 'object' },
    variant: { description: '`steps` (marcadores + conector) ou `feed` (avatar, agrupado por `group`).', control: 'inline-radio', options: ['steps', 'feed'] },
    size: { description: 'Densidade.', control: 'inline-radio', options: ['sm', 'md'] },
  },
  parameters: {
    docs: {
      description: {
        component: [
          'Linha do tempo vertical. `steps` mostra o andamento de um processo (concluído, atual, próximo, erro); `feed` é um log de atividade agrupado por período. Slots: `marker`, `title`, `description`, `extra` (recebem `item`). Em `steps`, `running` troca o marcador do passo atual por um indicador girando e `progress` (0 a 1) enche a linha até o próximo passo; `mono` põe descrição e tempo em fonte mono.',
          '',
          '```vue',
          '<VTimeline :items="steps" />',
          '<VTimeline variant="feed" :items="activity" />',
          '```',
        ].join('\n'),
      },
    },
  },
  decorators: [() => ({ template: '<div style="max-width:520px;"><story /></div>' })],
} satisfies Meta<typeof VTimeline>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: { docs: { description: { story: 'Variação **Etapas** (Claim timeline).' } } },
}

export const ActivityFeed: Story = {
  parameters: { docs: { description: { story: 'Variação **Feed** agrupado (Today / Earlier).' } } },
  args: { variant: 'feed', items: activity, ariaLabel: 'Activity' },
}

export const WithError: Story = {
  parameters: { docs: { description: { story: 'Variação **Com erro** em uma etapa.' } } },
  args: {
    items: [
      { id: 1, title: 'Claim prepared', time: 'Sep 21' },
      { id: 2, title: 'Submitted to Carrier', time: 'Sep 22' },
      { id: 3, title: 'Denied — missing failure photo', description: 'Add the photo and resubmit within 7 days.', time: 'Sep 30', state: 'error' as const },
    ],
  },
}

export const WithExtraSlot: Story = {
  parameters: { docs: { description: { story: 'Variação **Slot extra**: ação inline na etapa atual.' } } },
  render: (args) => ({
    components: { VTimeline, VButton },
    setup: () => ({ args }),
    template: `<VTimeline v-bind="args">
      <template #extra="{ item }">
        <div v-if="item.state === 'current'" style="margin-top:8px"><VButton size="sm" variant="secondary">View in Carrier portal</VButton></div>
      </template>
    </VTimeline>`,
  }),
}

export const Small: Story = {
  parameters: { docs: { description: { story: 'Variação **Compacta**. Props: `size="sm"`.' } } },
  args: { size: 'sm' },
}

const DEPLOY = [
  { id: 'build', title: 'Build', log: 'compilando 214 módulos', seconds: 2.4 },
  { id: 'test', title: 'Testes', log: '1151 testes passando', seconds: 1.8 },
  { id: 'upload', title: 'Upload', log: 'copiando para a borda', seconds: 1.1 },
  { id: 'live', title: 'Publicar', log: 'trocando o tráfego', seconds: 0.9 },
]

export const Deploy: Story = {
  name: 'Deploy em andamento',
  parameters: {
    docs: {
      description: {
        story:
          'Processo em execução: indicador girando no passo atual, linha que enche até o próximo passo e registro em mono. Props: `running`, `progress`, `mono`.',
      },
    },
  },
  render: () => ({
    components: { VTimeline, VButton },
    setup() {
      // `elapsed` conta em passos: a parte inteira é o passo atual, a fração é o avanço dele.
      const elapsed = ref(0)
      const active = ref(false)
      let timer: ReturnType<typeof setInterval> | undefined
      const stop = () => {
        if (timer) clearInterval(timer)
        timer = undefined
        active.value = false
      }
      const start = () => {
        stop()
        elapsed.value = 0
        active.value = true
        timer = setInterval(() => {
          elapsed.value = Math.min(DEPLOY.length, elapsed.value + 0.125)
          if (elapsed.value >= DEPLOY.length) stop()
        }, 300)
      }
      onBeforeUnmount(stop)
      const done = computed(() => elapsed.value >= DEPLOY.length)
      const index = computed(() => Math.min(DEPLOY.length - 1, Math.floor(elapsed.value)))
      const items = computed(() =>
        DEPLOY.map((step, i) => {
          const finished = done.value || i < index.value
          const current = !finished && i === index.value && (active.value || elapsed.value > 0)
          return {
            id: step.id,
            title: step.title,
            description: finished || current ? step.log : undefined,
            time: finished ? `${step.seconds.toFixed(1)}s` : undefined,
            state: finished ? ('complete' as const) : current ? ('current' as const) : ('upcoming' as const),
          }
        }),
      )
      const status = computed(() => (done.value ? 'No ar' : active.value ? 'Publicando' : elapsed.value > 0 ? 'Cancelado' : 'Pronto para publicar'))
      return { items, active, done, start, stop, status, progress: computed(() => elapsed.value - index.value) }
    },
    template: `<div style="display:grid;gap:var(--v-space-4);padding:var(--v-space-4);border:1px solid var(--v-color-border);border-radius:var(--v-radius-lg);background:var(--v-color-surface);">
      <VTimeline :items="items" :running="active" :progress="active ? progress : undefined" mono aria-label="Etapas do deploy" />
      <div style="display:flex;align-items:center;justify-content:space-between;gap:var(--v-space-3);">
        <p style="margin:0;font:var(--v-font-size-text-small)/1.4 var(--v-font-family-sans);color:var(--v-color-text-muted);" role="status">{{ status }}</p>
        <VButton v-if="active" variant="outline" size="sm" @click="stop">Cancelar</VButton>
        <VButton v-else size="sm" @click="start">{{ done ? 'Publicar de novo' : 'Publicar' }}</VButton>
      </div>
    </div>`,
  }),
}
