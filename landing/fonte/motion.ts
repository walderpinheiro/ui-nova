import { onBeforeUnmount, onMounted, ref, type Ref } from './vue.js'
import { springStep } from './nova.js'

export interface AmbientLoop {
  /** intervalo entre execuções, em ms */
  every: number
  run: () => void
  /** pausa por alguns segundos depois que a pessoa mexe no bloco (padrão: true) */
  yieldToUser?: boolean
}

export interface LandingMotionOptions {
  /** roda uma vez quando o bloco `data-reveal="<nome>"` entra na tela */
  onEnter?: Record<string, () => void>
  /** laços de demonstração, por `data-ambient="<nome>"`: só rodam com o bloco visível e a aba ativa */
  ambient?: Record<string, AmbientLoop>
}

const YIELD_MS = 6000
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - 2 ** (-10 * t))

/**
 * Motion da landing, em um lugar só:
 *  - reveal ao rolar (`data-reveal`), com gancho por bloco;
 *  - laços de demonstração (`data-ambient`) que cedem a vez a quem interage;
 *  - ponteiro do hero (`data-pointer`): paralaxe e foco de luz, suavizados com o `springStep` da lib;
 *  - `tween` para números.
 * Com `prefers-reduced-motion` nada se move sozinho: os blocos já nascem visíveis e os números, no valor final.
 * Todo acesso ao DOM acontece em `onMounted`, então o SSR não é afetado.
 */
