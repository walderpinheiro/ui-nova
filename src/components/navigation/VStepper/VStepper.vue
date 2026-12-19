<script setup lang="ts">
import { VButton } from '../../form/VButton'
import { VIcon } from '../../primitives/VIcon'
import { VSpinner } from '../../feedback/VSpinner'
import { STEPPER_CHECK_ICON } from './mountVStepper'
import { useVStepper } from './useVStepper'
import type { VStepperEmits, VStepperProps } from './VStepper.types'
import './VStepper.scss'

const props = withDefaults(defineProps<VStepperProps>(), {
  size: 'md',
  variant: 'default',
  disabled: false,
  loading: false,
  running: false,
  progress: undefined,
})

const emit = defineEmits<VStepperEmits>()
const vm = useVStepper(props, emit)
</script>

<template>
  <nav v-bind="vm.rootAttrs.value">
    <VSpinner
      v-if="loading"
      class="v-stepper__loader"
      data-test-id="v-stepper-loader"
      size="xs"
      variant="circular"
      inherit-color
      label=""
    />

    <ol class="v-stepper__list" data-test-id="v-stepper-list">
      <li
        v-for="(step, index) in vm.config.value.steps"
        :key="step.value"
        v-bind="vm.stepAttrs(step)"
      >
        <div class="v-stepper__step-content">
          <!--
            Marcador é VButton ghost circular: a semântica de stepper vive no <li>
            (aria-current="step" em stepAttrs) e o marcador só seleciona a etapa,
            então não há conflito com o papel de botão.
          -->
          <VButton
            v-bind="vm.markerAttrs(step)"
            variant="ghost"
            size="sm"
            @click="vm.onStepClick(step)"
            @keydown="vm.onStepKeydown($event, step)"
          >
            <VIcon
              v-if="step.state === 'completed'"
              :icon="STEPPER_CHECK_ICON"
              size="sm"
            />
            <VSpinner
              v-else-if="step.state === 'current' && vm.config.value.running"
              class="v-stepper__running"
              data-test-id="v-stepper-running"
              size="xs"
              variant="circular"
              inherit-color
              label=""
            />
            <span v-else class="v-stepper__index">{{ index + 1 }}</span>
          </VButton>

          <div class="v-stepper__text">
            <span class="v-stepper__label" data-test-id="v-stepper-label">{{ step.label }}</span>
            <span
              v-if="step.description"
              class="v-stepper__description"
              data-test-id="v-stepper-description"
            >
              {{ step.description }}
            </span>
            <span v-if="step.meta" class="v-stepper__meta" data-test-id="v-stepper-meta">{{ step.meta }}</span>
          </div>
        </div>

        <span
          v-if="index < vm.config.value.steps.length - 1"
          v-bind="vm.connectorAttrs(step)"
        />
      </li>
    </ol>
  </nav>
</template>
