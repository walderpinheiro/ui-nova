import type { VKbdProps, VKbdSize } from './VKbd.types'

const SIZES: VKbdSize[] = ['sm', 'md']

/**
 * Normaliza `keys` em passos de uma sequência. Cada passo é uma combinação de teclas.
 * `'Ctrl+K'` → `[['Ctrl','K']]`; `'g i'` → `[['g'],['i']]`; `'Ctrl + K  g'` → `[['Ctrl','K'],['g']]`.
 * `'+'` é tecla própria. Lista é tratada como uma única combinação.
 */
export function normalizeKbdSteps(keys: VKbdProps['keys']): string[][] {
  if (Array.isArray(keys)) {
    const combo = keys.map((k) => k.trim()).filter(Boolean)
    return combo.length ? [combo] : []
  }
  if (!keys) return []
  const trimmed = keys.trim()
  if (trimmed === '+') return [['+']]
  return trimmed
    .replace(/\s*\+\s*/g, '+')
    .split(/\s+/)
    .map((step) => step.split('+').map((k) => k.trim()).filter(Boolean))
    .filter((step) => step.length > 0)
}

/** Lista plana de teclas (todos os passos em ordem). */
export function normalizeKbdKeys(keys: VKbdProps['keys']): string[] {
  return normalizeKbdSteps(keys).flat()
}

export function mountVKbd(props: VKbdProps) {
  const size: VKbdSize = SIZES.includes(props.size as VKbdSize) ? (props.size as VKbdSize) : 'sm'
  return {
    size,
    keys: normalizeKbdKeys(props.keys),
    steps: normalizeKbdSteps(props.keys),
    testId: props.dataTestId ?? 'v-kbd',
  } as const
}
