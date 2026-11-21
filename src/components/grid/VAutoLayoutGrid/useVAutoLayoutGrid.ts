import { computed, provide, type InjectionKey, type Ref } from 'vue'
import type { VAutoLayoutGridProps } from './VAutoLayoutGrid.types'
import { mountVAutoLayoutGrid } from './mountVAutoLayoutGrid'

/** Diz aos itens se a grade é selecionável (listbox/option) ou só uma lista (list/listitem). */
export const V_AUTO_LAYOUT_GRID_SELECTABLE: InjectionKey<Ref<boolean>> = Symbol('VAutoLayoutGridSelectable')

export function useVAutoLayoutGrid(props: VAutoLayoutGridProps) {
  const config = computed(() => mountVAutoLayoutGrid(props))

  const rootStyle = computed(() => ({
    '--v-grid-min-item-width': `${config.value.minItemWidth}px`,
    '--v-auto-layout-gap': config.value.gapCss,
    '--v-auto-layout-row-gap': config.value.rowGapCss,
    '--v-auto-layout-column-gap': config.value.columnGapCss,
    gap: config.value.gapCss,
    rowGap: config.value.rowGapCss,
    columnGap: config.value.columnGapCss,
  }))

  const rootAttrs = computed(() => ({
    class: ['v-auto-layout-grid', `v-auto-layout-grid--${config.value.size}`],
    // selecionável = listbox de opções (aria-selected é válido em option); senão, lista simples
    role: config.value.selectable ? 'listbox' : 'list',
    'aria-multiselectable': config.value.selectable ? true : undefined,
    'aria-label': props.ariaLabel ?? 'Auto layout grid',
    'data-test-id': 'v-auto-layout-grid',
    'data-behavior': config.value.behavior,
    'data-size': config.value.size,
    'data-equal-height': config.value.behavior === 'equal-height' ? 'true' : undefined,
    style: rootStyle.value,
  }))

  provide(V_AUTO_LAYOUT_GRID_SELECTABLE, computed(() => !!config.value.selectable))

  return { config, rootAttrs }
}
