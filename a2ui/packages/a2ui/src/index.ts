/**
 * @vueui-nova/a2ui — renderer A2UI v1.0 para a ui-nova (vueui-nova-kit).
 * O agente envia mensagens A2UI (createSurface, updateComponents, updateDataModel, deleteSurface);
 * o runtime mantém o estado e <A2uiSurface> renderiza com os componentes V* da lib.
 */
export * from './runtime'
/** Para registrar funções do host (`hostFunctions`). */
export { createFunctionImplementation } from '@a2ui/web_core/v1_0'
export { renderSurface, toWire } from './render'
export { A2uiSurface, A2uiSurfaces } from './A2uiSurface'
export { inlineMd } from './md'
import runtimeCatalog from './generated/runtime-catalog.json'
/** metadados compactos do catálogo usados pelo renderer (componente V*, binding, eventos, slots) */
export const runtimeCatalogMeta = runtimeCatalog
