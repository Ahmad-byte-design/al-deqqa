// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useAuthStore } from '@/features/auth/store/auth-store'
import { i18n } from '@/shared/lib/i18n'
import { leialiAlShamDetail } from '../data/band-details-content'
import { BandReviewsSection } from './band-reviews-section'

vi.mock('@/shared/api', async () => {
  const actual = await vi.importActual<typeof import('@/shared/api')>('@/shared/api')
  return {
    ...actual,
    createReview: vi.fn().mockResolvedValue({
      id: 'r1',
      bookingId: 'booking-1',
      bandId: 'band-1',
      rating: 4,
      comment: 'تجربة رائعة',
      createdAt: new Date().toISOString(),
    }),
    fetchBandReviews: vi.fn().mockResolvedValue({ items: [], total: 0, page: 1, limit: 20 }),
  }
})

function renderSection() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  })

  return render(
    <QueryClientProvider client={queryClient}>
      <BandReviewsSection detail={leialiAlShamDetail} />
    </QueryClientProvider>,
  )
}

describe('BandReviewsSection', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('ar')
    useAuthStore.setState({ accessToken: 'test-token', refreshToken: null, user: null })
    window.sessionStorage.setItem(`lastBookingId:${leialiAlShamDetail.id}`, 'booking-1')
  })

  it('opens the add-review popup and gates publishing on a rating and text', async () => {
    const user = userEvent.setup()
    renderSection()

    await user.click(screen.getByRole('button', { name: /أضف رأيك/ }))

    const dialog = screen.getByRole('dialog')
    expect(
      within(dialog).getByRole('heading', { name: 'كيف كانت تجربتك؟' }),
    ).toBeInTheDocument()

    const submit = within(dialog).getByRole('button', { name: 'نشر الرأي' })
    expect(submit).toBeDisabled()

    await user.click(within(dialog).getByRole('button', { name: 'تقييم 4 من 5 نجوم' }))
    await user.type(within(dialog).getByRole('textbox', { name: 'شاركنا رأيك' }), 'تجربة رائعة')
    expect(submit).toBeEnabled()

    await user.click(submit)
    expect(await within(dialog).findByRole('status')).toHaveTextContent('تم إرسال تقييمك بنجاح')
  })

  it('opens the all-reviews popup with every review', async () => {
    const user = userEvent.setup()
    renderSection()

    await user.click(screen.getByRole('button', { name: /جميع الآراء/ }))

    const dialog = screen.getByRole('dialog')
    expect(within(dialog).getByText(/تجارب حقيقية من عملاء/)).toBeInTheDocument()
    expect(within(dialog).getAllByRole('article')).toHaveLength(
      leialiAlShamDetail.reviews.length,
    )
  })
})
