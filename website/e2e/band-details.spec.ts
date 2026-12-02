import { expect, test } from '@playwright/test'

const viewports = [
  { name: 'mobile', width: 390, height: 844 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1440, height: 900 },
] as const

for (const viewport of viewports) {
  test(`band details renders at ${viewport.name}`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height })
    await page.goto('/packages/leiali-al-sham')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('فرقة ليالي الشام')
    await expect(page.getByRole('heading', { name: 'ثلاث تجارب، حكاية واحدة' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'اختر موعد الحجز' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'آراء العملاء' })).toBeVisible()

    const horizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    )
    expect(horizontalOverflow).toBe(false)
  })

  test(`band occasion step renders at ${viewport.name}`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height })
    await page.goto('/packages/leiali-al-sham/occasion')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('تفاصيل المناسبة')
    await expect(page.getByRole('heading', { name: 'موعد المناسبة' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'نوع المكان' })).toBeVisible()
    await expect(page.getByText('تفاصيل التكلفة')).toBeVisible()

    const horizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    )
    expect(horizontalOverflow).toBe(false)
  })
}
