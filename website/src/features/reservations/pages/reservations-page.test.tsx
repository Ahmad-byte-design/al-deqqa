// @vitest-environment jsdom
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { i18n } from '@/shared/lib/i18n'
import { ReservationsPage } from './reservations-page'
import type { Reservation } from '../data/reservations-content'

const cancelMutateAsync = vi.fn()
const reservationsState = vi.hoisted(() => ({
  data: [] as Reservation[],
  isLoading: false,
}))

vi.mock('../hooks/use-reservations', () => ({
  useReservations: () => ({
    data: reservationsState.data,
    isLoading: reservationsState.isLoading,
  }),
  useCancelReservationMutation: () => ({
    mutateAsync: cancelMutateAsync,
    isPending: false,
  }),
}))

const sampleReservations: Reservation[] = [
  {
    id: 'leiali',
    bandNameKey: 'reservations.bands.leiali',
    status: 'awaitingConfirmation',
    locationKey: 'reservations.locations.rifDimashq',
    timeKey: 'reservations.times.730pm',
    dateKey: 'reservations.dates.tueFeb17',
    price: 320,
    reference: 'DL-2041',
    image: {
      src: '/images/home/bands/leiali-al-sham.png',
      altKey: 'reservations.images.leiali',
      width: 1672,
      height: 941,
    },
  },
  {
    id: 'latino',
    bandNameKey: 'reservations.bands.latino',
    status: 'processing',
    locationKey: 'reservations.locations.damascusHotel',
    timeKey: 'reservations.times.830pm',
    dateKey: 'reservations.dates.thuMay7',
    price: 390,
    reference: 'DL-2038',
    image: {
      src: '/images/home/bands/istanbul.png',
      altKey: 'reservations.images.latino',
      width: 1672,
      height: 941,
    },
  },
  {
    id: 'dan',
    bandNameKey: 'reservations.bands.dan',
    status: 'cancelled',
    locationKey: 'reservations.locations.rifDimashq',
    timeKey: 'reservations.times.730pm',
    dateKey: 'reservations.dates.tueFeb17',
    price: 320,
    reference: 'DL-2033',
    reasonKey: 'reservations.reasons.scheduleChange',
    image: {
      src: '/images/packages/band-daqqa-wa-farha.png',
      altKey: 'reservations.images.dan',
      width: 1536,
      height: 1024,
    },
  },
  {
    id: 'nagham',
    bandNameKey: 'reservations.bands.nagham',
    status: 'confirmed',
    payable: true,
    locationKey: 'reservations.locations.rifDimashq',
    timeKey: 'reservations.times.730pm',
    dateKey: 'reservations.dates.tueFeb17',
    price: 320,
    reference: 'DL-2029',
    image: {
      src: '/images/packages/band-saharat-al-sham.png',
      altKey: 'reservations.images.nagham',
      width: 1536,
      height: 1024,
    },
  },
]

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
    reservationsState.data = sampleReservations
    reservationsState.isLoading = false
    cancelMutateAsync.mockReset()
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

  it('reports booking actions with backend-aware messages', async () => {
    const user = userEvent.setup()
    renderPage()

    const card = getCard('فرقة ليالي الشام')
    await user.click(within(card).getByRole('button', { name: 'تأكيد الحجز' }))

    expect(within(card).getByRole('status')).toHaveTextContent(
      'تأكيد الحجز غير متصل بخدمة الحجوزات بعد.',
    )
    expect(within(card).getByText('بانتظار تأكيدك')).toBeInTheDocument()
  })

  it('asks for confirmation before cancelling a booking', async () => {
    const user = userEvent.setup()
    renderPage()

    const card = getCard('فرقة ليالي الشام')
    await user.click(within(card).getByRole('button', { name: 'إلغاء الطلب' }))

    const dialog = screen.getByRole('dialog')
    expect(
      within(dialog).getByRole('heading', { name: 'إلغاء الحجز؟' }),
    ).toBeInTheDocument()
    expect(
      within(dialog).getByText(/هل أنت متأكد أنك تريد إلغاء حجز فرقة ليالي الشام/),
    ).toBeInTheDocument()
    expect(cancelMutateAsync).not.toHaveBeenCalled()

    await user.click(within(dialog).getByRole('button', { name: 'تراجع' }))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(cancelMutateAsync).not.toHaveBeenCalled()
  })

  it('cancels the booking only after the confirmation is accepted', async () => {
    const user = userEvent.setup()
    cancelMutateAsync.mockResolvedValue(undefined)
    renderPage()

    const card = getCard('فرقة ليالي الشام')
    await user.click(within(card).getByRole('button', { name: 'إلغاء الطلب' }))
    await user.click(
      within(screen.getByRole('dialog')).getByRole('button', {
        name: 'تأكيد الإلغاء',
      }),
    )

    await waitFor(() => {
      expect(cancelMutateAsync).toHaveBeenCalledWith('leiali')
    })
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })
    expect(within(card).getByRole('status')).toHaveTextContent(
      'تم إلغاء طلبك.',
    )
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

  it('shows custom event designs under the custom band title with details open', () => {
    reservationsState.data = [
      {
        id: 'custom-1',
        bandNameKey: 'reservations.bands.custom',
        custom: true,
        status: 'processing',
        locationKey: 'reservations.locations.rifDimashq',
        timeKey: 'reservations.times.730pm',
        dateKey: 'reservations.dates.tueFeb17',
        price: 520,
        reference: '#CUSTOM',
        design: [
          {
            labelKey: 'events.design.sections.style.title',
            values: [
              { labelKey: 'packages.filters.type.arabicMiddleEast' },
            ],
          },
          {
            labelKey: 'events.design.sections.regional.title',
            values: [{ labelKey: 'packages.filters.theme.shami' }],
          },
          {
            labelKey: 'events.design.flow.summary.performances',
            values: [{ label: 'زفة شامية' }],
          },
        ],
        image: {
          src: '/images/home/bands/leiali-al-sham.png',
          altKey: 'reservations.images.leiali',
          width: 1672,
          height: 941,
        },
      },
    ]

    renderPage()

    const card = getCard('فرقة مخصصة')
    expect(within(card).getByText('تفاصيل التصميم')).toBeInTheDocument()
    expect(within(card).getByText('عربي وشرق أوسطي')).toBeInTheDocument()
    expect(within(card).getByText('شامي')).toBeInTheDocument()
    expect(within(card).getByText('زفة شامية')).toBeInTheDocument()
  })

  it('offers a deposit payment action for confirmed bookings', () => {
    renderPage()

    const card = getCard('فرقة نغم')
    expect(
      within(card).getByRole('button', { name: 'دفع العربون' }),
    ).toBeInTheDocument()
    expect(
      within(card).queryByRole('button', { name: 'إلغاء الطلب' }),
    ).not.toBeInTheDocument()
  })

  it('shows the deposit payment action while a booking awaits the deposit', () => {
    reservationsState.data = [
      {
        id: 'awaiting-deposit',
        bandName: 'فرقة الدفعة',
        bandNameKey: 'reservations.bands.leiali',
        status: 'awaitingDeposit',
        payable: true,
        locationKey: 'reservations.locations.rifDimashq',
        timeKey: 'reservations.times.730pm',
        dateKey: 'reservations.dates.tueFeb17',
        price: 320,
        reference: 'DL-2042',
        image: {
          src: '/images/home/bands/leiali-al-sham.png',
          altKey: 'reservations.images.leiali',
          width: 1672,
          height: 941,
        },
      },
    ]

    renderPage()

    const card = getCard('فرقة الدفعة')
    expect(
      within(card).getByRole('button', { name: 'دفع العربون' }),
    ).toBeInTheDocument()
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
