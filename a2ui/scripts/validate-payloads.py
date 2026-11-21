#!/usr/bin/env python3
"""
Valida o catálogo e os payloads de exemplo contra os schemas OFICIAIS A2UI v1.0.

  python3 scripts/validate-payloads.py [examples/*.json ...]

Requer `jsonschema>=4.18` e `regex` (pip install jsonschema regex). Se não estiver instalado
globalmente, aponte JSONSCHEMA_PATH para um diretório com o pacote.

O que é verificado
  1. catalog/ui-nova.catalog.schema.json  → catalog_definition.json (formato de catálogo v1.0)
  2. *.a2ui.json  (lista agente→renderer) → agent_to_renderer.json, com `catalog.json` = nosso catálogo
     + cada componente contra a sua definição (erros legíveis)
     + semântica: catalogId, ids únicos, `root`, referências de filhos, allowedParents/allowedChildren,
       paths absolutos existentes no data model, componentes órfãos (aviso)
  3. *.eventos.json (lista renderer→agente) → renderer_to_agent.json

O renderer faz a mesma validação em runtime (via @a2ui/web_core); este script roda no CI, antes do pacote.
"""
import copy
import glob
import json
import os
import sys

if os.environ.get("JSONSCHEMA_PATH"):
    sys.path.insert(0, os.environ["JSONSCHEMA_PATH"])

from jsonschema import Draft202012Validator  # noqa: E402
from jsonschema.exceptions import best_match  # noqa: E402
import jsonschema._keywords as _kw  # noqa: E402

# A spec usa classes Unicode (\\p{L}, UAX #31) que o `re` do Python não entende → módulo `regex`.
try:
    import regex as _regex  # noqa: E402

    import jsonschema._utils as _ut  # noqa: E402

    _kw.re = _ut.re = _regex
except ImportError:
    sys.exit("instale também o pacote `regex` (pip install regex): a spec usa padrões \\p{...}")
from referencing import Registry, Resource  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SPEC = os.path.join(ROOT, "catalog", "vendor", "a2ui-v1_0")
BASE = "https://a2ui.org/specification/v1_0/"


def load(p):
    with open(p, encoding="utf-8") as f:
        return json.load(f)


catalog = load(os.path.join(ROOT, "catalog", "ui-nova.catalog.schema.json"))
spec = {n: load(os.path.join(SPEC, f"{n}.json")) for n in ("common_types", "agent_to_renderer", "renderer_to_agent", "catalog_definition")}

# O catálogo é registrado como `catalog.json` relativo à spec (é assim que agent_to_renderer o referencia).
# Sem `$id` próprio, `common_types.json#...` resolve para a cópia oficial.
cat_as_spec = copy.deepcopy(catalog)
cat_as_spec.pop("$id", None)
registry = Registry().with_resources(
    [(BASE + f"{n}.json", Resource.from_contents(s)) for n, s in spec.items()]
    + [(BASE + "catalog.json", Resource.from_contents(cat_as_spec))]
)


def validator(schema):
    return Draft202012Validator(schema, registry=registry, format_checker=Draft202012Validator.FORMAT_CHECKER)


errors, warnings = [], []


def err(where, msg):
    errors.append(f"✗ {where}: {msg}")


def warn(where, msg):
    warnings.append(f"! {where}: {msg}")


def report_schema(where, v, inst):
    errs = list(v.iter_errors(inst))
    if not errs:
        return
    # um erro por raiz de falha, escolhendo o ramo mais relevante de oneOf/anyOf
    by_path = {}
    for e in errs:
        by_path.setdefault(tuple(e.absolute_path), []).append(e)
    for path, group in sorted(by_path.items(), key=lambda kv: [str(p) for p in kv[0]]):
        e = best_match(group)
        full = "/".join(str(p) for p in e.absolute_path) or "(raiz)"
        err(where, f"{full}: {e.message[:300]}")


# ---------------------------------------------------------------- 1. catálogo
report_schema("catálogo", validator({"$ref": BASE + "catalog_definition.json"}), catalog)

