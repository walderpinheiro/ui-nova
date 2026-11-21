/**
 * `true` no navegador e `false` no servidor (SSR/Nuxt). Use antes de tocar em `window`, `document` ou
 * `requestAnimationFrame` em código que roda no setup ou em watchers `immediate`.
 */
export const isClient = typeof window !== 'undefined' && typeof document !== 'undefined'
