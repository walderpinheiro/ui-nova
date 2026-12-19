<script setup lang="ts">
import { VIcon } from '../../primitives/VIcon'
import VSpinner from '../../feedback/VSpinner/VSpinner.vue'
import VButton from '../../form/VButton/VButton.vue'
import { TREE_NAVIGATION_UI_ICONS } from './mountVTreeNavigation'
import { useVTreeNavigation } from './useVTreeNavigation'
import type { VTreeNavigationProps } from './VTreeNavigation.types'
import './VTreeNavigation.scss'

const props = withDefaults(defineProps<VTreeNavigationProps>(), {
  size: 'md',
  variant: 'file',
  disabled: false,
  loading: false,
  multiple: false,
  showCounts: true,
  iconField: 'icon',
  lazy: false,
})

const emit = defineEmits<{
  'update:active': [value: string | string[]]
  'update:expandedKeys': [value: string[]]
  select: [value: string | string[]]
}>()

const vm = useVTreeNavigation(props, emit)
</script>

<template>
  <div v-bind="vm.rootAttrs.value">
    <span
      v-if="loading"
      class="v-tree-navigation__loader"
      data-test-id="tree-navigation-loader"
      aria-hidden="true"
    >
      <VSpinner size="xs" variant="circular" inherit-color label="" />
    </span>
    <!-- TransitionGroup sem tag (fragmento): os nós continuam filhos diretos de role="tree". Só a entrada anima (ramo abrindo); a montagem inicial não. -->
    <TransitionGroup name="v-tree-node">
    <div
      v-for="(flat, index) in vm.flatNodes.value"
      :key="flat.item.key"
      :ref="(el) => vm.registerNodeRef(flat.item.key, el as HTMLElement | null)"
      v-bind="vm.nodeAttrs(flat)"
      @click="vm.onNodeClick(flat)"
      @keydown="vm.onNodeKeydown($event, index)"
    >
      <!-- Conectores da árvore: tronco dos ancestrais que continuam + cotovelo arredondado até este nó. -->
      <template v-for="(continues, level) in flat.trail ?? []" :key="level">
        <span
          v-if="continues || level === flat.depth - 1"
          class="v-tree-navigation__guide"
          :class="{
            'v-tree-navigation__guide--elbow': level === flat.depth - 1,
            'v-tree-navigation__guide--through': continues,
          }"
          :style="{ '--_guide-level': level }"
          aria-hidden="true"
        />
      </template>
      <VButton
        v-bind="vm.toggleAttrs(flat)"
        variant="icon"
        size="sm"
        :class="{ 'v-tree-navigation__toggle--placeholder': !flat.hasChildren }"
        @click="vm.onToggleClick($event, flat)"
      >
        <VIcon
          v-if="flat.hasChildren"
          :icon="TREE_NAVIGATION_UI_ICONS.chevronRight"
          size="sm"
          class="v-tree-navigation__chevron"
          aria-hidden="true"
        />
      </VButton>
      <VIcon
        :icon="vm.getIconData(flat.item)"
        size="sm"
        class="v-tree-navigation__icon"
        data-test-id="tree-node-icon"
      />
      <span class="v-tree-navigation__label" data-test-id="tree-node-label">
        {{ flat.item.label }}
      </span>
      <span
        v-if="vm.getCount(flat.item) !== undefined"
        class="v-tree-navigation__count"
        data-test-id="tree-node-count"
      >
        {{ vm.getCount(flat.item) }}
      </span>
      <span
        v-if="vm.isNodeLoading(flat.item.key)"
        class="v-tree-navigation__node-loader"
        data-test-id="tree-node-loader"
        aria-hidden="true"
      >
        <VSpinner size="xs" variant="circular" inherit-color label="" />
      </span>
    </div>
    </TransitionGroup>
    <div
      v-if="!vm.flatNodes.value.length"
      class="v-tree-navigation__empty"
      data-test-id="tree-navigation-empty"
    >
      <slot>No items</slot>
    </div>
  </div>
</template>