msg_v = validator({"$ref": BASE + "agent_to_renderer.json"})
evt_v = validator({"$ref": BASE + "renderer_to_agent.json"})
comp_v = {}


def component_validator(name):
    if name not in comp_v:
        comp_v[name] = validator({
            "unevaluatedProperties": False,  # props desconhecidas = erro (o envelope oficial faz o mesmo)
            "allOf": [
                {"$ref": BASE + "common_types.json#/$defs/ComponentCommon"},
                {"$ref": BASE + f"catalog.json#/components/{name}"},
            ]
        })
    return comp_v[name]


def own_props(name):
    d = catalog["components"][name]
    props = dict(d.get("properties", {}))
    for part in d.get("allOf", []):
        props.update(part.get("properties", {}))
    return props


def refs_of(prop_schema):
    """Retorna 'child' | 'childList' | 'tabs' | None conforme o schema da prop."""
    if prop_schema.get("$ref", "").endswith("/ChildList"):
        return "childList"
    if prop_schema.get("$ref", "").endswith("/Child"):
        return "child"
    items = prop_schema.get("items", {}) if prop_schema.get("type") == "array" else {}
    if items.get("properties", {}).get("child", {}).get("$ref", "").endswith("/Child"):
        return "tabs"
    return None


def child_ids(name, comp):
    out = []
    for k, ps in own_props(name).items():
        if k not in comp:
            continue
        kind, v = refs_of(ps), comp[k]
        if kind == "child" and isinstance(v, str):
            out.append(v)
        elif kind == "childList":
            if isinstance(v, list):
                out += v
            elif isinstance(v, dict) and "componentId" in v:
                out.append(v["componentId"])
        elif kind == "tabs" and isinstance(v, list):
            out += [t.get("child") for t in v if isinstance(t, dict) and t.get("child")]
    return out


def pointer_get(doc, ptr):
    if ptr in ("", "/"):
        return True, doc
    cur = doc
    for raw in ptr.lstrip("/").split("/"):
        tok = raw.replace("~1", "/").replace("~0", "~")
        if isinstance(cur, dict) and tok in cur:
            cur = cur[tok]
        elif isinstance(cur, list) and tok.isdigit() and int(tok) < len(cur):
            cur = cur[int(tok)]
        else:
            return False, None
    return True, cur


def pointer_set(doc, ptr, value):
    if ptr in ("", "/"):
        return value
    parts = [p.replace("~1", "/").replace("~0", "~") for p in ptr.lstrip("/").split("/")]
    cur = doc
    for p in parts[:-1]:
        cur = cur.setdefault(p, {}) if isinstance(cur, dict) else cur[int(p)]
    if value is None:
        cur.pop(parts[-1], None) if isinstance(cur, dict) else None
    elif isinstance(cur, list):
        cur[int(parts[-1])] = value
    else:
        cur[parts[-1]] = value
    return doc


def walk_paths(node, acc, templated=False):
    """Coleta @path absolutos (fora de templates relativos)."""
    if isinstance(node, dict):
        if "@path" in node and isinstance(node["@path"], str):
            acc.append(node["@path"])
        for v in node.values():
            walk_paths(v, acc, templated)
    elif isinstance(node, list):
        for v in node:
            walk_paths(v, acc, templated)


