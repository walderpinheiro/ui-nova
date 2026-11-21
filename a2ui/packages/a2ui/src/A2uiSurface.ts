import { computed, defineComponent, h, onBeforeUpdate, onUpdated, ref, watch, type PropType } from 'vue'
import type { A2uiRuntime } from './runtime'
import { renderSurface } from './render'

/**
 * Renderiza as surfaces de um runtime A2UI com os componentes da ui-nova.
 * Sem `surfaceId`, mostra todas as surfaces ativas, na ordem em que foram criadas.
 *
 * Acessibilidade (plano, seção 9): `announce` liga uma região `aria-live="polite"` que avisa quando o agente
 * atualiza a surface. O foco nunca é roubado por `updateComponents`; se o elemento focado some, o foco volta
 * para o container da surface.
 */
export const A2uiSurface = defineComponent({
  name: 'A2uiSurface',
  props: {
    runtime: { type: Object as PropType<A2uiRuntime>, required: true },
    surfaceId: { type: String, default: undefined },
    emptyText: { type: String, default: 'Nenhuma surface ativa. Aplique a mensagem createSurface.' },
    announce: { type: Boolean, default: false },
    announceText: { type: String, default: 'Conteúdo atualizado' },
  },
  setup(props) {
    const root = ref<HTMLElement | null>(null)
    const list = computed(() => {
      const all = props.runtime.surfaces
      if (props.surfaceId) return all[props.surfaceId] ? [all[props.surfaceId]!] : []
      return Object.values(all)
    })
    const message = ref('')
    watch(
      () => list.value.map((s) => s.components),
      () => {
        if (!props.announce) return
        message.value = ''
        queueMicrotask(() => (message.value = props.announceText))
      },
    )
    let hadFocus = false
    onBeforeUpdate(() => {
      hadFocus = typeof document !== 'undefined' && !!root.value?.contains(document.activeElement)
    })
    onUpdated(() => {
      if (!hadFocus || typeof document === 'undefined') return
      const active = document.activeElement
      if (!active || active === document.body || !root.value?.contains(active)) root.value?.focus({ preventScroll: true })
    })
    return () => {
      const body = !list.value.length
        ? [h('p', { class: 'a2-empty' }, props.emptyText)]
        : list.value.length === 1
          ? [renderSurface(props.runtime, list.value[0]!)]
          : [h('div', { class: 'a2-surfaces' }, list.value.map((s) => h('div', { key: s.id, class: 'a2-surfaces__item', 'data-surface': s.id }, [renderSurface(props.runtime, s)])))]
      if (props.announce) body.push(h('div', { class: 'a2-sr-only', role: 'status', 'aria-live': 'polite' }, message.value))
      return h('div', { ref: root, class: 'a2-host', tabindex: -1 }, body)
    }
  },
})

/** Todas as surfaces ativas do runtime (mesmo que `<A2uiSurface>` sem `surfaceId`). */
export const A2uiSurfaces = defineComponent({
  name: 'A2uiSurfaces',
  props: {
    runtime: { type: Object as PropType<A2uiRuntime>, required: true },
    announce: { type: Boolean, default: false },
  },
  setup(props) {
    return () => h(A2uiSurface, { runtime: props.runtime, announce: props.announce })
  },
})
