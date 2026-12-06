// @vitest-environment jsdom
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { ApiBand, ApiBooking, ApiBookingPayment } from '@/shared/api'
import { i18n } from '@/shared/lib/i18n'
import { ReservationPaymentPage } from './reservation-payment-page'

const createPaymentMutateAsync = vi.fn()

const bookingState = vi.hoisted(() => ({
  data: null as ApiBooking | null,
  isError: false,
  isLoading: false,
}))

const paymentsState = vi.hoisted(() => ({
  data: [] as ApiBookingPayment[],
}))

const bandState = vi.hoisted(() => ({
  data: null as ApiBand | null,
}))

vi.mock('@/shared/hooks/use-booking-detail', () => ({
  useBookingDetail: () => bookingState,
}))

vi.mock('../hooks/use-reservation-payment', () => ({
  useBookingPayments: () => paymentsState,
  useCreatePaymentMutation: () => ({
    isPending: false,
    mutateAsync: createPaymentMutateAsync,
  }),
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

function renderPage() {
  return render(
    <MemoryRouter initialEntries={[`/reservations/${BOOKING_ID}/payment`]}>
      <Routes>
        <Route
          path="/reservations/:bookingId/payment"
          element={<ReservationPaymentPage />}
        />
        <Route
          path="/reservations/:bookingId/payment/success"
          element={<div data-testid="payment-success-stub" />}
        />
      </Routes>
    </MemoryRouter>,
  )
}

describe('ReservationPaymentPage', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('ar')
    bookingState.data = booking
    bookingState.isError = false
    bookingState.isLoading = false
    paymentsState.data = []
    bandState.data = band
    createPaymentMutateAsync.mockReset()
    createPaymentMutateAsync.mockResolvedValue(paidDeposit)
  })

  it('renders the payment method, deposit and booking summary', () => {
    renderPage()

    expect(
      screen.getByRole('heading', { level: 1, name: 'تأكيد الحجز والدفع' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText('اختر طريقة الدفع المناسبة لإتمام دفع العربون'),
    ).toBeInTheDocument()

    expect(screen.getByRole('radio', { name: /شام كاش/ })).toHaveAttribute(
      'aria-checked',
      'true',
    )
    expect(
      screen.getByRole('radio', { name: /سيرياتيل كاش/ }),
    ).toHaveAttribute('aria-checked', 'false')

    expect(screen.getAllByText('$450')).toHaveLength(2)
    expect(screen.getAllByText('$1,500')).toHaveLength(2)
    expect(screen.getByText('فرقة ليالي الشام')).toBeInTheDocument()
    expect(screen.getByText('دمشق - كفرسوسة')).toBeInTheDocument()

    expect(
      screen.getByRole('button', { name: 'متابعة الدفع' }),
    ).toBeDisabled()
  })

  it('requires the terms checkbox before submitting the deposit', async () => {
    const user = userEvent.setup()
    renderPage()

    await user.click(
      screen.getByRole('radio', { name: /سيرياتيل كاش/ }),
    )
    expect(
      screen.getByRole('radio', { name: /سيرياتيل كاش/ }),
    ).toHaveAttribute('aria-checked', 'true')

    await user.click(
      screen.getByRole('checkbox', {
        name: 'اوافق على شروط الحجز و الالغاء',
      }),
    )

    const submit = screen.getByRole('button', { name: 'متابعة الدفع' })
    expect(submit).toBeEnabled()

    await user.click(submit)

    await waitFor(() => {
      expect(createPaymentMutateAsync).toHaveBeenCalledWith('deposit')
    })
    expect(await screen.findByTestId('payment-success-stub')).toBeInTheDocument()
  })

  it('blocks payment until the booking is confirmed', () => {
    bookingState.data = { ...booking, status: 'pending' }
    renderPage()

    expect(
      screen.getByRole('heading', {
        name: 'الدفع غير متاح لهذا الحجز',
      }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'متابعة الدفع' }),
    ).not.toBeInTheDocument()
  })

  it('redirects to the success page when a deposit payment exists', async () => {
    paymentsState.data = [paidDeposit]
    renderPage()

    expect(await screen.findByTestId('payment-success-stub')).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'متابعة الدفع' }),
    ).not.toBeInTheDocument()
  })

  it('supports the English translation', async () => {
    await i18n.changeLanguage('en')
    renderPage()

    expect(
      screen.getByRole('heading', { level: 1, name: 'Confirm booking and pay' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: /Sham Cash/ })).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Continue to payment' }),
    ).toBeDisabled()
  })
})