def check_stream(fname, messages):
    surfaces = {}
    for i, m in enumerate(messages):
        where = f"{fname}[{i}]"
        report_schema(where, msg_v, m)
        if "createSurface" in m:
            cs = m["createSurface"]
            if cs.get("catalogId") != catalog["catalogId"]:
                err(where, f"catalogId {cs.get('catalogId')!r} ≠ {catalog['catalogId']!r}")
            surfaces[cs["surfaceId"]] = {"comps": {}, "data": copy.deepcopy(cs.get("dataModel", {}))}
            comps = cs.get("components", [])
        elif "updateComponents" in m:
            comps = m["updateComponents"].get("components", [])
            sid = m["updateComponents"]["surfaceId"]
        elif "updateDataModel" in m:
            u = m["updateDataModel"]
            s = surfaces.get(u["surfaceId"])
            if s is None:
                err(where, f"surface {u['surfaceId']!r} não existe")
            else:
                s["data"] = pointer_set(s["data"], u.get("path", "/"), u.get("value"))
            continue
        else:
            continue
        sid = m.get("createSurface", m.get("updateComponents", {})).get("surfaceId")
        s = surfaces.get(sid)
        if s is None:
            err(where, f"surface {sid!r} não existe")
            continue
        seen = set()
        for c in comps:
            cid, name = c.get("id"), c.get("component")
            if cid in seen:
                err(where, f"id duplicado na mesma mensagem: {cid}")
            seen.add(cid)
            # v1.0: ids de componente são identificadores UAX #31 (sem hífen); o @a2ui/web_core rejeita os outros
            if not isinstance(cid, str) or not _regex.fullmatch(r"[\p{XID_Start}_][\p{XID_Continue}]*", cid):
                err(where, f"id {cid!r} não é um identificador UAX #31 (use letras, dígitos e _)")
            if name not in catalog["components"]:
                err(where, f"{cid}: componente {name!r} não está no catálogo")
                continue
            report_schema(f"{where} #{cid} ({name})", component_validator(name), c)
            s["comps"][cid] = c

    # semântica no estado final de cada surface
    for sid, s in surfaces.items():
        where = f"{fname} surface {sid}"
        comps = s["comps"]
        if "root" not in comps:
            err(where, "falta o componente com id 'root'")
        parents = {}
        for cid, c in comps.items():
            for ch in child_ids(c["component"], c):
                if ch not in comps:
                    err(where, f"{cid} referencia filho inexistente {ch!r}")
                    continue
                parents.setdefault(ch, []).append(cid)
                allowed = catalog["components"][comps[ch]["component"]].get("allowedParents")
                if allowed and c["component"] not in allowed:
                    err(where, f"{ch} ({comps[ch]['component']}) só pode ter pai {allowed}, não {c['component']}")
                allowed_ch = catalog["components"][c["component"]].get("allowedChildren")
                if allowed_ch and comps[ch]["component"] not in allowed_ch:
                    err(where, f"{c['component']} só aceita filhos {allowed_ch}, não {comps[ch]['component']}")
        for cid in comps:
            if cid != "root" and cid not in parents:
                warn(where, f"componente órfão (nunca referenciado): {cid}")
        # paths absolutos fora de templates
        templates = {c[k]["componentId"] for c in comps.values() for k in c
                     if isinstance(c[k], dict) and "componentId" in c[k] and "path" in c[k]}
        templated = set()
        stack = list(templates)
        while stack:
            t = stack.pop()
            if t in templated or t not in comps:
                continue
            templated.add(t)
            stack += child_ids(comps[t]["component"], comps[t])
        for cid, c in comps.items():
            acc = []
            walk_paths(c, acc)
            for p in acc:
                if not p.startswith("/"):
                    if cid not in templated:
                        err(where, f"{cid}: path relativo {p!r} fora de template")
                    continue
                ok, _ = pointer_get(s["data"], p)
                if not ok:
                    warn(where, f"{cid}: {p} ainda não existe no data model (será criado na escrita)")


def main(argv):
    files = argv or sorted(glob.glob(os.path.join(ROOT, "examples", "*.json")))
    for f in files:
        rel = os.path.relpath(f, ROOT)
        data = load(f)
        if not isinstance(data, list):
            err(rel, "esperado um array de mensagens")
            continue
        if f.endswith(".eventos.json"):
            for i, m in enumerate(data):
                report_schema(f"{rel}[{i}]", evt_v, m)
        else:
            check_stream(rel, data)
    for w in warnings:
        print(w)
    for e in errors:
        print(e)
    n = len(files)
    if errors:
        print(f"\n{len(errors)} erro(s) em {n} arquivo(s) + catálogo")
        return 1
    print(f"✓ catálogo válido contra catalog_definition.json v1.0; {n} arquivo(s) de exemplo válidos ({len(warnings)} aviso(s))")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
