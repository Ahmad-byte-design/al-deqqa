import type { ReactNode } from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'
import { useAuthStore } from '@/stores/auth-store'
import type { ManagedUser } from './types'
import { UsersListPage } from './users-list-page'

const mocks = vi.hoisted(() => ({
  useSearch: vi.fn(),
  useNavigate: vi.fn(),
  useUsersQuery: vi.fn(),
  navigate: vi.fn(),
}))

vi.mock('@tanstack/react-router', () => ({
  getRouteApi: () => ({
    useSearch: mocks.useSearch,
    useNavigate: mocks.useNavigate,
  }),
}))

vi.mock('./api/hooks', () => ({
  useUsersQuery: mocks.useUsersQuery,
}))

vi.mock('@/components/layout/header', () => ({
  Header: ({ children }: { children: ReactNode }) => <header>{children}</header>,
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

const user: ManagedUser = {
  id: 'user-2',
  fullName: 'Layla Hassan',
  phone: '0500000000',
  role: 'user',
  isActive: true,
  createdAt: '2025-01-01T00:00:00.000Z',
  updatedAt: '2025-01-02T00:00:00.000Z',
}

describe('UsersListPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    useAuthStore.setState({
      user: {
        id: 'admin-1',
        fullName: 'Admin',
        phone: '0500000001',
        role: 'admin',
      },
    })
    mocks.useNavigate.mockReturnValue(mocks.navigate)
    mocks.useSearch.mockReturnValue({ page: 1, limit: 20 })
    mocks.useUsersQuery.mockReturnValue({
      isError: false,
      isLoading: false,
      isFetching: false,
      refetch: vi.fn(),
      data: { items: [], total: 0, page: 1, limit: 20 },
    })
  })

  it('shows a clear empty state when the current result set has no users', async () => {
    const screen = await render(<UsersListPage />)

    await expect
      .element(screen.getByText('لا يوجد مستخدمون'))
      .toBeInTheDocument()
    await expect
      .element(screen.getByText('إجمالي المستخدمين: 0'))
      .toBeInTheDocument()
  })

  it('uses the response pagination and navigates to the next page', async () => {
    mocks.useSearch.mockReturnValue({ page: 2, limit: 10 })
    mocks.useUsersQuery.mockReturnValue({
      isError: false,
      isLoading: false,
      isFetching: false,
      refetch: vi.fn(),
      data: { items: [user], total: 31, page: 2, limit: 10 },
    })
    const screen = await render(<UsersListPage />)

    await expect
      .element(screen.getByText('صفحة 2 من 4'))
      .toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'التالية' }))

    const navigation = mocks.navigate.mock.calls[0]?.[0]
    expect(navigation?.search({ page: 2, limit: 10 })).toEqual({
      page: 3,
      limit: 10,
    })
  })

  it('moves an out-of-range page back to the last available page', async () => {
    mocks.useSearch.mockReturnValue({ page: 9, limit: 10 })
    mocks.useUsersQuery.mockReturnValue({
      isError: false,
      isLoading: false,
      isFetching: false,
      refetch: vi.fn(),
      data: { items: [], total: 15, page: 9, limit: 10 },
    })

    await render(<UsersListPage />)

    await vi.waitFor(() => expect(mocks.navigate).toHaveBeenCalledOnce())
    const navigation = mocks.navigate.mock.calls[0]?.[0]
    expect(navigation?.search({ page: 9, limit: 10 })).toEqual({
      page: 2,
      limit: 10,
    })
  })

  it('does not show status or role actions for the current administrator', async () => {
    const currentAdmin: ManagedUser = {
      ...user,
      id: 'admin-1',
      fullName: 'Admin',
      role: 'admin',
    }
    mocks.useUsersQuery.mockReturnValue({
      isError: false,
      isLoading: false,
      isFetching: false,
      refetch: vi.fn(),
      data: { items: [currentAdmin], total: 1, page: 1, limit: 20 },
    })
    const screen = await render(<UsersListPage />)

    await userEvent.click(
      screen.getByRole('button', { name: 'إجراءات Admin' })
    )

    await expect
      .element(screen.getByRole('menuitem', { name: 'عرض التفاصيل' }))
      .toBeInTheDocument()
    await expect
      .element(screen.getByRole('menu'))
      .not.toHaveTextContent('إلغاء تفعيل الحساب')
    await expect
      .element(screen.getByRole('menu'))
      .not.toHaveTextContent('تغيير الدور')
  })
})
