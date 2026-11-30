import { beforeEach, describe, expect, it, vi } from 'vitest'

async function importAuthStore() {
  const { useAuthStore } = await import('./auth-store')
  return useAuthStore
}

const sampleUser = {
  id: 'uuid-1',
  fullName: 'Test User',
  email: 'user@example.com',
  phone: null,
  role: 'user' as const,
}

const sampleAuthResponse = {
  user: sampleUser,
  accessToken: 'access-token',
  refreshToken: 'refresh-token',
}

describe('useAuthStore', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.resetModules()
  })

  it('starts with null tokens when nothing is persisted', async () => {
    const useAuthStore = await importAuthStore()

    expect(useAuthStore.getState().accessToken).toBeNull()
    expect(useAuthStore.getState().user).toBeNull()
    expect(useAuthStore.getState().status).toBe('idle')
  })

  it('persists only refresh token to localStorage', async () => {
    const useAuthStore = await importAuthStore()
    useAuthStore.getState().setSession(sampleAuthResponse)

    expect(localStorage.getItem('aldeqqa_refresh_token')).toBe('refresh-token')
    expect(useAuthStore.getState().accessToken).toBe('access-token')
    expect(useAuthStore.getState().refreshToken).toBe('refresh-token')
  })

  it('reads refresh token from localStorage on mount', async () => {
    localStorage.setItem('aldeqqa_refresh_token', 'stored-refresh')

    const useAuthStore = await importAuthStore()

    expect(useAuthStore.getState().refreshToken).toBe('stored-refresh')
    expect(useAuthStore.getState().accessToken).toBeNull() // Memory only
  })

  it('reset clears everything including localStorage', async () => {
    const useAuthStore = await importAuthStore()
    useAuthStore.getState().setSession(sampleAuthResponse)

    useAuthStore.getState().reset()

    expect(useAuthStore.getState().user).toBeNull()
    expect(useAuthStore.getState().accessToken).toBeNull()
    expect(useAuthStore.getState().refreshToken).toBeNull()
    expect(useAuthStore.getState().status).toBe('unauthenticated')
    expect(localStorage.getItem('aldeqqa_refresh_token')).toBeNull()
  })
})
