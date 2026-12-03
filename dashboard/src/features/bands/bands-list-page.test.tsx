import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BandsListPage } from './bands-list-page'
import * as hooks from './api/hooks'

// Mock the router hooks
vi.mock('@tanstack/react-router', () => ({
  useSearch: vi.fn(() => ({
    page: 1,
    limit: 20,
  })),
  useNavigate: vi.fn(() => vi.fn()),
  Link: ({ children, to }: { children: React.ReactNode; to: string }) => (
    <a href={to}>{children}</a>
  ),
}))

describe('BandsListPage', () => {
  let queryClient: QueryClient

  beforeEach(() => {
    queryClient = new QueryClient({
      defaultOptions: {
        queries: { retry: false },
      },
    })
    vi.clearAllMocks()
  })

  it('shows loading state', () => {
    vi.spyOn(hooks, 'useBandsQuery').mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false,
      error: null,
      refetch: vi.fn(),
    } as unknown as ReturnType<typeof hooks.useBandsQuery>)

    vi.spyOn(hooks, 'useGenresQuery').mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: false,
      error: null,
    } as unknown as ReturnType<typeof hooks.useGenresQuery>)

    render(
      <QueryClientProvider client={queryClient}>
        <BandsListPage />
      </QueryClientProvider>
    )

    expect(screen.queryByRole('table')).not.toBeInTheDocument()
  })

  it('shows error state with retry button', () => {
    const mockRefetch = vi.fn()

    vi.spyOn(hooks, 'useBandsQuery').mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: true,
      error: new Error('Network error'),
      refetch: mockRefetch,
    } as unknown as ReturnType<typeof hooks.useBandsQuery>)

    vi.spyOn(hooks, 'useGenresQuery').mockReturnValue({
      data: [],
      isLoading: false,
      isError: false,
      error: null,
    } as unknown as ReturnType<typeof hooks.useGenresQuery>)

    render(
      <QueryClientProvider client={queryClient}>
        <BandsListPage />
      </QueryClientProvider>
    )

    expect(screen.getByText('حدث خطأ')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /إعادة المحاولة/i })).toBeInTheDocument()
  })

  it('shows empty state when no bands exist', () => {
    vi.spyOn(hooks, 'useBandsQuery').mockReturnValue({
      data: { items: [], page: 1, limit: 20, total: 0 },
      isLoading: false,
      isError: false,
      error: null,
      refetch: vi.fn(),
    } as unknown as ReturnType<typeof hooks.useBandsQuery>)

    vi.spyOn(hooks, 'useGenresQuery').mockReturnValue({
      data: [],
      isLoading: false,
      isError: false,
      error: null,
    } as unknown as ReturnType<typeof hooks.useGenresQuery>)

    render(
      <QueryClientProvider client={queryClient}>
        <BandsListPage />
      </QueryClientProvider>
    )

    expect(screen.getByText('لا توجد فرق')).toBeInTheDocument()
  })

  it('renders band rows from data', () => {
    const mockBands = [
      {
        id: 'band-1',
        name: 'Band One',
        bandType: 'Rock',
        basePrice: 1000,
        genre: { id: 'genre-1', name: 'Rock' },
        category: null,
        performanceTypes: [
          { id: 'pt-1', name: 'Live', description: 'Live performance' },
        ],
      },
      {
        id: 'band-2',
        name: 'Band Two',
        bandType: 'Jazz',
        basePrice: 1500,
        genre: { id: 'genre-2', name: 'Jazz' },
        category: { id: 'cat-1', name: 'Professional' },
        performanceTypes: [],
      },
    ]

    vi.spyOn(hooks, 'useBandsQuery').mockReturnValue({
      data: { items: mockBands, page: 1, limit: 20, total: 2 },
      isLoading: false,
      isError: false,
      error: null,
      refetch: vi.fn(),
    } as unknown as ReturnType<typeof hooks.useBandsQuery>)

    vi.spyOn(hooks, 'useGenresQuery').mockReturnValue({
      data: [{ id: 'genre-1', name: 'Rock' }],
      isLoading: false,
      isError: false,
      error: null,
    } as unknown as ReturnType<typeof hooks.useGenresQuery>)

    render(
      <QueryClientProvider client={queryClient}>
        <BandsListPage />
      </QueryClientProvider>
    )

    expect(screen.getByText('Band One')).toBeInTheDocument()
    expect(screen.getByText('Band Two')).toBeInTheDocument()
    expect(screen.getByText('Rock')).toBeInTheDocument()
    expect(screen.getByText('Jazz')).toBeInTheDocument()
  })
})
