// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, within } from '@testing-library/react'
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
import type { Reservation } from '@/features/reservations/data/reservations-content'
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
          <Route element={<div>تسجيل الدخول</div>} path="/auth/login" />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

async function reachReview(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getByRole('button', { name: 'زواج' }))
  await user.click(screen.getByRole('button', { name: 'عربي وشرق أوسطي' }))
  await user.click(screen.getByRole('button', { name: 'شامي' }))
  await user.click(screen.getByRole('button', { name: 'يلا نصمم برنامجك' }))
  await user.click(screen.getByRole('button', { name: 'متابعة' }))
  await screen.findByRole('heading', { name: 'تأكيد الحجز' })
}

describe('EventDesignPage', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('ar')
    useEventDesignStore.getState().reset()
    window.localStorage.clear()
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

  it('completes the custom event flow and saves the full design snapshot', async () => {
    const user = userEvent.setup()
    renderPage()

    await user.click(screen.getByRole('button', { name: 'زواج' }))
    await user.click(screen.getByRole('button', { name: 'عربي وشرق أوسطي' }))
    await user.click(screen.getByRole('button', { name: 'شامي' }))
    await user.click(screen.getByRole('button', { name: 'يلا نصمم برنامجك' }))

    expect(
      await screen.findByRole('heading', { name: 'زفة شامية' }),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'متابعة' }))

    expect(
      await screen.findByRole('heading', { name: 'تأكيد الحجز' }),
    ).toBeInTheDocument()
    expect(screen.getAllByText('زفة شامية')).not.toHaveLength(0)

    await user.click(screen.getByRole('button', { name: 'تأكيد الحجز' }))

    expect(
      await screen.findByText('خلينا نبقى على تواصل!'),
    ).toBeInTheDocument()
    const phoneInput = screen.getByLabelText('رقم الجوال')
    await user.clear(phoneInput)
    await user.type(phoneInput, '944000000')
    await user.click(
      within(screen.getByRole('dialog')).getByRole('button', {
        name: 'تأكيد الحجز',
      }),
    )

    expect(
      await screen.findByRole('heading', { name: 'تم إرسال طلبك بنجاح!' }),
    ).toBeInTheDocument()

    const saved = JSON.parse(
      window.localStorage.getItem('local_reservations_v1') ?? '[]',
    ) as Reservation[]
    expect(saved).toHaveLength(1)
    expect(saved[0]).toMatchObject({
      bandNameKey: 'reservations.bands.custom',
      custom: true,
      status: 'processing',
    })
    expect(saved[0]?.price).toBeGreaterThan(0)

    const labelKeys = saved[0]?.design?.map((row) => row.labelKey) ?? []
    expect(labelKeys).toContain('events.design.flow.summary.occasion')
    expect(labelKeys).toContain('events.design.sections.style.title')
    expect(labelKeys).toContain('events.design.sections.regional.title')
    expect(labelKeys).toContain('events.design.flow.summary.performances')
    expect(labelKeys).toContain('events.design.flow.summary.schedule')
    expect(labelKeys).toContain('events.design.flow.details.venueType')
    expect(labelKeys).toContain('events.design.flow.details.venueAddress')
  }, 15_000)

  it('sends unauthenticated visitors to login at the review step', async () => {
    useAuthStore.setState({ accessToken: null })
    const user = userEvent.setup()
    renderPage()

    await reachReview(user)

    await user.click(screen.getByRole('button', { name: 'تأكيد الحجز' }))

    expect(await screen.findByText('تسجيل الدخول')).toBeInTheDocument()
    expect(createBooking).not.toHaveBeenCalled()
    expect(window.localStorage.getItem('local_reservations_v1')).toBeNull()
  }, 15_000)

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
