// VSnapGrid e2e (Playwright). See VSection.e2e.spec.ts for harness notes.
export { }
const isVitest = typeof process !== 'undefined' && !!process.env.VITEST

if (isVitest) {
  const { describe, it, expect } = await import('vitest')
  describe('VSnapGrid e2e (playwright only)', () => {
    it('placeholder', () => expect(true).toBe(true))
  })
} else {
  const { test, expect: pwExpect } = await import('@playwright/test')

  test('VSnapGrid renders snap canvas', async ({ page }) => {
    await page.goto('http://localhost:8321/VSnapGrid.html')
    await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready === true)
    const grid = page.getByTestId('v-snap-grid').first()
    await pwExpect(grid).toBeVisible()
    await pwExpect(grid).toHaveCSS('display', 'grid')
  })
}
