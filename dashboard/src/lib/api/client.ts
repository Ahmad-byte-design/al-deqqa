import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { env } from '@/config/env'
import type { AuthResponse, TokenPair } from '@/types'

export const apiClient = axios.create({
  baseURL: env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
  withCredentials: false,
})

// Unauthorized handler (set by main.tsx to avoid circular imports)
let unauthorizedHandler: (() => void) | null = null

export function setUnauthorizedHandler(handler: () => void) {
  unauthorizedHandler = handler
}

// Track if a refresh is in progress
let isRefreshing = false
let refreshQueue: Array<{
  resolve: (token: string) => void
  reject: (error: unknown) => void
}> = []

// Request interceptor: attach bearer token
apiClient.interceptors.request.use(
  (config) => {
    const isAuthEndpoint =
      config.url?.includes('/auth/login') ||
      config.url?.includes('/auth/refresh')

    if (!isAuthEndpoint) {
      // Get access token from auth store (imported dynamically to avoid circular deps)
      const accessToken = getAccessToken()
      if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`
      }
    }

    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor: handle 401 with silent refresh
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean
    }

    // Handle 401: attempt token refresh
    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry
    ) {
      const isLoginOrRefresh =
        originalRequest.url?.includes('/auth/login') ||
        originalRequest.url?.includes('/auth/refresh')

      if (isLoginOrRefresh) {
        return Promise.reject(error)
      }

      originalRequest._retry = true

      if (isRefreshing) {
        // Queue this request until refresh completes
        return new Promise((resolve, reject) => {
          refreshQueue.push({ resolve, reject })
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`
            return apiClient(originalRequest)
          })
          .catch((err) => Promise.reject(err))
      }

      isRefreshing = true

      try {
        const refreshToken = getRefreshToken()
        if (!refreshToken) {
          throw new Error('No refresh token')
        }

        const { data } = await apiClient.post<TokenPair>('/auth/refresh', {
          refreshToken,
        })

        setTokens(data)

        // Resolve all queued requests
        refreshQueue.forEach((cb) => cb.resolve(data.accessToken))
        refreshQueue = []

        originalRequest.headers.Authorization = `Bearer ${data.accessToken}`
        return apiClient(originalRequest)
      } catch (refreshError) {
        // Refresh failed: clear session and trigger logout
        refreshQueue.forEach((cb) => cb.reject(refreshError))
        refreshQueue = []

        clearSession()
        if (unauthorizedHandler) {
          unauthorizedHandler()
        }

        return Promise.reject(refreshError)
      } finally {
        isRefreshing = false
      }
    }

    return Promise.reject(error)
  }
)

// Helper functions (avoid importing auth-store directly to prevent circular deps)
function getAccessToken(): string | null {
  if (typeof window === 'undefined') return null
  // Access zustand store directly
  const store = (
    window as unknown as {
      __authStore?: { getState: () => { accessToken: string | null } }
    }
  ).__authStore
  return store?.getState().accessToken ?? null
}

function getRefreshToken(): string | null {
  if (typeof window === 'undefined') return null
  try {
    return localStorage.getItem('aldeqqa_refresh_token')
  } catch {
    return null
  }
}

function setTokens(tokens: TokenPair | AuthResponse) {
  if (typeof window === 'undefined') return

  const store = (
    window as unknown as {
      __authStore?: {
        getState: () => { setSession: (data: AuthResponse | TokenPair) => void }
      }
    }
  ).__authStore
  store?.getState().setSession(tokens)
}

function clearSession() {
  if (typeof window === 'undefined') return

  const store = (
    window as unknown as {
      __authStore?: { getState: () => { reset: () => void } }
    }
  ).__authStore
  store?.getState().reset()
}
