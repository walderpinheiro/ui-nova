<script setup lang="ts">
import { useVDescriptionList } from './useVDescriptionList'
import type { VDescriptionListProps } from './VDescriptionList.types'
import './VDescriptionList.scss'

const props = withDefaults(defineProps<VDescriptionListProps>(), {
  layout: 'inline',
  size: 'md',
  dividers: false,
  columns: 2,
})

const vm = useVDescriptionList(props)
</script>

<template>
  <dl v-bind="vm.rootAttrs.value">
    <div v-for="row in vm.config.value.rows" :key="row.key" class="v-description-list__row" data-test-id="v-description-list-row">
      <dt class="v-description-list__label">{{ row.label }}</dt>
      <dd v-if="row.hint" class="v-description-list__hint">{{ row.hint }}</dd>
      <dd class="v-description-list__value">
        <slot :name="`value-${row.key}`" :item="row">
          <slot name="value" :item="row">{{ row.value }}</slot>
        </slot>
      </dd>
    </div>
    <div v-if="total" class="v-description-list__row v-description-list__row--total" data-test-id="v-description-list-total">
      <dt class="v-description-list__label">{{ total.label }}</dt>
      <dd class="v-description-list__value">
        <!-- Total recalculado: o valor novo entra de baixo depois que o antigo sai por cima; sem animação no mount. -->
        <Transition name="v-description-list-roll" mode="out-in">
          <span :key="String(total.value)" class="v-description-list__total-value">{{ total.value }}</span>
        </Transition>
      </dd>
    </div>
  </dl>
</template>
