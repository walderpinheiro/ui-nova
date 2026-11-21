<script setup lang="ts">
import './VCommandPalette.scss'
import { VCommandItem } from '../VCommandItem'
import { VIcon } from '../../primitives/VIcon'
import { VKbd } from '../../primitives/VKbd'
import { VButton } from '../../form/VButton'
import { VSpinner } from '../../feedback/VSpinner'
import { VSearchField } from '../../form/VSearchField'
import { useVCommandPalette } from './useVCommandPalette'
import type { VCommandPaletteEmits, VCommandPaletteProps } from './VCommandPalette.types'

const props = withDefaults(defineProps<VCommandPaletteProps>(), {
  modelValue: undefined,
  open: undefined,
  query: undefined,
  placeholder: undefined,
  items: undefined,
  loading: false,
  disabled: false,
  dismissible: true,
  size: 'md',
  variant: 'global-search',
  shortcutLabel: '⌘K',
  emptyTitle: 'No results found',
  emptyHint: 'Try a different search term.',
  searchLabel: 'Search commands',
  ariaLabel: undefined,
})

const emit = defineEmits<VCommandPaletteEmits>()
const vm = useVCommandPalette(props, emit)

function flatIndexFor(groupIndex: number, itemIndex: number) {
  let index = 0
  for (let group = 0; group < groupIndex; group += 1) {
    index += vm.filteredGroups.value[group]?.items.length ?? 0
  }
  return index + itemIndex
}
</script>

<template>
  <div v-bind="vm.rootAttrs.value">
    <slot name="trigger">
      <VButton
        v-bind="vm.triggerAttrs.value"
        variant="outline"
        size="sm"
        @click="vm.onTriggerClick()"
        @keydown="vm.onTriggerKeydown($event)"
      >
        <span class="v-command-palette__trigger-label">Open command palette</span>
        <VKbd v-bind="vm.shortcutAttrs()" :keys="shortcutLabel" />
      </VButton>
    </slot>

    <div v-bind="vm.backdropAttrs.value" @click="vm.onBackdropClick()" />

    <Transition name="v-command-palette-surface" appear>
      <section
        v-if="vm.isOpen.value"
        :ref="(element) => vm.setPanelRef(element)"
        v-bind="vm.panelAttrs.value"
        @keydown="vm.onPanelKeydown($event)"
      >
        <div class="v-command-palette__search" data-test-id="command-palette-search">
          <VSearchField
            :ref="(element) => vm.setInputRef(element)"
            class="v-command-palette__searchfield"
            :model-value="vm.query.value"
            :clearable="false"
            :extra-input-attrs="vm.inputAttrs.value"
            @update:model-value="vm.onInput($event)"
          >
            <template #icon>
              <VIcon
                v-if="vm.resolveCommandIcon(vm.config.value.inputIcon)"
                :icon="vm.resolveCommandIcon(vm.config.value.inputIcon)"
                size="sm"
                class="v-command-palette__search-icon"
              />
            </template>
          </VSearchField>
          <VKbd v-bind="vm.shortcutAttrs()" :keys="shortcutLabel" />
        </div>

        <div
          class="v-command-palette__results"
          role="listbox"
          :id="vm.listboxId"
          data-test-id="command-palette-results"
        >
          <div
            v-if="vm.config.value.loading"
            class="v-command-palette__loading"
            data-test-id="command-palette-state-loading"
            role="status"
            aria-live="polite"
          >
            <VSpinner
              variant="circular"
              size="xs"
              color="primary"
              class="v-command-palette__loader"
              aria-hidden="true"
            />
            <span class="v-command-palette__skeleton" aria-hidden="true" />
            <span class="v-command-palette__skeleton v-command-palette__skeleton--short" aria-hidden="true" />
            <span class="v-command-palette__skeleton" aria-hidden="true" />
          </div>

          <div
            v-else-if="vm.showEmpty.value"
            class="v-command-palette__empty"
            data-test-id="command-palette-state-empty"
            role="status"
            aria-live="polite"
          >
            <VIcon
              v-if="vm.resolveCommandIcon('search')"
              :icon="vm.resolveCommandIcon('search')"
              size="md"
              class="v-command-palette__empty-icon"
            />
            <span class="v-command-palette__empty-title">{{ emptyTitle }}</span>
            <span class="v-command-palette__empty-hint">{{ emptyHint }}</span>
          </div>

          <template v-else>
            <div
              v-for="(group, groupIndex) in vm.filteredGroups.value"
              :key="group.id"
              v-bind="vm.groupAttrs(group.id)"
            >
              <div v-bind="vm.groupLabelAttrs(group.id)">{{ group.label }}</div>
              <VCommandItem
                v-for="(item, itemIndex) in group.items"
                :key="item.id"
                :id="item.id"
                :dom-id="`command-palette-result-${item.id}`"
                :label="item.label"
                :icon="item.icon"
                :shortcut="item.shortcut"
                :selected="vm.selectedIndex.value === flatIndexFor(groupIndex, itemIndex)"
                :disabled="item.disabled"
                :size="size"
                class="v-command-palette__result"
                :data-test-id="vm.selectedIndex.value === flatIndexFor(groupIndex, itemIndex) ? 'command-palette-result-selected' : `command-palette-result-${item.id}`"
                @mouseenter="vm.onResultMouseEnter(flatIndexFor(groupIndex, itemIndex))"
                @click="vm.onResultClick(item)"
              />
            </div>
          </template>
        </div>

        <span class="v-command-palette__sr-only" role="status" aria-live="polite">
          {{ vm.statusMessage.value }}
        </span>
      </section>
    </Transition>
  </div>
</template>
