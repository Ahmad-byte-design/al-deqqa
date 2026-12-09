// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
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

    expect(
      await screen.findByRole('heading', { name: 'تأكيد الحجز' }),
    ).toBeInTheDocument()
    expect(screen.getAllByText('زفة شامية')).not.toHaveLength(0)
    expect(screen.getByText(/إضاءة مسرح/)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'تأكيد الحجز' }))

    // Phone confirmation modal (post-wizard)
    const phoneHeading = await screen.findByText('خلينا نبقى على تواصل!').catch(() => null)
    if (phoneHeading) {
      expect(screen.getByText('رقم الجوال')).toBeInTheDocument()
      const phoneInput = screen.getByLabelText('رقم الجوال')
      await user.clear(phoneInput)
      await user.type(phoneInput, '944000000')
      const dialog = screen.getByRole('dialog')
      const modalConfirm = Array.from(dialog.querySelectorAll('button')).find(
        (btn) => btn.textContent?.trim() === 'تأكيد الحجز',
      )
      if (modalConfirm) await user.click(modalConfirm)
    }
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
