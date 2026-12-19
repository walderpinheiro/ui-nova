<script setup lang="ts">
import { VIcon } from '../../primitives/VIcon'
import VButton from '../../form/VButton/VButton.vue'
import { resolveToolbarIcon } from './mountVToolbarButton'
import type { VToolbarButtonProps } from './VToolbar.types'
import { useVToolbarButton } from './useVToolbarButton'

const props = withDefaults(defineProps<VToolbarButtonProps>(), {
  variant: 'default',
  active: false,
  disabled: false,
})
const emit = defineEmits<{
  click: [event: MouseEvent]
  select: [value: string]
  'open-change': [open: boolean]
}>()
const vm = useVToolbarButton(props, emit)
</script>

<template>
  <span :ref="vm.bindWrapRef" class="v-toolbar__button-wrap">
    <VButton
      v-bind="vm.rootAttrs.value"
      variant="ghost"
      size="sm"
      @click="vm.onClick"
      @keydown="vm.onKeydown"
    >
      <VIcon
        v-if="vm.config.value.iconData"
        :icon="vm.config.value.iconData"
        size="sm"
        class="v-toolbar__button-icon"
      />
      <span v-if="label" class="v-toolbar__button-label">{{ label }}</span>
    </VButton>
    <!-- Painel de overflow: VDropdownMenu não serve aqui. Seu painel é acoplado ao próprio
         trigger e ao estado interno, e expõe test ids `dropdown-*`, quebrando os
         `v-toolbar-overflow-*` existentes. Itens seguem como VButton ghost com role=menuitem. -->
    <Transition name="v-toolbar-menu">
    <div
      v-if="vm.config.value.hasMenu && vm.menuOpen.value"
      class="v-toolbar__menu"
      role="menu"
      data-test-id="v-toolbar-overflow-menu"
      @keydown="vm.onMenuKeydown"
    >
      <VButton
        v-for="item in menu"
        :key="item.value"
        variant="ghost"
        size="sm"
        role="menuitem"
        class="v-toolbar__menu-item"
        :disabled="item.disabled || undefined"
        :data-test-id="`v-toolbar-overflow-item-${item.value}`"
        @click="vm.onMenuSelect(item)"
      >
        <VIcon
          v-if="item.icon && resolveToolbarIcon(item.icon)"
          :icon="resolveToolbarIcon(item.icon)"
          size="sm"
          class="v-toolbar__menu-icon"
        />
        <span class="v-toolbar__menu-label">{{ item.label }}</span>
      </VButton>
    </div>
    </Transition>
  </span>
</template>
