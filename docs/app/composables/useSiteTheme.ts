import { useTheme } from 'vueui-nova-kit'

type Resolved = 'light' | 'dark'

/**
 * Tema do site. No servidor sempre "light"; no cliente lê o atributo
 * aplicado pelo script inline do <head> (evita flash) e delega ao useTheme() da lib.
 */
export function useSiteTheme() {
  const resolved = useState<Resolved>('site-theme', () => 'light')
  const ready = useState<boolean>('site-theme-ready', () => false)

  const sync = () => {
    if (import.meta.server) return
    const attr = document.documentElement.getAttribute('data-theme')
    resolved.value = attr === 'dark' ? 'dark' : 'light'
    ready.value = true
  }

  const set = (t: Resolved) => {
    if (import.meta.server) return
    // useTheme da lib: aplica data-theme no <html> e persiste em localStorage('v-theme')
    useTheme({ default: t }).setTheme(t)
    resolved.value = t
  }

  const toggle = () => set(resolved.value === 'dark' ? 'light' : 'dark')

  return { resolved, ready, sync, set, toggle }
}
