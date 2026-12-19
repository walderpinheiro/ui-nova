import { describe, expect, it } from 'vitest'
import { isDocOverlay } from './overlayStory'

describe('docs overlay stories', () => {
  it('segura dialog, drawer e paleta até o exemplo ser aberto', () => {
    expect(isDocOverlay('VDialog')).toBe(true)
    expect(isDocOverlay('VDrawer')).toBe(true)
    expect(isDocOverlay('VCommandPalette')).toBe(true)
    expect(isDocOverlay('VSelect')).toBe(false)
  })
})
