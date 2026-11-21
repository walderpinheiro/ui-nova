import { computed, onBeforeUnmount, ref, useId, watch } from 'vue'
import {
  clamp,
  colorToCss,
  getContrastColor,
  hexToRgb,
  hslToRgb,
  normalizeHexInput,
  parseColor,
  rgbToHex,
  rgbToHsl,
  type HslColor,
  type RgbColor,
} from '../_shared/colorUtils'
import { useAnchoredOverlay } from '../../_shared/useAnchoredOverlay'
import { mountVColorPicker } from './mountVColorPicker'
import type { VColorPickerProps, VColorPickerState } from './VColorPicker.types'

type VColorPickerEmit = {
  (event: 'update:modelValue', value: string): void
  (event: 'change', value: string): void
  (event: 'open-change', value: boolean): void
}

// Xadrez de transparência: cor vem de token (sem hex no código).
const CHECKER_TOKEN = 'var(--v-color-border)'

export function useVColorPicker(props: VColorPickerProps, emit: VColorPickerEmit) {
  const config = computed(() => mountVColorPicker(props))
  const generatedId = useId()
  const triggerRef = ref<HTMLElement | null>(null)
  const panelRef = ref<HTMLElement | null>(null)
  const open = ref(false)
  const hexInput = ref('')
  const hexError = ref('')
  const recent = ref<string[]>([])
  const liveMessage = ref('')
  const selectedPreset = ref<string | null>(null)

  const rgb = ref<RgbColor>(parseColor(props.modelValue))
  const hsl = ref<HslColor>(rgbToHsl(rgb.value))
  const satX = ref(hsl.value.s)
  const satY = ref(100 - hsl.value.l)

  // Painel é teleportado para o body; posição fixa calculada a partir do trigger.
  const { placement, style: overlayStyle } = useAnchoredOverlay(triggerRef, panelRef, open, {
    side: 'bottom',
    align: 'start',
    gap: 8,
  })

  // A área S/V usa gradientes de HSV (branco à esquerda, preto embaixo): x = saturação HSV, y = 100 - valor HSV.
  const syncFromModel = (value?: string) => {
    rgb.value = parseColor(value)
    hsl.value = rgbToHsl(rgb.value)
    const max = Math.max(rgb.value.r, rgb.value.g, rgb.value.b) / 255
    const min = Math.min(rgb.value.r, rgb.value.g, rgb.value.b) / 255
    satX.value = max === 0 ? 0 : ((max - min) / max) * 100
    satY.value = clamp(100 - max * 100, 0, 100)
    hexInput.value = rgbToHex(rgb.value, config.value.showAlpha)
  }

  syncFromModel(props.modelValue)

  watch(
    () => props.modelValue,
    (value) => {
      if (value !== rgbToHex(rgb.value, config.value.showAlpha)) syncFromModel(value)
    },
  )

  const currentCss = computed(() => colorToCss(rgb.value))
  const previewStyle = computed(() => ({
    backgroundColor: currentCss.value,
    color: getContrastColor(rgb.value),
  }))
  const checkerStyle = computed(() => ({
    backgroundImage:
      `linear-gradient(45deg, ${CHECKER_TOKEN} 25%, transparent 25%), linear-gradient(-45deg, ${CHECKER_TOKEN} 25%, transparent 25%), linear-gradient(45deg, transparent 75%, ${CHECKER_TOKEN} 75%), linear-gradient(-45deg, transparent 75%, ${CHECKER_TOKEN} 75%)`,
    backgroundSize: '8px 8px',
    backgroundPosition: '0 0, 0 4px, 4px -4px, -4px 0',
  }))

  const dataState = computed<VColorPickerState>(() => {
    if (config.value.disabled) return 'disabled'
    if (open.value) return 'open'
    if (props.selected || selectedPreset.value === rgbToHex(rgb.value)) return 'selected'
    return 'default'
  })

  const rootAttrs = computed(() => ({
    class: [
      'v-color-picker',
      `v-color-picker--${config.value.variant}`,
      `v-color-picker--${config.value.size}`,
      { 'v-color-picker--open': open.value, 'v-color-picker--disabled': config.value.disabled },
    ],
    'data-test-id': 'v-color-picker',
    'data-variant': config.value.variant,
    'data-size': config.value.size,
    'data-state': dataState.value,
  }))

  const announce = (value: string) => {
    liveMessage.value = `Selected color ${value}`
  }

  const emitColor = () => {
    const hex = rgbToHex(rgb.value, config.value.showAlpha)
    hexInput.value = hex
    emit('update:modelValue', hex)
    emit('change', hex)
    announce(hex)
  }

  const applyHsl = (next: Partial<HslColor>) => {
    hsl.value = {
      h: next.h ?? hsl.value.h,
      s: next.s ?? hsl.value.s,
      l: next.l ?? hsl.value.l,
      a: next.a ?? hsl.value.a,
    }
    rgb.value = hslToRgb(hsl.value)
    emitColor()
  }

  const updateFromSaturation = (xPercent: number, yPercent: number) => {
    satX.value = clamp(xPercent, 0, 100)
    satY.value = clamp(yPercent, 0, 100)
    // HSV -> HSL: a cor exibida é a mesma do gradiente S/V (sem o desvio de luminosidade do HSL puro).
    const v = 1 - satY.value / 100
    const sv = satX.value / 100
    const l = v * (1 - sv / 2)
    const sHsl = l === 0 || l === 1 ? 0 : (v - l) / Math.min(l, 1 - l)
    applyHsl({ s: sHsl * 100, l: l * 100 })
  }

  const updateHue = (percent: number) => {
    applyHsl({ h: clamp(percent, 0, 100) * 3.6 })
  }

  const updateAlpha = (percent: number) => {
    rgb.value = { ...rgb.value, a: clamp(percent, 0, 100) / 100 }
    hsl.value.a = rgb.value.a
    emitColor()
  }

  const setColor = (hex: string, pushRecent = true) => {
    const parsed = hexToRgb(hex)
    if (!parsed) return
    rgb.value = parsed
    hsl.value = rgbToHsl(parsed)
    satX.value = hsl.value.s
    satY.value = clamp(100 - hsl.value.l, 0, 100)
    selectedPreset.value = rgbToHex(parsed)
    emitColor()
    if (pushRecent) {
      const normalized = rgbToHex(parsed)
      recent.value = [normalized, ...recent.value.filter((entry) => entry !== normalized)].slice(0, 6)
    }
  }

  const commitHex = () => {
    const normalized = normalizeHexInput(hexInput.value)
    const parsed = hexToRgb(normalized)
    if (!parsed) {
      hexError.value = 'Invalid HEX value'
      hexInput.value = rgbToHex(rgb.value, config.value.showAlpha)
      return
    }
    hexError.value = ''
    setColor(normalized, true)
  }

  const clearRecent = () => {
    recent.value = []
  }

  // useAnchoredOverlay liga/desliga scroll, resize e ResizeObserver conforme `open`.
  const setOpen = (value: boolean) => {
    if (config.value.disabled) return
    open.value = value
    emit('open-change', value)
  }

  const toggle = () => setOpen(!open.value)

  const onDocumentPointerDown = (event: MouseEvent) => {
    const target = event.target as Node
    // panelRef é o painel teleportado no body: cliques nele não fecham.
    if (triggerRef.value?.contains(target) || panelRef.value?.contains(target)) return
    setOpen(false)
  }

  watch(open, (value) => {
    if (value) document.addEventListener('mousedown', onDocumentPointerDown)
    else document.removeEventListener('mousedown', onDocumentPointerDown)
  })

  onBeforeUnmount(() => {
    document.removeEventListener('mousedown', onDocumentPointerDown)
  })

  const onTriggerKeydown = (event: KeyboardEvent) => {
    if (config.value.disabled) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      toggle()
    }
    if (event.key === 'Escape' && open.value) {
      event.preventDefault()
      setOpen(false)
    }
  }

  const saturationBg = computed(() => `hsl(${hsl.value.h} 100% 50%)`)

  return {
    config,
    triggerRef,
    panelRef,
    open,
    rootAttrs,
    placement,
    overlayStyle,
    previewStyle,
    checkerStyle,
    saturationBg,
    satX,
    satY,
    hexInput,
    hexError,
    recent,
    liveMessage,
    rgb,
    hsl,
    currentCss,
    toggle,
    setOpen,
    setColor,
    updateFromSaturation,
    updateHue,
    updateAlpha,
    commitHex,
    clearRecent,
    onTriggerKeydown,
    rgbToHex,
  }
}