export function useLandingMotion(root: Ref<HTMLElement | null>, options: LandingMotionOptions = {}) {
  const reduced = ref(false)
  /** a pessoa pausou as demonstrações (botão do hero) */
  const paused = ref(false)

  /** só na prévia: volta os blocos ao estado inicial e observa de novo */
  let replayReveal: () => void = () => {}

  const cleanups: Array<() => void> = []
  const frames = new Set<number>()

  function tween(from: number, to: number, ms: number, onValue: (value: number) => void) {
    if (reduced.value || typeof requestAnimationFrame === 'undefined' || ms <= 0) {
      onValue(to)
      return
    }
    const start = performance.now()
    let id = 0
    const step = (now: number) => {
      frames.delete(id)
      const t = Math.min(1, (now - start) / ms)
      onValue(from + (to - from) * easeOutExpo(t))
      if (t < 1) {
        id = requestAnimationFrame(step)
        frames.add(id)
      }
    }
    onValue(from)
    id = requestAnimationFrame(step)
    frames.add(id)
  }

  onMounted(() => {
    const el = root.value
    if (!el) return

    const media = matchMedia('(prefers-reduced-motion: reduce)')
    reduced.value = media.matches
    const onMedia = () => (reduced.value = media.matches)
    media.addEventListener?.('change', onMedia)
    cleanups.push(() => media.removeEventListener?.('change', onMedia))

    /* ---------- reveal ---------- */
    const blocks = Array.from(el.querySelectorAll<HTMLElement>('[data-reveal]'))
    const enter = (block: HTMLElement) => {
      block.classList.add('is-in')
      const name = block.dataset.reveal
      if (name) options.onEnter?.[name]?.()
    }
    if (!('IntersectionObserver' in window) || reduced.value) {
      blocks.forEach(enter)
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            io.unobserve(entry.target)
            enter(entry.target as HTMLElement)
          }
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
      )
      // só esconde os blocos depois que o JS montou: sem JS o conteúdo continua visível
      el.classList.add('is-ready')
      blocks.forEach((block) => io.observe(block))
      cleanups.push(() => io.disconnect())
      replayReveal = () =>
        blocks.forEach((block) => {
          block.classList.remove('is-in')
          io.unobserve(block)
          io.observe(block)
        })
    }

    /* ---------- laços de demonstração ---------- */
    const loops = options.ambient ?? {}
    const zones = new Map<string, { el: HTMLElement; visible: boolean; touched: number }>()
    el.querySelectorAll<HTMLElement>('[data-ambient]').forEach((zone) => {
      const name = zone.dataset.ambient
      if (name) zones.set(name, { el: zone, visible: !('IntersectionObserver' in window), touched: -Infinity })
    })
    if ('IntersectionObserver' in window && zones.size) {
      const watch = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const zone = zones.get((entry.target as HTMLElement).dataset.ambient ?? '')
            if (zone) zone.visible = entry.isIntersecting
          }
        },
        { threshold: 0.2 },
      )
      zones.forEach((zone) => watch.observe(zone.el))
      cleanups.push(() => watch.disconnect())
    }
    const touch = (event: Event) => {
      const zone = (event.target as HTMLElement | null)?.closest?.<HTMLElement>('[data-ambient]')
      const state = zone ? zones.get(zone.dataset.ambient ?? '') : undefined
      if (state) state.touched = performance.now()
    }
    for (const type of ['pointerdown', 'keydown', 'focusin'] as const) {
      el.addEventListener(type, touch, { passive: true })
      cleanups.push(() => el.removeEventListener(type, touch))
    }
    for (const [name, loop] of Object.entries(loops)) {
      const timer = window.setInterval(() => {
        const zone = zones.get(name)
        if (!zone || !zone.visible || document.hidden || reduced.value || paused.value) return
        if (loop.yieldToUser !== false) {
          if (performance.now() - zone.touched < YIELD_MS) return
          if (zone.el.querySelector('[data-hover-pause]:hover')) return
        }
        loop.run()
      }, loop.every)
      cleanups.push(() => window.clearInterval(timer))
    }

    /* ---------- ponteiro do hero: paralaxe (--px/--py, de -1 a 1) e foco de luz (--mx/--my, em px) ---------- */
    const stage = el.querySelector<HTMLElement>('[data-pointer]')
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches
    if (stage && fine && !reduced.value) {
      const axes = { px: 0, py: 0, mx: 0, my: 0 }
      type Axis = keyof typeof axes
      const names = Object.keys(axes) as Axis[]
      const target = { ...axes }
      const speed = { ...axes }
      let frame = 0
      let last = 0
      let seeded = false
      const paint = () => {
        stage.style.setProperty('--px', axes.px.toFixed(4))
        stage.style.setProperty('--py', axes.py.toFixed(4))
        stage.style.setProperty('--mx', `${axes.mx.toFixed(1)}px`)
        stage.style.setProperty('--my', `${axes.my.toFixed(1)}px`)
      }
      const loop = (now: number) => {
        frames.delete(frame)
        frame = 0
        const dt = Math.min(1 / 30, last ? (now - last) / 1000 : 1 / 60)
        last = now
        let moving = false
        for (const name of names) {
          const unit = name === 'px' || name === 'py' ? 1 : 600
          const next = springStep(axes[name], target[name], speed[name], 130, 22, dt)
          axes[name] = next.value
          speed[name] = next.velocity
          if (Math.abs(target[name] - next.value) > 0.001 * unit || Math.abs(next.velocity) > 0.001 * unit) moving = true
        }
        paint()
        if (moving) wake()
        else last = 0
      }
      const wake = () => {
        if (frame) return
        frame = requestAnimationFrame(loop)
        frames.add(frame)
      }
      const onMove = (event: PointerEvent) => {
        if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') return
        const box = stage.getBoundingClientRect()
        const x = event.clientX - box.left
        const y = event.clientY - box.top
        target.px = Math.max(-1, Math.min(1, (x / box.width) * 2 - 1))
        target.py = Math.max(-1, Math.min(1, (y / box.height) * 2 - 1))
        target.mx = x
        target.my = y
        if (!seeded) {
          // primeira leitura: a luz nasce sob o ponteiro em vez de viajar do canto
          seeded = true
          axes.mx = x
          axes.my = y
        }
        stage.classList.add('has-pointer')
        wake()
      }
      const onLeave = () => {
        target.px = 0
        target.py = 0
        stage.classList.remove('has-pointer')
        wake()
      }
      stage.addEventListener('pointermove', onMove, { passive: true })
      stage.addEventListener('pointerleave', onLeave, { passive: true })
      cleanups.push(() => {
        stage.removeEventListener('pointermove', onMove)
        stage.removeEventListener('pointerleave', onLeave)
      })
    }
  })

  onBeforeUnmount(() => {
    cleanups.splice(0).forEach((fn) => fn())
    frames.forEach((id) => cancelAnimationFrame(id))
    frames.clear()
  })

  return { reduced, paused, tween, replayReveal: () => replayReveal() }
}
