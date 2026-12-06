// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { ApiBand, ApiBooking, ApiBookingPayment } from '@/shared/api'
import {
  formatBookingClockTime,
  formatBookingDate,
  formatBookingReference,
} from '@/shared/lib/booking'
import { i18n } from '@/shared/lib/i18n'
import { ReservationPaymentSuccessPage } from './reservation-payment-success-page'

const bookingState = vi.hoisted(() => ({
  data: null as ApiBooking | null,
  isError: false,
  isLoading: false,
}))

const paymentsState = vi.hoisted(() => ({
  data: [] as ApiBookingPayment[],
  isError: false,
  isLoading: false,
}))

const bandState = vi.hoisted(() => ({
  data: null as ApiBand | null,
}))

vi.mock('@/shared/hooks/use-booking-detail', () => ({
  useBookingDetail: () => bookingState,
}))

vi.mock('../hooks/use-reservation-payment', () => ({
  useBookingPayments: () => paymentsState,
}))

vi.mock('../hooks/use-booking-band', () => ({
  useBookingBand: () => bandState,
}))

const BOOKING_ID = 'f0c5cf0b-67f6-4f84-be13-8421e7af0fa3'

const booking: ApiBooking = {
  id: BOOKING_ID,
  userId: 'f6c3055d-619c-4369-b3a7-c954f468e152',
  bandId: 'cc05dfc3-5a86-44fe-99af-6ead4dcadb82',
  packageId: null,
  eventTypeId: '69294838-7a0a-43fe-acba-af2ee52203f2',
  status: 'confirmed',
  bookingType: 'custom',
  eventDate: '2027-04-10',
  startTime: '19:30:00',
  endTime: '21:30:00',
  guestCount: 200,
  durationMinutes: 120,
  venueType: 'wedding',
  venueAddress: 'دمشق - كفرسوسة',
  totalPrice: '1500.00',
  depositAmount: '450.00',
  specialRequest: null,
  extraSongRequest: null,
  createdAt: '2026-12-04T07:00:00.000Z',
  updatedAt: '2026-12-04T07:00:00.000Z',
}

const band: ApiBand = {
  id: 'cc05dfc3-5a86-44fe-99af-6ead4dcadb82',
  name: 'فرقة ليالي الشام',
  description: null,
  media: [{ mediaUrl: '/uploads/band.jpg', mediaType: 'image' }],
}

const paidDeposit: ApiBookingPayment = {
  id: 'payment-1',
  bookingId: BOOKING_ID,
  amount: '450.00',
  paymentType: 'deposit',
  status: 'paid',
  providerReference: 'mock-ref',
  paidAt: '2026-12-05T08:00:00.000Z',
  createdAt: '2026-12-05T08:00:00.000Z',
}

function renderPage(state?: { paymentMethod?: 'sham' | 'syriatel' }) {
  return render(
    <MemoryRouter
      initialEntries={[
        {
          pathname: `/reservations/${BOOKING_ID}/payment/success`,
          state,
        },
      ]}
    >
      <Routes>
        <Route
          path="/reservations/:bookingId/payment/success"
          element={<ReservationPaymentSuccessPage />}
        />
        <Route
          path="/reservations/:bookingId/payment"
          element={<div data-testid="payment-stub" />}
        />
      </Routes>
    </MemoryRouter>,
  )
}

describe('ReservationPaymentSuccessPage', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('ar')
    bookingState.data = booking
    bookingState.isError = false
    bookingState.isLoading = false
    paymentsState.data = [paidDeposit]
    paymentsState.isError = false
    paymentsState.isLoading = false
    bandState.data = band
  })

  it('shows the confirmation and the paid deposit summary', () => {
    renderPage()

    expect(
      screen.getByRole('heading', { level: 1, name: 'فرحتك صارت عالدقة!' }),
    ).toBeInTheDocument()
    expect(screen.getByText('تم تأكيد حجزك بنجاح')).toBeInTheDocument()
    expect(
      screen.getByText('خلّي التحضيرات علينا، وعيش تفاصيل فرحتك.'),
    ).toBeInTheDocument()

    expect(screen.getByText('رقم الحجز')).toBeInTheDocument()
    expect(
      screen.getByText(formatBookingReference(BOOKING_ID)),
    ).toBeInTheDocument()
    expect(screen.getByText('تم التأكيد')).toBeInTheDocument()

    expect(screen.getByText('فرقة ليالي الشام')).toBeInTheDocument()
    expect(screen.getByText('دمشق - كفرسوسة')).toBeInTheDocument()
    expect(
      screen.getByText(formatBookingDate('2027-04-10', 'ar-EG')),
    ).toBeInTheDocument()
    expect(
      screen.getByText(formatBookingClockTime('19:30:00', 'ar-EG')),
    ).toBeInTheDocument()

    expect(screen.getByText('$450')).toBeInTheDocument()
    expect(screen.getByText('العربون المدفوع بنجاح')).toBeInTheDocument()
    expect(screen.getByText('عبر شام كاش')).toBeInTheDocument()
    expect(screen.getByText('$1,050')).toBeInTheDocument()
    expect(
      screen.getByText('المبلغ المتبقي يوم المناسبة'),
    ).toBeInTheDocument()

    expect(screen.getByRole('link', { name: 'حجوزاتي' })).toHaveAttribute(
      'href',
      '/reservations',
    )
    expect(screen.getByRole('link', { name: 'الرئيسية' })).toHaveAttribute(
      'href',
      '/',
    )
  })

  it('shows the wallet used for the payment when provided', () => {
    renderPage({ paymentMethod: 'syriatel' })

    expect(screen.getByText('عبر سيرياتيل كاش')).toBeInTheDocument()
  })

  it('redirects back to payment when no deposit has been paid', async () => {
    paymentsState.data = []
    renderPage()

    expect(await screen.findByTestId('payment-stub')).toBeInTheDocument()
  })

  it('supports the English translation', async () => {
    await i18n.changeLanguage('en')
    renderPage()

    expect(
      screen.getByRole('heading', { level: 1, name: 'Your celebration is set!' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Confirmed')).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'My bookings' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument()
  })
})
