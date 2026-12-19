import { defineComponent, h, reactive, ref, resolveComponent, type Component } from 'vue'
import { playgroundSlots, wrapPlaygroundPreview } from '~/utils/playgroundSlots'
import { cloneData } from '~/utils/dates'

export interface StoryRender {
  template: string
  state: Record<string, unknown>
  kinds?: Record<string, 'ref' | 'reactive' | 'plain'>
  fns: Record<string, string>
  aliases: Record<string, string>
}

// cópia que devolve `Date` onde o gerador gravou `{ $date }` (ver utils/dates.ts)
const clone = <T>(v: T): T => cloneData(v)

/**
 * Reconstrói um componente a partir do render() de uma story do Storybook
 * (template + estado serializado + funções em código-fonte), compilado em runtime.
 */
export function storyComponent(r: StoryRender): Component {
  return defineComponent({
    name: 'NovaStory',
    template: r.template,
    setup() {
      const ctx: Record<string, unknown> = {}
      for (const [k, v] of Object.entries(r.state || {})) {
        const kind = r.kinds?.[k] ?? 'ref'
        // objetos "plain" também viram reactive para que v-model no template funcione
        ctx[k] = kind === 'ref' ? ref(clone(v)) : v && typeof v === 'object' ? reactive(clone(v) as object) : clone(v)
      }
      const keys = Object.keys(ctx)
      for (const [k, src] of Object.entries(r.fns || {})) {
        try {
          // eslint-disable-next-line no-new-func
          const fn = new Function(...keys, `"use strict"; return (${src})`)(...keys.map((x) => ctx[x]))
          ctx[k] =
            typeof fn === 'function'
              ? (...a: unknown[]) => {
                  try {
                    return fn(...a)
                  } catch {
                    return undefined
                  }
                }
              : fn
        } catch {
          ctx[k] = () => undefined
        }
      }
      return ctx
    },
  })
}

/** Template para stories só com args: <VX v-bind="args" /> com v-model funcional. */
export function argsTemplate(name: string, args: Record<string, unknown>, hasModel: boolean, slotText?: string) {
  const structured = playgroundSlots(name)
  if (structured) {
    return defineComponent({
      name: 'NovaArgsStory',
      setup() {
        const bound = reactive(clone(args))
        return () => {
          const C = resolveComponent(name)
          const p: Record<string, unknown> = { ...bound }
          if (hasModel) p['onUpdate:modelValue'] = (v: unknown) => { bound.modelValue = v }
          return wrapPlaygroundPreview(name, h(C, p, structured))
        }
      },
    })
  }
  const model = hasModel ? ' @update:model-value="(v) => (args.modelValue = v)"' : ''
  const inner = slotText ? `{{ slotText }}` : ''
  const tpl = inner ? `<${name} v-bind="args"${model}>${inner}</${name}>` : `<${name} v-bind="args"${model} />`
  return defineComponent({
    name: 'NovaArgsStory',
    template: tpl,
    setup() {
      return { args: reactive(clone(args)), slotText }
    },
  })
}

/** Substitui aliases no template para o nome real do componente. */
export function resolveAliases(r: StoryRender): StoryRender {
  let template = r.template
  for (const [alias, real] of Object.entries(r.aliases || {})) {
    template = template.replace(new RegExp(`(<\\/?)${alias}(?=[\\s>/])`, 'g'), `$1${real}`)
  }
  return { ...r, template, aliases: {} }
}
