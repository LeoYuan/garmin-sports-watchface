import { test, expect } from '@playwright/test'

test('clicking chart content selects without moving widget and dragging handle changes layout', async ({ page }) => {
  await page.goto('/dashboards/dashboard-001')
  await expect(page.getByText('添加图表')).toBeVisible()

  await page.getByRole('button', { name: '折线图' }).click()
  await page.getByRole('button', { name: '柱状图' }).click()

  const widgets = page.locator('[data-grid]')
  const firstWidget = widgets.nth(0)
  const secondWidget = widgets.nth(1)
  const content = firstWidget.locator('canvas').first()
  const handle = firstWidget.locator('.widget-drag-handle').first()

  await expect(firstWidget).toBeVisible()
  await expect(secondWidget).toBeVisible()
  await expect(content).toBeVisible()

  const beforeClick = await firstWidget.boundingBox()
  if (!beforeClick) throw new Error('widget bounding box missing before click')

  await content.click({ position: { x: 40, y: 40 } })

  const afterClick = await firstWidget.boundingBox()
  if (!afterClick) throw new Error('widget bounding box missing after click')

  expect(Math.round(afterClick.x)).toBe(Math.round(beforeClick.x))
  expect(Math.round(afterClick.y)).toBe(Math.round(beforeClick.y))

  const handleBox = await handle.boundingBox()
  if (!handleBox) throw new Error('drag handle bounding box missing')

  await page.mouse.move(handleBox.x + handleBox.width / 2, handleBox.y + handleBox.height / 2)
  await page.mouse.down()
  await page.mouse.move(handleBox.x + handleBox.width + 300, handleBox.y + handleBox.height / 2, { steps: 20 })
  await page.mouse.up()

  await expect
    .poll(async () => {
      const html = await firstWidget.getAttribute('data-grid')
      return html ?? ''
    })
    .not.toContain('"x":0')
})
