// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useAuthStore } from '@/features/auth/store/auth-store'
import {
  createBooking,
  fetchBands,
  fetchEventTypes,
  fetchPerformances,
  fetchThemes,
} from '@/shared/api'
import type { ApiBand, ApiBooking, ApiPerformance } from '@/shared/api'
import { i18n } from '@/shared/lib/i18n'
import { EventDesignPage } from './event-design-page'
import { EventDesignSuccessPage } from './event-design-success-page'
import { useEventDesignStore } from '../store/event-design-store'

vi.mock('@/shared/api', async () => {
  const actual =
    await vi.importActual<typeof import('@/shared/api')>('@/shared/api')
  return {
    ...actual,
    createBooking: vi.fn(),
    fetchBands: vi.fn(),
    fetchEventTypes: vi.fn(),
    fetchPerformances: vi.fn(),
    fetchThemes: vi.fn(),
  }
})

const band: ApiBand = {
  id: 'band-1',
  name: 'فرقة الشام',
  description: 'فرقة موسيقية شامية',
  basePrice: '350',
  media: [],
  songs: [{ id: 'song-1', title: 'يا شام' }],
  addons: [{ id: 'addon-1', name: 'إضاءة مسرح', price: '50' }],
}

const performances: ApiPerformance[] = [
  {
    id: 'performance-1',
    name: 'زفة شامية',
    estimatedPrice: '120',
  },
]

function renderPage() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  })

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={['/events/new']}>
        <Routes>
          <Route element={<EventDesignPage />} path="/events/new" />
          <Route
            element={<EventDesignSuccessPage />}
            path="/events/new/success"
          />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

describe('EventDesignPage', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('ar')
    useEventDesignStore.getState().reset()
    useAuthStore.setState({ accessToken: 'test-access-token' })
    vi.clearAllMocks()
    vi.mocked(fetchBands).mockResolvedValue([band])
    vi.mocked(fetchEventTypes).mockResolvedValue([
      { id: 'event-wedding', name: 'Wedding' },
    ])
    vi.mocked(fetchPerformances).mockResolvedValue(performances)
    vi.mocked(fetchThemes).mockResolvedValue([
      { id: 'theme-arab', name: 'Arab', styles: [] },
    ])
    vi.mocked(createBooking).mockResolvedValue({
      id: 'booking-1',
    } as ApiBooking)
  })

  it('completes the flow, preserves selections, and submits the supported booking fields', async () => {
    const user = userEvent.setup()
    renderPage()

    await user.click(screen.getByRole('button', { name: 'زواج' }))
    await user.click(
      screen.getByRole('button', { name: 'عربي وشرق أوسطي' }),
    )
    await user.click(screen.getByRole('button', { name: 'يلا نصمم برنامجك' }))

    await user.click(screen.getByRole('button', { name: /فرقة الشام/ }))
    await user.click(screen.getByRole('button', { name: /زفة شامية/ }))
    await user.click(screen.getByRole('button', { name: /يا شام/ }))
    await user.click(screen.getByRole('button', { name: /إضاءة مسرح/ }))
    await user.click(screen.getByRole('button', { name: 'متابعة' }))

    fireEvent.change(screen.getByLabelText('تاريخ المناسبة'), {
      target: { value: '2027-05-21' },
    })
    fireEvent.change(screen.getByLabelText('ساعة بداية المناسبة'), {
      target: { value: '19:30' },
    })
    await user.type(screen.getByLabelText('عنوان المكان'), 'دمشق - المزة')
    await user.type(screen.getByLabelText('عدد الضيوف المتوقع'), '120')
    await user.click(screen.getByRole('button', { name: 'متابعة' }))

    expect(
      await screen.findByRole('heading', { name: 'مراجعة الحجز' }),
    ).toBeInTheDocument()
    expect(screen.getAllByText('زفة شامية')).not.toHaveLength(0)
    expect(screen.getByText(/إضاءة مسرح/)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'إرسال طلب الحجز' }))

    expect(
      await screen.findByRole('heading', { name: 'تم إرسال طلبك بنجاح!' }),
    ).toBeInTheDocument()
    expect(createBooking).toHaveBeenCalledWith(
      expect.objectContaining({
        bookingType: 'custom',
        bandId: 'band-1',
        eventTypeId: 'event-wedding',
        eventDate: '2027-05-21',
        startTime: '19:30',
        guestCount: 120,
        durationMinutes: 120,
        venueType: 'indoor',
        venueAddress: 'دمشق - المزة',
        songIds: ['song-1'],
        addons: [{ addonId: 'addon-1', quantity: 1 }],
        specialRequest: expect.stringContaining('زفة شامية'),
      }),
    )
  }, 10_000)

  it('requires an event type selection before advancing', async () => {
    const user = userEvent.setup()
    renderPage()

    await user.click(screen.getByRole('button', { name: 'يلا نصمم برنامجك' }))

    expect(
      screen.getByRole('alert'),
    ).toHaveTextContent('اختار نوع المناسبة للمتابعة.')
    expect(fetchBands).not.toHaveBeenCalled()
  })
})
