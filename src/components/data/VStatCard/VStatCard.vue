<script setup lang="ts">
import trendingUpIcon from '@iconify-icons/keyline-icons/trending-up'
import trendingDownIcon from '@iconify-icons/keyline-icons/trending-down'
import { VIcon } from '../../primitives/VIcon'
import { VBadge } from '../../feedback/VBadge'
import { VSkeleton } from '../../feedback/VSkeleton'
import { useVStatCard } from './useVStatCard'
import type { VStatCardProps } from './VStatCard.types'
import './VStatCard.scss'

const props = withDefaults(defineProps<VStatCardProps>(), {
  size: 'md',
  variant: 'outlined',
  loading: false,
})

const vm = useVStatCard(props)
</script>

<template>
  <section v-bind="vm.rootAttrs.value">
    <header v-if="label || icon || $slots.label || $slots['header-trailing']" class="v-stat-card__header">
      <span v-if="icon" class="v-stat-card__icon" aria-hidden="true">
        <VIcon :icon="icon" size="sm" />
      </span>
      <span class="v-stat-card__label" data-test-id="v-stat-card-label">
        <slot name="label">{{ label }}</slot>
      </span>
      <span v-if="$slots['header-trailing']" class="v-stat-card__header-trailing">
        <slot name="header-trailing" />
      </span>
    </header>

    <div class="v-stat-card__body">
      <!-- Skeleton -> valor: troca por opacidade, sem pulo seco. -->
      <Transition name="v-stat-card-swap" mode="out-in">
        <VSkeleton
          v-if="loading"
          variant="text"
          size="lg"
          :lines="1"
          class="v-stat-card__skeleton"
          :aria-label="vm.config.value.loadingLabel"
        />
        <div v-else class="v-stat-card__value-row">
          <span class="v-stat-card__value" data-test-id="v-stat-card-value">
            <!-- Valor novo rola de baixo enquanto o antigo sai por cima (odômetro); só na mudança, não no mount. -->
            <Transition name="v-stat-card-roll">
              <span :key="String(value)" class="v-stat-card__value-text">
                <slot name="value">{{ value }}</slot>
              </span>
            </Transition>
          </span>
          <slot name="value-trailing" />
        </div>
      </Transition>

      <Transition name="v-stat-card-delta">
        <p v-if="vm.config.value.hasDelta || deltaCaption" class="v-stat-card__delta-row">
          <Transition name="v-stat-card-delta" mode="out-in">
            <VBadge
              v-if="vm.config.value.hasDelta"
              :key="`${vm.config.value.trend}-${vm.config.value.deltaText}`"
              class="v-stat-card__delta"
              :variant="vm.config.value.trend === 'up' ? 'success' : vm.config.value.trend === 'down' ? 'danger' : 'neutral'"
              size="sm"
              :data-trend="vm.config.value.trend"
              data-test-id="v-stat-card-delta"
            >
              <template v-if="vm.config.value.trend !== 'neutral'" #icon>
                <VIcon :icon="vm.config.value.trend === 'up' ? trendingUpIcon : trendingDownIcon" size="sm" />
              </template>
              <span v-if="vm.config.value.trend !== 'neutral'" class="v-stat-card__sr">{{ vm.config.value.trend }}</span>
              {{ vm.config.value.deltaText }}
            </VBadge>
          </Transition>
          <span v-if="deltaCaption" class="v-stat-card__delta-caption">{{ deltaCaption }}</span>
        </p>
      </Transition>

      <p v-if="caption" class="v-stat-card__caption" data-test-id="v-stat-card-caption">{{ caption }}</p>
    </div>

    <slot />

    <dl v-if="vm.config.value.stats.length" class="v-stat-card__stats" data-test-id="v-stat-card-stats">
      <div v-for="stat in vm.config.value.stats" :key="stat.label" class="v-stat-card__stat">
        <dt class="v-stat-card__stat-label">
          <span v-if="stat.color" class="v-stat-card__stat-dot" :style="{ background: stat.color }" aria-hidden="true" />
          {{ stat.label }}
        </dt>
        <dd class="v-stat-card__stat-value">
          {{ stat.value }}
          <span v-if="stat.caption" class="v-stat-card__stat-caption">{{ stat.caption }}</span>
        </dd>
      </div>
    </dl>

    <footer v-if="$slots.footer" class="v-stat-card__footer">
      <slot name="footer" />
    </footer>
  </section>
</template>
