import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest'
import { toast } from 'sonner'
import { useAuthStore } from '@/stores/auth-store'
import { bootstrapAuth } from './bootstrap'
import * as authApi from './api/auth.api'

vi.mock('sonner')
vi.mock('./api/auth.api')

describe('bootstrapAuth', () => {
  beforeEach(() => {
    useAuthStore.getState().reset()
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('sets status to unauthenticated when no refresh token exists', async () => {
    // No refresh token in store
    expect(useAuthStore.getState().refreshToken).toBeNull()

    await bootstrapAuth()

    const state = useAuthStore.getState()
    expect(state.status).toBe('unauthenticated')
    expect(state.user).toBeNull()
  })

  it('sets authenticated status when refresh and getMe succeed with admin role', async () => {
    // Set refresh token in localStorage
    localStorage.setItem('aldeqqa_refresh_token', 'test-refresh-token')

    // Reset store to pick up the refresh token
    useAuthStore.setState({
      refreshToken: 'test-refresh-token',
      status: 'idle',
      user: null,
      accessToken: null,
    })

    const mockTokens = {
      accessToken: 'new-access-token',
      refreshToken: 'new-refresh-token',
    }

    const mockUser = {
      id: 'user-123',
      email: 'admin@test.com',
      fullName: 'Admin User',
      role: 'admin' as const,
      phone: null,
    }

    vi.mocked(authApi.refresh).mockResolvedValue(mockTokens)
    vi.mocked(authApi.getMe).mockResolvedValue(mockUser)

    await bootstrapAuth()

    const state = useAuthStore.getState()
    expect(state.status).toBe('authenticated')
    expect(state.user).toEqual(mockUser)
    expect(state.accessToken).toBe('new-access-token')
    expect(authApi.refresh).toHaveBeenCalledWith('test-refresh-token')
    expect(authApi.getMe).toHaveBeenCalled()
  })

  it('rejects session when user role is not admin', async () => {
    localStorage.setItem('aldeqqa_refresh_token', 'test-refresh-token')

    useAuthStore.setState({
      refreshToken: 'test-refresh-token',
      status: 'idle',
      user: null,
      accessToken: null,
    })

    const mockTokens = {
      accessToken: 'new-access-token',
      refreshToken: 'new-refresh-token',
    }

    const mockUser = {
      id: 'user-123',
      email: 'customer@test.com',
      fullName: 'Customer User',
      role: 'user' as const,
      phone: null,
    }

    vi.mocked(authApi.refresh).mockResolvedValue(mockTokens)
    vi.mocked(authApi.getMe).mockResolvedValue(mockUser)

    await bootstrapAuth()

    const state = useAuthStore.getState()
    expect(state.status).toBe('unauthenticated')
    expect(state.user).toBeNull()
    expect(state.accessToken).toBeNull()
    expect(state.refreshToken).toBeNull()
    expect(toast.error).toHaveBeenCalledWith(
      'هذا الحساب لا يملك صلاحية الوصول إلى لوحة التحكم'
    )
  })

  it('clears session when refresh fails', async () => {
    localStorage.setItem('aldeqqa_refresh_token', 'invalid-token')

    useAuthStore.setState({
      refreshToken: 'invalid-token',
      status: 'idle',
      user: null,
      accessToken: null,
    })

    vi.mocked(authApi.refresh).mockRejectedValue(new Error('Invalid token'))

    await bootstrapAuth()

    const state = useAuthStore.getState()
    expect(state.status).toBe('unauthenticated')
    expect(state.user).toBeNull()
    expect(state.accessToken).toBeNull()
    expect(state.refreshToken).toBeNull()
  })

  it('clears session when getMe fails', async () => {
    localStorage.setItem('aldeqqa_refresh_token', 'test-refresh-token')

    useAuthStore.setState({
      refreshToken: 'test-refresh-token',
      status: 'idle',
      user: null,
      accessToken: null,
    })

    const mockTokens = {
      accessToken: 'new-access-token',
      refreshToken: 'new-refresh-token',
    }

    vi.mocked(authApi.refresh).mockResolvedValue(mockTokens)
    vi.mocked(authApi.getMe).mockRejectedValue(new Error('Network error'))

    await bootstrapAuth()

    const state = useAuthStore.getState()
    expect(state.status).toBe('unauthenticated')
    expect(state.user).toBeNull()
  })

  it('returns the same promise when called concurrently', async () => {
    localStorage.setItem('aldeqqa_refresh_token', 'test-refresh-token')

    useAuthStore.setState({
      refreshToken: 'test-refresh-token',
      status: 'idle',
      user: null,
      accessToken: null,
    })

    const mockTokens = {
      accessToken: 'new-access-token',
      refreshToken: 'new-refresh-token',
    }

    const mockUser = {
      id: 'user-123',
      email: 'admin@test.com',
      fullName: 'Admin User',
      role: 'admin' as const,
      phone: null,
    }

    vi.mocked(authApi.refresh).mockResolvedValue(mockTokens)
    vi.mocked(authApi.getMe).mockResolvedValue(mockUser)

    // Call bootstrap multiple times concurrently
    const [result1, result2, result3] = await Promise.all([
      bootstrapAuth(),
      bootstrapAuth(),
      bootstrapAuth(),
    ])

    // All should resolve
    expect(result1).toBeUndefined()
    expect(result2).toBeUndefined()
    expect(result3).toBeUndefined()

    // But refresh should only be called ONCE
    expect(authApi.refresh).toHaveBeenCalledTimes(1)
    expect(authApi.getMe).toHaveBeenCalledTimes(1)
  })
})
