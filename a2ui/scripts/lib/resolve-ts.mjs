/**
 * Resolve interfaces `*.types.ts` da ui-nova em fragmentos de JSON Schema,
 * usando o TypeScript Compiler API. Somente LEITURA dos fontes.
 *
 * Regras de conversão (tipo TS → JSON Schema):
 *   string | number | boolean        → { type }
 *   uniões de literais               → { enum: [...] }
 *   T[] / Array<T>                   → { type: 'array', items }
 *   interface / objeto literal       → { type: 'object', properties, required, additionalProperties: false }
 *   Date                             → { type: 'string', format: 'date' }  (ISO 8601 no fio; o renderer converte)
 *   IconifyIcon                      → { $ref: '#/$defs/IconName' }       (nome do registry de ícones, nunca SVG)
 *   Record<K, V>                     → { type: 'object', additionalProperties: V }
 *   campo *icon (string/any/Iconify) → { $ref: '#/$defs/IconName' }
 *   props + index signature          → additionalProperties: true (ou o schema do valor)
 *   função / import() de outro tipo  → null (prop não serializável → fica fora do catálogo)
 */
import path from 'node:path'
import { createRequire } from 'node:module'

export function loadTypeScript(candidates) {
  for (const c of candidates) {
    try {
      return createRequire(path.join(c, 'package.json'))('typescript')
    } catch {
      // tenta o próximo candidato
    }
  }
  throw new Error('typescript não encontrado; defina TS_FROM=<dir com node_modules/typescript>')
}

export function createResolver(ts, typeFiles) {
  const program = ts.createProgram(typeFiles, {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    strict: true,
    skipLibCheck: true,
    noEmit: true,
  })
  const checker = program.getTypeChecker()

  function findPropsInterface(file, name) {
    const sf = program.getSourceFile(file)
    if (!sf) return null
    let found = null
    ts.forEachChild(sf, (n) => {
      if ((ts.isInterfaceDeclaration(n) || ts.isTypeAliasDeclaration(n)) && n.name.text === name) found = n
    })
    return found
  }

  function jsdoc(sym) {
    return ts.displayPartsToString(sym.getDocumentationComment(checker)).trim()
  }

  function isDeprecated(sym) {
    return sym.getJsDocTags().some((t) => t.name === 'deprecated')
  }

  /** Converte um ts.Type em JSON Schema (ou null se não serializável). */
  function toSchema(type, depth = 0) {
    if (depth > 6) return {}
    const F = ts.TypeFlags
    const name = type.aliasSymbol?.name || type.symbol?.name

    if (name === 'IconifyIcon') return { $ref: '#/$defs/IconName' }
    if (name === 'Date') return { type: 'string', format: 'date' }
    if (type.getCallSignatures().length) return null

    if (type.isUnion()) {
      const parts = type.types.filter((t) => !(t.flags & (F.Undefined | F.Null | F.Void)))
      const nullable = parts.length !== type.types.length && type.types.some((t) => t.flags & F.Null)
      // boolean aparece como true|false na união
      const boolLits = parts.filter((t) => t.flags & F.BooleanLiteral)
      const others = parts.filter((t) => !(t.flags & F.BooleanLiteral))
      const lits = others.filter((t) => t.isStringLiteral() || t.isNumberLiteral())
      if (lits.length === others.length && boolLits.length === 0 && lits.length) {
        return { enum: lits.map((t) => t.value) }
      }
      const variants = []
      if (boolLits.length) variants.push({ type: 'boolean' })
      if (lits.length && lits.length === others.length) variants.push({ enum: lits.map((t) => t.value) })
      else for (const t of others) {
        const s = toSchema(t, depth + 1)
        if (s === null) return null
        variants.push(s)
      }
      const uniq = dedupe(variants)
      const out = uniq.length === 1 ? uniq[0] : { anyOf: uniq }
      return nullable ? out : out
    }
    if (type.flags & F.String) return { type: 'string' }
    if (type.flags & F.Number) return { type: 'number' }
    if (type.flags & (F.Boolean | F.BooleanLiteral)) return { type: 'boolean' }
    if (type.isStringLiteral() || type.isNumberLiteral()) return { const: type.value }
    if (type.flags & (F.Any | F.Unknown)) return {}

    if (checker.isArrayType(type) || checker.isTupleType(type)) {
      const args = checker.getTypeArguments(type)
      if (checker.isTupleType(type)) {
        const items = args.map((a) => toSchema(a, depth + 1))
        if (items.some((i) => i === null)) return null
        return { type: 'array', prefixItems: items, minItems: items.length, maxItems: items.length }
      }
      const items = toSchema(args[0], depth + 1)
      return items === null ? null : { type: 'array', items }
    }

    if (type.flags & F.Object) {
      const idx = checker.getIndexInfosOfType(type)
      const props = checker.getPropertiesOfType(type)
      if (idx.length && !props.length) {
        const v = toSchema(idx[0].type, depth + 1)
        return v === null ? null : { type: 'object', additionalProperties: v }
      }
      const properties = {}
      const required = []
      for (const sym of props) {
        const decl = sym.valueDeclaration || sym.declarations?.[0]
        // props de tipos mapeados (Partial<Record<K, V>>) não têm declaração própria
        const t = decl ? checker.getTypeOfSymbolAtLocation(sym, decl) : checker.getTypeOfSymbol(sym)
        let s = toSchema(t, depth + 1)
        if (s === null) continue // campo não serializável (ex.: callback) fica de fora
        if (/icon$/i.test(sym.name) && isIconish(s)) s = { $ref: '#/$defs/IconName' }
        const d = jsdoc(sym)
        properties[sym.name] = d ? { ...s, description: d } : s
        if (!(sym.flags & ts.SymbolFlags.Optional)) required.push(sym.name)
      }
      // index signature junto com props nomeadas (ex.: VTableRow) → colunas livres permitidas
      let extra = false
      if (idx.length) {
        const v = toSchema(idx[0].type, depth + 1)
        extra = v === null || !Object.keys(v).length ? true : v
      }
      const o = { type: 'object', properties, additionalProperties: extra }
      if (required.length) o.required = required
      return o
    }
    return {}
  }

  /** Retorna { propName: { schema, description, deprecated, optional } } de `<Nome>Props`. */
  function propsOf(file, interfaceName) {
    const decl = findPropsInterface(file, interfaceName)
    if (!decl) return null
    const type = checker.getTypeAtLocation(decl.name)
    const out = {}
    for (const sym of checker.getPropertiesOfType(type)) {
      const d = sym.valueDeclaration || sym.declarations?.[0]
      const t = checker.getTypeOfSymbolAtLocation(sym, d)
      out[sym.name] = {
        schema: toSchema(t),
        description: jsdoc(sym),
        deprecated: isDeprecated(sym),
        optional: !!(sym.flags & ts.SymbolFlags.Optional),
      }
    }
    return out
  }

  return { propsOf }
}

/** string, any/unknown, IconifyIcon ou união deles → tratado como nome do registry de ícones. */
function isIconish(s) {
  if (!Object.keys(s).length || s.type === 'string' || s.$ref?.endsWith('IconName')) return true
  return !!s.anyOf?.every((x) => !Object.keys(x).length || x.type === 'string' || x.$ref?.endsWith('IconName'))
}

function dedupe(list) {
  const seen = new Set()
  return list.filter((s) => {
    const k = JSON.stringify(s)
    if (seen.has(k)) return false
    seen.add(k)
    return true
  })
}
