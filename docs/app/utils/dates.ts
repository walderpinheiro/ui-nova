/**
 * Datas nos exemplos gerados.
 * O JSON não guarda `Date`: o gerador (scripts/gen-meta.mjs) grava `{ $date: 'AAAA-MM-DDTHH:mm:ss' }`
 * em hora local, e aqui o valor volta a ser `Date` antes de chegar ao componente. Sem fuso no texto,
 * meia-noite continua meia-noite para quem abre a página em qualquer fuso.
 */
type Tagged = { $date: string }

const isTagged = (v: unknown): v is Tagged =>
  !!v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v as object).length === 1 && typeof (v as Tagged).$date === 'string'

const pad = (n: number) => String(n).padStart(2, '0')

/** `Date` em texto local, sem fuso: 2024-04-01T00:00:00. */
export function localIso(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
}

/** Cópia profunda de dados de exemplo: `{ $date }` vira `Date`, e `Date` continua `Date`. */
export function cloneData<T>(v: T): T {
  if (v instanceof Date) return new Date(v.getTime()) as T
  if (Array.isArray(v)) return v.map((x) => cloneData(x)) as T
  if (v && typeof v === 'object') {
    if (isTagged(v)) return new Date(v.$date) as T
    const out: Record<string, unknown> = {}
    for (const [k, x] of Object.entries(v as Record<string, unknown>)) if (x !== undefined && typeof x !== 'function') out[k] = cloneData(x)
    return out as T
  }
  return v
}

/** O caminho de volta, para mostrar ou editar como JSON: `Date` vira `{ $date }`. */
export function tagDates(v: unknown): unknown {
  if (v instanceof Date) return { $date: localIso(v) }
  if (Array.isArray(v)) return v.map(tagDates)
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v as Record<string, unknown>).map(([k, x]) => [k, tagDates(x)]))
  return v
}

/** Como a data aparece no código de exemplo. */
export const dateLiteral = (v: Date | Tagged): string => `new Date('${v instanceof Date ? localIso(v) : v.$date}')`
export { isTagged as isTaggedDate }
