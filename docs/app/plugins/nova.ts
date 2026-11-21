import * as Nova from 'vueui-nova-kit'

/** Registra globalmente todos os componentes exportados pelo vueui-nova-kit. */
export default defineNuxtPlugin((nuxtApp) => {
  for (const [name, value] of Object.entries(Nova)) {
    if (!/^V[A-Z]/.test(name) || !value || typeof value !== 'object') continue
    const v = value as Record<string, unknown>
    if (typeof v.setup === 'function' || typeof v.render === 'function' || 'props' in v || '__name' in v) {
      nuxtApp.vueApp.component(name, value as never)
    }
  }
})
