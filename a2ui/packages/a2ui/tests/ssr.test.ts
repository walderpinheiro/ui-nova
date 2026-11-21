// @vitest-environment node
/** SSR: cada amostra da galeria (todos os componentes do catálogo) renderiza no servidor, sem window. */
import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { A2uiSurface, createA2uiRuntime } from '../src'
import { GALLERY } from './helpers'

describe('SSR', () => {
  it('ambiente sem DOM', () => expect(typeof window).toBe('undefined'))
  it.each(GALLERY.map((m) => [m.createSurface.surfaceId, m] as const))('%s', async (_id, msg) => {
    const errors: any[] = []
    const rt = createA2uiRuntime({ allowSensitive: true, onError: (e) => errors.push(e) })
    rt.process(msg)
    const html = await renderToString(createSSRApp({ render: () => h(A2uiSurface, { runtime: rt }) }))
    expect(html).toContain('a2-surface')
    expect(errors).toEqual([])
  })
})
