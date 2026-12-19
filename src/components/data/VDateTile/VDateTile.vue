<script setup lang="ts">
import { computed } from 'vue'
import { mountVDateTile } from './mountVDateTile'
import type { VDateTileProps } from './VDateTile.types'
import './VDateTile.scss'

const props = withDefaults(defineProps<VDateTileProps>(), {
  size: 'md',
  tone: 'neutral',
})

const config = computed(() => mountVDateTile(props))
</script>

<template>
  <time
    class="v-date-tile"
    :class="[`v-date-tile--${config.size}`, `v-date-tile--${config.tone}`]"
    :datetime="config.datetime"
    :data-test-id="dataTestId ?? 'v-date-tile'"
  >
    <!-- Data que muda: mês e dia rolam (o antigo sai por cima, o novo entra de baixo); sem animação no mount. -->
    <Transition name="v-date-tile-roll" mode="out-in">
      <span :key="config.month" class="v-date-tile__month" aria-hidden="true" data-test-id="v-date-tile-month">{{ config.month }}</span>
    </Transition>
    <Transition name="v-date-tile-roll" mode="out-in">
      <span :key="config.day" class="v-date-tile__day" aria-hidden="true" data-test-id="v-date-tile-day">{{ config.day }}</span>
    </Transition>
    <!-- nome acessível: <time> não aceita aria-label sem role, então a data por extenso vai em texto oculto -->
    <span class="v-date-tile__sr" data-test-id="v-date-tile-label">{{ config.label }}</span>
  </time>
</template>
