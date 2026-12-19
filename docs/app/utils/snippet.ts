import { dateLiteral, isTaggedDate, tagDates } from '~/utils/dates'

const kebab = (s: string) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()

function jsLiteral(v: unknown, indent = ''): string {
  if (v instanceof Date || isTaggedDate(v)) return dateLiteral(v)
  if (typeof v === 'string') return `'${v.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`
  if (v === null || typeof v !== 'object') return String(v)
  const next = indent + '  '
  if (Array.isArray(v)) {
    if (!v.length) return '[]'
    const items = v.map((x) => jsLiteral(x, next))
    const flat = `[${items.join(', ')}]`
    return flat.length < 60 ? flat : `[\n${items.map((x) => next + x).join(',\n')},\n${indent}]`
  }
  const entries = Object.entries(v as Record<string, unknown>).map(
    ([k, x]) => `${/^[A-Za-z_$][\w$]*$/.test(k) ? k : `'${k}'`}: ${jsLiteral(x, next)}`,
  )
  if (!entries.length) return '{}'
  const flat = `{ ${entries.join(', ')} }`
  return flat.length < 60 ? flat : `{\n${entries.map((x) => next + x).join(',\n')},\n${indent}}`
}

/**
 * Gera um SFC de exemplo refletindo os valores atuais do playground.
 * Só inclui props diferentes do default.
 */
export function buildSnippet(opts: {
  name: string
  values: Record<string, unknown>
  defaults: Record<string, unknown>
  hasModel: boolean
  slotText?: string
}) {
  const { name, values, defaults, hasModel, slotText } = opts
  const attrs: string[] = []
  const consts: string[] = []
  let modelDecl = ''
  for (const [k, v] of Object.entries(values)) {
    if (v === undefined || v === '' || v === null) continue
    if (k === 'modelValue' && hasModel) {
      modelDecl = `const value = ref(${jsLiteral(v)})`
      continue
    }
    if (JSON.stringify(tagDates(v)) === JSON.stringify(tagDates(defaults[k]))) continue
    const attr = kebab(k)
    if (typeof v === 'string') attrs.push(`${attr}="${v.replace(/"/g, '&quot;')}"`)
    else if (v === true) attrs.push(attr)
    else if (typeof v === 'object') {
      consts.push(`const ${k} = ${jsLiteral(v)}`)
      attrs.push(`:${attr}="${k}"`)
    } else attrs.push(`:${attr}="${String(v)}"`)
  }
  if (hasModel) attrs.unshift('v-model="value"')
  const inline = `<${name}${attrs.length ? ' ' + attrs.join(' ') : ''}`
  const multi = inline.length > 72
  const open = multi ? `<${name}\n${attrs.map((a) => '    ' + a).join('\n')}\n  ` : inline
  const tag = slotText ? `${open}>${multi ? '\n    ' : ''}${slotText}${multi ? '\n  ' : ''}</${name}>` : `${open}${multi ? '' : ' '}/>`
  const script = [`import { ${name} } from 'vueui-nova-kit'`]
  if (modelDecl) script.unshift(`import { ref } from 'vue'`)
  const body = [modelDecl, ...consts].filter(Boolean)
  return `<script setup lang="ts">\n${script.join('\n')}\n${body.length ? '\n' + body.join('\n') + '\n' : ''}</script>\n\n<template>\n  ${tag}\n</template>\n`
}
