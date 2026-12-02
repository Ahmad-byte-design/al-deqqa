// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { beforeEach, describe, expect, it } from 'vitest'
import { i18n } from '@/shared/lib/i18n'
import { ReservationsPage } from './reservations-page'

function renderPage() {
  return render(
    <MemoryRouter>
      <ReservationsPage />
    </MemoryRouter>,
  )
}

function getCard(bandName: string): HTMLElement {
  const card = screen.getByRole('heading', { name: bandName }).closest('article')
  if (!(card instanceof HTMLElement)) {
    throw new Error(`Could not find the ${bandName} reservation card`)
  }

  return card
}

describe('ReservationsPage', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('ar')
  })

  it('renders the bookings header, tabs, and all reservation cards', () => {
    renderPage()

    expect(
      screen.getByRole('heading', { level: 1, name: 'حجوزاتي' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText('تابع طلباتك وأكمل حجز لحظاتك المميزة'),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'الكل' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(
      screen.getByRole('heading', { name: 'فرقة ليالي الشام' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'فرقة إيقاع لاتينو' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'فرق دان' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'فرقة نغم' })).toBeInTheDocument()
  })

  it('filters reservations by status', async () => {
    const user = userEvent.setup()
    renderPage()

    await user.click(screen.getByRole('button', { name: 'قيد المعالجة' }))

    expect(
      screen.getByRole('heading', { name: 'فرقة إيقاع لاتينو' }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { name: 'فرقة ليالي الشام' }),
    ).not.toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { name: 'فرقة نغم' }),
    ).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'ملغى' }))

    expect(screen.getByRole('heading', { name: 'فرق دان' })).toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { name: 'فرقة إيقاع لاتينو' }),
    ).not.toBeInTheDocument()
  })

  it('shows the cancellation reason and the disabled processing confirmation', async () => {
    const user = userEvent.setup()
    renderPage()

    const cancelledCard = getCard('فرق دان')
    expect(
      within(cancelledCard).getByText('تم إلغاء الطلب بناءً على رغبتك'),
    ).toBeInTheDocument()
    expect(within(cancelledCard).getByText(/تغيير الموعد/)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'قيد المعالجة' }))
    const processingCard = getCard('فرقة إيقاع لاتينو')
    expect(
      within(processingCard).getByRole('button', { name: 'تأكيد الحجز' }),
    ).toBeDisabled()
  })

  it('reports booking actions as a missing integration instead of mutating status', async () => {
    const user = userEvent.setup()
    renderPage()

    const card = getCard('فرقة ليالي الشام')
    await user.click(within(card).getByRole('button', { name: 'تأكيد الحجز' }))

    expect(within(card).getByRole('status')).toHaveTextContent(
      'تأكيد الحجز غير متصل بخدمة الحجوزات بعد.',
    )
    expect(within(card).getByText('بانتظار تأكيدك')).toBeInTheDocument()
  })

  it('expands booking details with the reference and deposit split', async () => {
    const user = userEvent.setup()
    renderPage()

    const card = getCard('فرقة ليالي الشام')
    await user.click(
      within(card).getByRole('button', { name: 'فتح تفاصيل الحجز' }),
    )

    expect(within(card).getByText('DL-2041')).toBeInTheDocument()
    expect(within(card).getByText('$64')).toBeInTheDocument()
    expect(within(card).getByText('$256')).toBeInTheDocument()
  })

  it('supports the English translation', async () => {
    await i18n.changeLanguage('en')
    renderPage()

    expect(
      screen.getByRole('heading', { level: 1, name: 'My bookings' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Leiali Al-Sham' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'All' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(
      screen.getByText('Your request was approved. Pay the deposit to secure your booking.'),
    ).toBeInTheDocument()
  })
})
