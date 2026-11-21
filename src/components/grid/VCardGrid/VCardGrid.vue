<script setup lang="ts">
import './VCardGrid.scss'
import { Comment, Fragment, h, Text, useSlots, type VNode } from 'vue'
import { useVCardGrid } from './useVCardGrid'
import type { VCardGridProps } from './VCardGrid.types'

const props = withDefaults(defineProps<VCardGridProps>(), {
  cols: 3,
  gap: 6,
})

const vm = useVCardGrid(props)
const slots = useSlots()

/** Achata fragments (v-for, templates) e ignora comentários e texto vazio. */
function flatten(nodes: VNode[] | undefined, out: VNode[] = []): VNode[] {
  for (const n of nodes ?? []) {
    if (n.type === Comment) continue
    if (n.type === Text && !String(n.children ?? '').trim()) continue
    if (n.type === Fragment && Array.isArray(n.children)) flatten(n.children as VNode[], out)
    else out.push(n)
  }
  return out
}

// role=list exige filhos role=listitem: cada card ganha um item próprio, que é a célula do grid
const Items = () =>
  flatten(slots.default?.()).map((n, i) => h('div', { key: n.key ?? i, class: 'v-cardgrid__item', role: 'listitem' }, [n]))
</script>

<template>
  <div v-bind="vm.rootAttrs.value">
    <Items />
  </div>
</template>
