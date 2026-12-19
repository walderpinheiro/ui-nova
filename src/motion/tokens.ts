/**
 * Tokens de movimento do ui-nova em JS, espelhando src/tokens/_tokens.scss.
 * Use quando a animação é feita por script (Web Animations API, requestAnimationFrame)
 * ou fora dos componentes, como a landing. No CSS, prefira as variáveis --v-motion-* e --v-ease-*.
 *
 * Regras: entrar com ease-out, mover com ease-in-out, sair com ease-in e mais rápido
 * que a entrada; nada de quique visível; tudo entre 100 e 300ms.
 */
export const V_MOTION_DURATION = {
  /** Toque/press: scale .98 e volta. */
  press: 100,
  /** Hover, cor e borda. */
  hover: 150,
  /** Troca de estado em controles (switch, checkbox, campo). */
  ui: 200,
  /** Overlay entrando (dialog, popover, menu, toast). */
  enter: 220,
  /** Overlay saindo: sempre mais rápido que a entrada. */
  exit: 150,
  /** Mover o que já está na tela: indicador de abas, altura, reordenação. */
  layout: 250,
  /** Ênfase rara, como o número que rola num stat card. */
  emphasis: 300,
} as const

export const V_MOTION_EASING = {
  out: 'cubic-bezier(0.23, 1, 0.32, 1)',
  inOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
  in: 'cubic-bezier(0.4, 0, 1, 1)',
  /** Mola suave, sem quique visível. */
  spring: 'cubic-bezier(0.32, 1.06, 0.48, 1)',
} as const

/** Deslocamentos e escalas usados nas entradas. */
export const V_MOTION_DISTANCE = {
  /** Subida de overlays e conteúdo que aparece. */
  rise: 4,
  /** Escala inicial de overlays (dialog, menu, popover). Espelha `$v-overlay-scale-from`. */
  scaleFrom: 0.98,
  /** Escala do press. */
  pressScale: 0.98,
  /** Intervalo de cascata entre itens. */
  stagger: 40,
} as const

export type VMotionDurationName = keyof typeof V_MOTION_DURATION
export type VMotionEasingName = keyof typeof V_MOTION_EASING

/** true quando o sistema pede menos movimento (SSR-safe). */
export function vPrefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false
}

/** Duração efetiva em ms: 0 com reduced-motion. */
export function vMotionDuration(name: VMotionDurationName): number {
  return vPrefersReducedMotion() ? 0 : V_MOTION_DURATION[name]
}
