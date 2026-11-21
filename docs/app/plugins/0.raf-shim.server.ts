// Alguns componentes da lib (ex.: VSegmentedControl via useSpringValue) chamam
// requestAnimationFrame durante o setup. No SSR essa API não existe; um stub inerte
// evita o erro 500 sem executar animações no servidor.
export default defineNuxtPlugin({
  name: 'raf-shim',
  enforce: 'pre',
  setup() {
    const g = globalThis as any
    if (typeof g.requestAnimationFrame !== 'function') {
      g.requestAnimationFrame = () => 0
      g.cancelAnimationFrame = () => {}
    }
  },
})
