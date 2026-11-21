// VSwitch e2e (Playwright, browser real). Under vitest only the placeholder suite runs.
// Usa a story "Interactive" (v-model, motion expressive por padrão) no Storybook em :6006.
export {}

const isVitest = typeof process !== 'undefined' && Boolean(process.env.VITEST)

if (isVitest) {
  const { describe, it, expect } = await import('vitest')
  describe('VSwitch e2e (playwright only, skipped under vitest)', () => {
    it('placeholder', () => {
      expect(true).toBe(true)
    })
  })
} else {
  const { test, expect: pwExpect } = await import('@playwright/test')

  const STORY_URL = 'http://localhost:6006/iframe.html?id=form-vswitch--interactive&viewMode=story'

  const openStory = async (page: import('@playwright/test').Page) => {
    await page.goto(STORY_URL)
    await pwExpect(page.getByTestId('v-switch').first()).toBeVisible()
  }

  test('VSwitch click on track toggles on and off', async ({ page }) => {
    await openStory(page)
    const root = page.getByTestId('v-switch').first()
    const input = page.getByTestId('v-switch-input').first()
    const track = page.getByTestId('v-switch-track').first()
    await pwExpect(root).toHaveAttribute('data-state', 'off')
    await pwExpect(input).not.toBeChecked()

    await track.click()
    await pwExpect(root).toHaveAttribute('data-state', 'on')
    await pwExpect(input).toBeChecked()

    await track.click()
    await pwExpect(root).toHaveAttribute('data-state', 'off')
    await pwExpect(input).not.toBeChecked()
  })

  test('VSwitch drag of the thumb toggles on and back off', async ({ page }) => {
    await openStory(page)
    const root = page.getByTestId('v-switch').first()
    const input = page.getByTestId('v-switch-input').first()
    const thumb = page.getByTestId('v-switch-thumb').first()
    const track = page.getByTestId('v-switch-track').first()
    await pwExpect(root).toHaveAttribute('data-state', 'off')

    const thumbBox = await thumb.boundingBox()
    const trackBox = await track.boundingBox()
    if (!thumbBox || !trackBox) throw new Error('VSwitch thumb/track sem layout')
    const startX = thumbBox.x + thumbBox.width / 2
    const y = thumbBox.y + thumbBox.height / 2
    const travel = trackBox.width - thumbBox.width

    // Arrasta para a direita além de 35% do curso: deve ligar.
    await page.mouse.move(startX, y)
    await page.mouse.down()
    await page.mouse.move(startX + travel * 0.5, y, { steps: 8 })
    await page.mouse.move(startX + travel, y, { steps: 8 })
    await page.mouse.up()
    await pwExpect(root).toHaveAttribute('data-state', 'on')
    await pwExpect(input).toBeChecked()

    // Arrasta de volta para a esquerda: deve desligar.
    const onThumb = await thumb.boundingBox()
    if (!onThumb) throw new Error('VSwitch thumb sem layout após drag')
    const onX = onThumb.x + onThumb.width / 2
    await page.mouse.move(onX, y)
    await page.mouse.down()
    await page.mouse.move(onX - travel * 0.5, y, { steps: 8 })
    await page.mouse.move(onX - travel, y, { steps: 8 })
    await page.mouse.up()
    await pwExpect(root).toHaveAttribute('data-state', 'off')
    await pwExpect(input).not.toBeChecked()
  })

  test('VSwitch short drag below threshold does not toggle', async ({ page }) => {
    await openStory(page)
    const root = page.getByTestId('v-switch').first()
    const thumb = page.getByTestId('v-switch-thumb').first()
    const thumbBox = await thumb.boundingBox()
    if (!thumbBox) throw new Error('VSwitch thumb sem layout')
    const x = thumbBox.x + thumbBox.width / 2
    const y = thumbBox.y + thumbBox.height / 2

    await page.mouse.move(x, y)
    await page.mouse.down()
    await page.mouse.move(x + 3, y, { steps: 3 })
    await page.mouse.up()
    await pwExpect(root).toHaveAttribute('data-state', 'off')
  })
}
