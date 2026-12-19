import { computed, ref, watch } from 'vue'
import { useSpringValue } from '../../../composables/useSpringValue'

export function useVOtpInputSpring(length: number, filledCount: () => number, expressive: () => boolean) {
  const scales = Array.from({ length }, () => {
    const target = ref(0)
    // Amortecimento quase crítico (zeta ~0.87): a casa assenta sem quicar.
    const spring = useSpringValue(target, { stiffness: 300, damping: 30 })
    return { target, spring }
  })

  watch(
    () => filledCount(),
    (count) => {
      scales.forEach((slot, index) => {
        const filled = index < count ? 1 : 0
        slot.target.value = expressive() ? filled : 0
      })
    },
    { immediate: true },
  )

  const slotStyle = (index: number) =>
    computed(() => {
      if (!expressive()) return undefined
      // Casa vazia a 96% (antes 88%: as vazias pareciam de outro tamanho que as preenchidas).
      const scale = 0.96 + scales[index].spring.value.value * 0.04
      return {
        transform: `scale(${scale})`,
      }
    })

  return { slotStyle }
}
