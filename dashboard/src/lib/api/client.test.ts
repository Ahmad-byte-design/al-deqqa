import { describe, it, expect, beforeEach, vi } from 'vitest'
import type { AxiosAdapter, InternalAxiosRequestConfig } from 'axios'
import { apiClient, setUnauthorizedHandler } from './client'
import { useAuthStore } from '@/stores/auth-store'

// Mock adapter to intercept axios requests without hitting the network
function createMockAdapter() {
  const requests: Array<{
    config: InternalAxiosRequestConfig
    resolve: (response: unknown) => void
    reject: (error: unknown) => void
  }> = []

  const adapter: AxiosAdapter = (config) => {
    return new Promise((resolve, reject) => {
      requests.push({
        config,
        resolve: resolve as (response: unknown) => void,
        reject,
      })
    })
  }

  return { adapter, requests }
}

describe('API Client', () => {
  beforeEach(() => {
    // Reset auth store before each test
    useAuthStore.getState().reset()
    vi.clearAllMocks()
  })

  it('attaches bearer token to requests (except /auth/login and /auth/refresh)', async () => {
    const { adapter, requests } = createMockAdapter()
    apiClient.defaults.adapter = adapter

    // Set access token in store
    useAuthStore.getState().setSession({
      accessToken: 'test-access-token',
      refreshToken: 'test-refresh-token',
    })

    // Make a regular request
    const promise = apiClient.get('/bands')

    // Check that the Authorization header was attached
    expect(requests).toHaveLength(1)
    expect(requests[0].config.headers.Authorization).toBe(
      'Bearer test-access-token'
    )

    // Resolve the request
    requests[0].resolve({
      status: 200,
      statusText: 'OK',
      data: { items: [] },
      headers: {},
      config: requests[0].config,
    })

    await promise
  })

  it('does NOT attach bearer token to /auth/login', async () => {
    const { adapter, requests } = createMockAdapter()
    apiClient.defaults.adapter = adapter

    useAuthStore.getState().setSession({
      accessToken: 'test-access-token',
      refreshToken: 'test-refresh-token',
    })

    apiClient.post('/auth/login', { email: 'test@test.com', password: 'pass' })

    expect(requests).toHaveLength(1)
    expect(requests[0].config.headers.Authorization).toBeUndefined()
  })

  it('does NOT attach bearer token to /auth/refresh', async () => {
    const { adapter, requests } = createMockAdapter()
    apiClient.defaults.adapter = adapter

    useAuthStore.getState().setSession({
      accessToken: 'test-access-token',
      refreshToken: 'test-refresh-token',
    })

    apiClient.post('/auth/refresh', { refreshToken: 'test-refresh-token' })

    expect(requests).toHaveLength(1)
    expect(requests[0].config.headers.Authorization).toBeUndefined()
  })

  it('triggers exactly ONE refresh on 401 and retries the request', async () => {
    const { adapter, requests } = createMockAdapter()
    apiClient.defaults.adapter = adapter

    // Set initial tokens
    useAuthStore.getState().setSession({
      accessToken: 'old-access-token',
      refreshToken: 'test-refresh-token',
    })

    // Make a request that will return 401
    const promise = apiClient.get('/bands')

    // Reject with 401
    requests[0].reject({
      response: {
        status: 401,
        data: {},
      },
      config: requests[0].config,
    })

    // Wait for the interceptor to trigger a refresh
    await new Promise((resolve) => setTimeout(resolve, 10))

    // Should have TWO requests now: original + refresh
    expect(requests).toHaveLength(2)
    expect(requests[1].config.url).toBe('/auth/refresh')

    // Resolve the refresh with new tokens
    requests[1].resolve({
      status: 200,
      statusText: 'OK',
      data: {
        accessToken: 'new-access-token',
        refreshToken: 'new-refresh-token',
      },
      headers: {},
      config: requests[1].config,
    })

    // Wait for retry
    await new Promise((resolve) => setTimeout(resolve, 10))

    // Should have THREE requests now: original + refresh + retry
    expect(requests).toHaveLength(3)
    expect(requests[2].config.url).toBe('/bands')
    expect(requests[2].config.headers.Authorization).toBe(
      'Bearer new-access-token'
    )

    // Resolve the retry
    requests[2].resolve({
      status: 200,
      statusText: 'OK',
      data: { items: [] },
      headers: {},
      config: requests[2].config,
    })

    await promise
  })

  it('triggers exactly ONE refresh for concurrent 401s', async () => {
    const { adapter, requests } = createMockAdapter()
    apiClient.defaults.adapter = adapter

    useAuthStore.getState().setSession({
      accessToken: 'old-access-token',
      refreshToken: 'test-refresh-token',
    })

    // Make TWO concurrent requests that will both return 401
    const promise1 = apiClient.get('/bands')
    const promise2 = apiClient.get('/customers')

    // Reject both with 401
    requests[0].reject({
      response: { status: 401, data: {} },
      config: requests[0].config,
    })
    requests[1].reject({
      response: { status: 401, data: {} },
      config: requests[1].config,
    })

    await new Promise((resolve) => setTimeout(resolve, 10))

    // Should have THREE requests: 2 original + 1 refresh (not 2 refreshes)
    expect(requests).toHaveLength(3)
    expect(requests[2].config.url).toBe('/auth/refresh')

    // Resolve the refresh
    requests[2].resolve({
      status: 200,
      statusText: 'OK',
      data: {
        accessToken: 'new-access-token',
        refreshToken: 'new-refresh-token',
      },
      headers: {},
      config: requests[2].config,
    })

    await new Promise((resolve) => setTimeout(resolve, 10))

    // Should have FIVE requests: 2 original + 1 refresh + 2 retries
    expect(requests).toHaveLength(5)

    // Resolve both retries
    requests[3].resolve({
      status: 200,
      statusText: 'OK',
      data: { items: [] },
      headers: {},
      config: requests[3].config,
    })
    requests[4].resolve({
      status: 200,
      statusText: 'OK',
      data: { items: [] },
      headers: {},
      config: requests[4].config,
    })

    await Promise.all([promise1, promise2])
  })

  it('clears session and calls unauthorized handler when refresh fails', async () => {
    const { adapter, requests } = createMockAdapter()
    apiClient.defaults.adapter = adapter

    const unauthorizedHandler = vi.fn()
    setUnauthorizedHandler(unauthorizedHandler)

    useAuthStore.getState().setSession({
      accessToken: 'old-access-token',
      refreshToken: 'test-refresh-token',
      user: {
        id: 'test-user-id',
        email: 'test@test.com',
        fullName: 'Test User',
        role: 'admin',
        phone: null,
      },
    })

    // Make a request that will return 401
    const promise = apiClient.get('/bands')

    // Reject with 401
    requests[0].reject({
      response: { status: 401, data: {} },
      config: requests[0].config,
    })

    await new Promise((resolve) => setTimeout(resolve, 10))

    // Reject the refresh request
    requests[1].reject({
      response: { status: 401, data: {} },
      config: requests[1].config,
    })

    await new Promise((resolve) => setTimeout(resolve, 10))

    // Session should be cleared
    const state = useAuthStore.getState()
    expect(state.user).toBeNull()
    expect(state.accessToken).toBeNull()
    expect(state.status).toBe('unauthenticated')

    // Unauthorized handler should be called
    expect(unauthorizedHandler).toHaveBeenCalledTimes(1)

    // Original request should reject
    await expect(promise).rejects.toBeDefined()
  })
})
