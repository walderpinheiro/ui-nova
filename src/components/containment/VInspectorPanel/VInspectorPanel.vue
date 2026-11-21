<script setup lang="ts">
import './VInspectorPanel.scss'
import { provideDropdownGroup } from '../../navigation/VDropdownMenu/dropdownGroup'
import { VIcon } from '../../primitives/VIcon'
import { VButton } from '../../form/VButton'
import { VSkeleton } from '../../feedback/VSkeleton'
import { VTabs } from '../../navigation/VTabs'
import VDropdownMenu from '../../navigation/VDropdownMenu/VDropdownMenu.vue'
import { useVInspectorPanel } from './useVInspectorPanel'
import type { VInspectorPanelEmits, VInspectorPanelProps } from './VInspectorPanel.types'

const props = withDefaults(defineProps<VInspectorPanelProps>(), {
  open: undefined,
  modelValue: undefined,
  title: 'Inspector',
  size: 'default',
  variant: 'default',
  showClose: true,
  dismissible: true,
  disabled: false,
  loading: false,
})
const emit = defineEmits<VInspectorPanelEmits>()
provideDropdownGroup()
const vm = useVInspectorPanel(props, emit)
</script>

<template>
  <Transition name="v-inspector-panel-slide">
    <aside
      v-show="vm.isOpen.value"
      :ref="(el) => vm.setRootRef(el)"
      v-bind="vm.rootAttrs.value"
      @keydown="vm.onKeydown"
    >
      <header class="v-inspector-panel__header" data-test-id="v-inspector-panel-header">
        <div class="v-inspector-panel__title-wrap">
          <slot name="header">
            <h2 :id="vm.titleId" class="v-inspector-panel__title" data-test-id="v-inspector-panel-title">
              {{ title }}
            </h2>
          </slot>
        </div>
        <div
          v-if="$slots.actions || variant === 'floating'"
          class="v-inspector-panel__actions"
          data-test-id="v-inspector-panel-actions"
        >
          <slot name="actions">
            <template v-if="variant === 'floating'">
              <VButton
                variant="ghost"
                size="sm"
                class="v-inspector-panel__action"
                data-test-id="v-inspector-panel-action-settings"
                aria-label="Settings"
                :disabled="vm.config.value.disabled"
              >
                <VIcon :icon="vm.config.value.icons.settings" size="sm" />
              </VButton>
              <VDropdownMenu
                size="sm"
                variant="ghost"
                trigger-style="icon"
                icon="more-horizontal"
                :show-trigger-icon="true"
                aria-label="Inspector actions"
                :disabled="vm.config.value.disabled"
              />
            </template>
          </slot>
        </div>
        <VButton
          v-if="showClose"
          variant="ghost"
          size="sm"
          class="v-inspector-panel__close"
          data-test-id="v-inspector-panel-close"
          aria-label="Close inspector"
          :disabled="vm.config.value.disabled"
          @click="vm.onCloseClick()"
        >
          <VIcon :icon="vm.config.value.icons.close" size="sm" />
        </VButton>
      </header>

      <div
        v-if="vm.config.value.showTabs"
        class="v-inspector-panel__tabs"
        data-test-id="v-inspector-panel-tabs"
      >
        <VTabs
          :model-value="vm.activeTab.value"
          :items="vm.tabItems.value"
          :disabled="vm.config.value.disabled"
          :panels="false"
          aria-label="Inspector categories"
          @update:model-value="vm.selectTab($event)"
        />
      </div>

      <div
        class="v-inspector-panel__body"
        data-test-id="v-inspector-panel-body"
        role="tabpanel"
        :id="`v-inspector-panel-tabpanel-${vm.activeTab.value}`"
        :aria-labelledby="`v-inspector-panel-tab-trigger-${vm.activeTab.value}`"
      >
        <div
          v-if="loading"
          class="v-inspector-panel__skeleton"
          data-test-id="v-inspector-panel-skeleton"
          aria-hidden="true"
        >
          <VSkeleton variant="text" size="md" :lines="3" />
          <VSkeleton variant="card" size="md" />
        </div>
        <Transition v-else name="v-inspector-panel-tab" mode="out-in">
          <div
            :key="vm.activeTab.value"
            class="v-inspector-panel__content"
            data-test-id="v-inspector-panel-content"
          >
            <slot :name="vm.activeTab.value">
              <template v-if="vm.visibleSections.value.length">
                <div
                  v-for="section in vm.visibleSections.value"
                  :key="section.value"
                  class="v-inspector-panel__section"
                  :data-test-id="`v-inspector-panel-section-${section.value}`"
                  :data-expanded="vm.isSectionExpanded(section.value) ? 'true' : 'false'"
                >
                  <!--
                    VAccordion não é usado aqui: o indicador é fixo à direita com chevron próprio,
                    enquanto o inspector exibe chevron à esquerda trocando o ícone por config e usa
                    tokens --v-inspector-*. VButton ghost mantém o padrão de botão e o aria-expanded/aria-controls.
                  -->
                  <VButton
                    variant="ghost"
                    size="sm"
                    class="v-inspector-panel__section-trigger"
                    :aria-expanded="vm.isSectionExpanded(section.value) ? 'true' : 'false'"
                    :aria-controls="`v-inspector-panel-section-body-${section.value}`"
                    :disabled="section.disabled || vm.config.value.disabled"
                    @click="vm.toggleSection(section.value)"
                  >
                    <VIcon
                      :icon="vm.isSectionExpanded(section.value)
                        ? vm.config.value.icons.chevronDown
                        : vm.config.value.icons.chevronRight"
                      size="sm"
                      class="v-inspector-panel__section-chevron"
                      aria-hidden="true"
                    />
                    <span class="v-inspector-panel__section-label">{{ section.label }}</span>
                  </VButton>
                  <div
                    :id="`v-inspector-panel-section-body-${section.value}`"
                    class="v-inspector-panel__section-collapse"
                    :class="{ 'v-inspector-panel__section-collapse--expanded': vm.isSectionExpanded(section.value) }"
                  >
                    <div class="v-inspector-panel__section-body">
                      <slot :name="section.value" :section="section">
                        <slot />
                      </slot>
                    </div>
                  </div>
                </div>
              </template>
              <slot v-else />
            </slot>
          </div>
        </Transition>
      </div>
    </aside>
  </Transition>
</template>
