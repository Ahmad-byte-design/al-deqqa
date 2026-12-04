import { beforeEach, describe, expect, it, vi } from 'vitest'
import { apiClient } from '@/lib/api'
import {
  getUser,
  listUsers,
  updateUserRole,
  updateUserStatus,
  usersListParamsSchema,
} from './users.api'

vi.mock('@/lib/api', () => ({
  apiClient: {
    get: vi.fn(),
    patch: vi.fn(),
  },
}))

describe('users API', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('lists users using the paginated admin endpoint and validated filters', async () => {
    const response = { items: [], total: 0, page: 2, limit: 10 }
    vi.mocked(apiClient.get).mockResolvedValue({ data: response })

    await expect(
      listUsers({
        page: 2,
        limit: 10,
        search: '  Layla  ',
        role: 'user',
        isActive: true,
      })
    ).resolves.toEqual(response)

    expect(apiClient.get).toHaveBeenCalledWith('/admin/users', {
      params: {
        page: 2,
        limit: 10,
        search: 'Layla',
        role: 'user',
        isActive: true,
      },
    })
  })

  it('serializes an inactive status filter instead of dropping false', async () => {
    vi.mocked(apiClient.get).mockResolvedValue({
      data: { items: [], total: 0, page: 1, limit: 20 },
    })

    await listUsers({ isActive: false })

    expect(apiClient.get).toHaveBeenCalledWith('/admin/users', {
      params: { page: 1, limit: 20, isActive: false },
    })
  })

  it('fetches a user by ID from the details endpoint', async () => {
    const user = {
      id: 'user-42',
      fullName: 'Layla Hassan',
      phone: '0500000000',
      role: 'user',
      isActive: true,
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-02T00:00:00.000Z',
    }
    vi.mocked(apiClient.get).mockResolvedValue({ data: user })

    await expect(getUser('user-42')).resolves.toEqual(user)
    expect(apiClient.get).toHaveBeenCalledWith('/admin/users/user-42')
  })

  it('updates account status using the required body and endpoint', async () => {
    vi.mocked(apiClient.patch).mockResolvedValue({ data: undefined } as never)

    await updateUserStatus('user-42', false)

    expect(apiClient.patch).toHaveBeenCalledWith('/admin/users/user-42/status', {
      isActive: false,
    })
  })

  it('updates roles using the required body and endpoint', async () => {
    vi.mocked(apiClient.patch).mockResolvedValue({ data: undefined } as never)

    await updateUserRole('user-42', 'admin')

    expect(apiClient.patch).toHaveBeenCalledWith('/admin/users/user-42/role', {
      role: 'admin',
    })
  })

  it('rejects invalid pagination and unsupported roles before making a request', async () => {
    expect(usersListParamsSchema.safeParse({ page: 0 }).success).toBe(false)
    expect(
      usersListParamsSchema.safeParse({ role: 'superadmin' }).success
    ).toBe(false)

    await expect(listUsers({ page: 0 })).rejects.toThrow()
    expect(apiClient.get).not.toHaveBeenCalled()
  })
})
