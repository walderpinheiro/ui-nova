# Suítes de conformance oficiais do A2UI

Cópia sem alterações de `conformance/core/{adapter_conformance,actions,accessibility}.yaml` do repositório
[a2ui-project/a2ui](https://github.com/a2ui-project/a2ui), commit `3ed9601` (2026-11-13), Apache-2.0
(ver `LICENSE.a2ui`). O runner é `tests/conformance.test.ts`. Casos que dependem de algo que este renderer
faz de outro jeito por decisão de design ficam em `UNSUPPORTED`, cada um com o motivo, e o runner falha se
uma entrada de `UNSUPPORTED` deixar de corresponder a algum caso.
