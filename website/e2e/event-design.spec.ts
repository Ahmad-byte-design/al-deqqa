import { expect, test, type Page } from '@playwright/test'

const viewports = [
  { name: 'mobile', width: 390, height: 844 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1440, height: 900 },
] as const

async function mockEventApi(page: Page) {
  await page.addInitScript(() => {
    localStorage.setItem(
      'aldeqqa.auth.session',
      JSON.stringify({
        accessToken: 'e2e-access-token',
        refreshToken: 'e2e-refresh-token',
        user: {
          id: 'user-1',
          fullName: 'Test User',
          phone: '+963900000000',
          role: 'user',
        },
      }),
    )
  })

  await page.route('**/api/v1/**', async (route) => {
    const request = route.request()
    const path = new URL(request.url()).pathname

    if (path.endsWith('/auth/me')) {
      await route.fulfill({
        json: {
          id: 'user-1',
          fullName: 'Test User',
          phone: '+963900000000',
          role: 'user',
        },
      })
      return
    }

    if (path.endsWith('/event-customization/themes')) {
      await route.fulfill({
        json: [{ id: 'theme-arab', name: 'Arab', styles: [] }],
      })
      return
    }

    if (path.endsWith('/event-types')) {
      await route.fulfill({
        json: [{ id: 'event-wedding', name: 'Wedding' }],
      })
      return
    }

    if (path.endsWith('/event-customization/performances')) {
      await route.fulfill({
        json: [{ id: 'performance-1', name: 'زفة شامية' }],
      })
      return
    }

    if (path.endsWith('/bands')) {
      await route.fulfill({
        json: [
          {
            id: 'band-1',
            name: 'فرقة الشام',
            description: 'فرقة موسيقية شامية',
            basePrice: '350',
            media: [],
            songs: [{ id: 'song-1', title: 'يا شام' }],
            addons: [{ id: 'addon-1', name: 'إضاءة مسرح', price: '50' }],
          },
        ],
      })
      return
    }

    if (path.endsWith('/bookings') && request.method() === 'POST') {
      await route.fulfill({ json: { id: 'booking-1' }, status: 201 })
      return
    }

    await route.abort()
  })
}

for (const viewport of viewports) {
  test(`event design stays usable without horizontal overflow at ${viewport.name}`, async ({
    page,
  }) => {
    await page.setViewportSize({
      width: viewport.width,
      height: viewport.height,
    })
    await mockEventApi(page)
    await page.goto('/events/new')

    await expect(
      page.getByRole('heading', { level: 1, name: 'صمم مناسبتك' }),
    ).toBeVisible()
    await page.getByRole('button', { name: 'زواج' }).click()
    await page.getByRole('button', { name: 'يلا نصمم برنامجك' }).click()
    await expect(
      page.getByRole('heading', { name: 'اختار الفرقة المناسبة' }),
    ).toBeVisible()

    await page.getByRole('button', { name: /فرقة الشام/ }).click()
    await page.getByRole('button', { name: /زفة شامية/ }).click()
    await page.getByRole('button', { name: 'متابعة' }).click()
    await expect(
      page.getByRole('heading', { name: 'مكان المناسبة' }),
    ).toBeVisible()

    const hasHorizontalOverflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth + 1,
    )
    expect(hasHorizontalOverflow).toBe(false)
  })
}

test('event design validates details and reaches the live booking confirmation', async ({
  page,
}) => {
  await mockEventApi(page)
  await page.goto('/events/new')
  await page.getByRole('button', { name: 'زواج' }).click()
  await page.getByRole('button', { name: 'يلا نصمم برنامجك' }).click()
  await page.getByRole('button', { name: /فرقة الشام/ }).click()
  await page.getByRole('button', { name: 'متابعة' }).click()

  await page.getByLabel('تاريخ المناسبة').fill('2027-05-21')
  await page.getByLabel('ساعة بداية المناسبة').fill('19:30')
  await page.getByLabel('عنوان المكان').fill('دمشق - المزة')
  await page.getByLabel('عدد الضيوف المتوقع').fill('120')
  await page.getByRole('button', { name: 'متابعة' }).click()
  await expect(
    page.getByRole('heading', { level: 1, name: 'مراجعة الحجز' }),
  ).toBeVisible()
  await page.getByRole('button', { name: 'إرسال طلب الحجز' }).click()
  await expect(
    page.getByRole('heading', { name: 'تم إرسال طلبك بنجاح!' }),
  ).toBeVisible()
})
