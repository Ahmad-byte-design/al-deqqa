import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BandDetailsPage } from './band-details-page'
import * as hooks from './api/hooks'

// Mock the router hooks
vi.mock('@tanstack/react-router', () => ({
  useParams: vi.fn(() => ({ bandId: 'band-123' })),
  useSearch: vi.fn(() => ({ tab: 'overview' })),
  useNavigate: vi.fn(() => vi.fn()),
  Link: ({ children }: { children: React.ReactNode }) => <a>{children}</a>,
}))

describe('BandDetailsPage', () => {
  let queryClient: QueryClient

  beforeEach(() => {
    queryClient = new QueryClient({
      defaultOptions: {
        queries: { retry: false },
      },
    })
    vi.clearAllMocks()
  })

  it('shows 404 state when band not found', () => {
    vi.spyOn(hooks, 'useBandQuery').mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: true,
      error: { response: { status: 404 } },
      refetch: vi.fn(),
    } as unknown as ReturnType<typeof hooks.useBandQuery>)

    render(
      <QueryClientProvider client={queryClient}>
        <BandDetailsPage />
      </QueryClientProvider>
    )

    expect(screen.getByText('الفرقة غير موجودة')).toBeInTheDocument()
  })

  it('shows error state for non-404 errors', () => {
    const mockRefetch = vi.fn()

    vi.spyOn(hooks, 'useBandQuery').mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: true,
      error: { response: { status: 500 } },
      refetch: mockRefetch,
    } as unknown as ReturnType<typeof hooks.useBandQuery>)

    render(
      <QueryClientProvider client={queryClient}>
        <BandDetailsPage />
      </QueryClientProvider>
    )

    expect(screen.getByText('حدث خطأ')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /إعادة المحاولة/i })).toBeInTheDocument()
  })

  it('renders band details', () => {
    const mockBand = {
      id: 'band-123',
      name: 'Test Band',
      description: 'A test band',
      bandType: 'Rock',
      basePrice: 2000,
      genre: { id: 'genre-1', name: 'Rock' },
      category: { id: 'cat-1', name: 'Professional' },
      performanceTypes: [
        { id: 'pt-1', name: 'Live', description: 'Live performance' },
      ],
      contacts: [{ id: 'c-1', contactType: 'Email', contactValue: 'test@test.com' }],
      media: [],
    }

    vi.spyOn(hooks, 'useBandQuery').mockReturnValue({
      data: mockBand,
      isLoading: false,
      isError: false,
      error: null,
      refetch: vi.fn(),
    } as unknown as ReturnType<typeof hooks.useBandQuery>)

    render(
      <QueryClientProvider client={queryClient}>
        <BandDetailsPage />
      </QueryClientProvider>
    )

    expect(screen.getByText('Test Band')).toBeInTheDocument()
    expect(screen.getByText('A test band')).toBeInTheDocument()
    expect(screen.getByText('Rock')).toBeInTheDocument()
  })
})
