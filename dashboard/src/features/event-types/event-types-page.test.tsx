import type { ReactNode } from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'
import { EventTypesPage } from './event-types-page'
import type { EventType } from './types'

const mocks = vi.hoisted(() => ({
  useEventTypesQuery: vi.fn(),
}))

vi.mock('./api/hooks', () => ({
  useEventTypesQuery: mocks.useEventTypesQuery,
}))

vi.mock('@/components/layout/header', () => ({
  Header: ({ children }: { children: ReactNode }) => (
    <header>{children}</header>
  ),
}))

vi.mock('@/components/layout/main', () => ({
  Main: ({ children }: { children: ReactNode }) => <main>{children}</main>,
}))

vi.mock('@/components/profile-dropdown', () => ({
  ProfileDropdown: () => null,
}))

vi.mock('@/components/search', () => ({
  Search: () => null,
}))

vi.mock('@/components/theme-switch', () => ({
  ThemeSwitch: () => null,
}))

const eventTypes: EventType[] = [
  {
    id: 'event-1',
    name: 'Wedding',
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-02T00:00:00.000Z',
  },
  {
    id: 'event-2',
    name: 'Conference',
    createdAt: '2025-02-01T00:00:00.000Z',
    updatedAt: '2025-02-02T00:00:00.000Z',
  },
]

describe('EventTypesPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mocks.useEventTypesQuery.mockReturnValue({
      data: eventTypes,
      error: null,
      isError: false,
      isLoading: false,
      isFetching: false,
      refetch: vi.fn(),
    })
  })

  it('shows loading skeletons while event types are loading', async () => {
    mocks.useEventTypesQuery.mockReturnValue({
      data: undefined,
      error: null,
      isError: false,
      isLoading: true,
      isFetching: true,
      refetch: vi.fn(),
    })
    const screen = await render(<EventTypesPage />)

    await expect
      .element(
        screen.getByRole('status', { name: 'جاري تحميل أنواع المناسبات' })
      )
      .toBeInTheDocument()
  })

  it('shows an empty state when the API returns an empty list', async () => {
    mocks.useEventTypesQuery.mockReturnValue({
      data: [],
      error: null,
      isError: false,
      isLoading: false,
      isFetching: false,
      refetch: vi.fn(),
    })
    const screen = await render(<EventTypesPage />)

    await expect
      .element(screen.getByText('لا توجد أنواع مناسبات بعد'))
      .toBeInTheDocument()
  })

  it('filters the fetched array by name without a server-side search', async () => {
    const screen = await render(<EventTypesPage />)

    await userEvent.fill(
      screen.getByRole('textbox', { name: 'البحث عن نوع مناسبة' }),
      'wedd'
    )

    await expect.element(screen.getByText('Wedding')).toBeInTheDocument()
    await expect
      .element(screen.getByText('لا توجد نتائج مطابقة'))
      .not.toBeInTheDocument()
    expect(mocks.useEventTypesQuery).toHaveBeenCalledOnce()

    await userEvent.fill(
      screen.getByRole('textbox', { name: 'البحث عن نوع مناسبة' }),
      'missing'
    )
    await expect
      .element(screen.getByText('لا توجد نتائج مطابقة'))
      .toBeInTheDocument()
    await expect
      .element(screen.getByText('جرّب البحث باسم مختلف أو امسح عبارة البحث.'))
      .toBeInTheDocument()
  })

  it('shows an access-denied message and retries a forbidden list request', async () => {
    const refetch = vi.fn()
    mocks.useEventTypesQuery.mockReturnValue({
      data: undefined,
      error: Object.assign(new Error('Forbidden'), {
        isAxiosError: true,
        response: { status: 403 },
      }),
      isError: true,
      isLoading: false,
      isFetching: false,
      refetch,
    })
    const screen = await render(<EventTypesPage />)

    await expect
      .element(screen.getByText('غير مصرح بالوصول'))
      .toBeInTheDocument()
    await expect
      .element(screen.getByText('ليس لديك صلاحية لعرض أنواع المناسبات'))
      .toBeInTheDocument()
    await userEvent.click(
      screen.getByRole('button', { name: 'إعادة المحاولة' })
    )
    expect(refetch).toHaveBeenCalledOnce()
  })
})
