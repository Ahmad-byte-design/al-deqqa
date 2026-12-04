import axios, {
  AxiosError,
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from 'axios'
import { env } from '@/app/config'
import { useAuthStore } from '@/features/auth/store/auth-store'
import type { AuthSession } from '@/features/auth/types'
import { ApiError } from './api-error'

const REQUEST_TIMEOUT_MS = 15_000

export const apiClient: AxiosInstance = axios.create({
  baseURL: env.VITE_API_BASE_URL,
  timeout: REQUEST_TIMEOUT_MS,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
  withCredentials: false,
})

function isPublicAuthRequest(url: string | undefined): boolean {
  if (!url) return false
  return (
    url.includes('/auth/login') ||
    url.includes('/auth/register') ||
    url.includes('/auth/refresh')
  )
}

/** Endpoints whose 401 must not trigger a token refresh (avoids loops). */
function isRefreshExcluded(url: string | undefined): boolean {
  return isPublicAuthRequest(url) || Boolean(url?.includes('/auth/logout'))
}

/** NestJS returns `{ message: string | string[], error, statusCode }`. */
function resolveMessage(data: unknown, fallback: string): string {
  if (typeof data === 'string' && data.trim()) return data

  if (data && typeof data === 'object') {
    const message = (data as { message?: unknown }).message
    if (Array.isArray(message)) {
      const messages = message.filter(
        (entry): entry is string => typeof entry === 'string' && entry.length > 0,
      )
      if (messages.length > 0) return messages.join(', ')
    }
    if (typeof message === 'string' && message.trim()) return message
  }

  return fallback
}

function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error

  if (error instanceof AxiosError) {
    const status = error.response?.status
    const data = error.response?.data

    return new ApiError({
      message: resolveMessage(data, error.message || 'Unexpected API error'),
      code: (data as { code?: string } | undefined)?.code ?? error.code,
      status,
      details: data,
    })
  }

  return new ApiError({
    message: error instanceof Error ? error.message : 'Unknown error',
  })
}

apiClient.interceptors.request.use((config) => {
  if (!isPublicAuthRequest(config.url)) {
    const token = useAuthStore.getState().accessToken
    if (token) config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

let refreshPromise: Promise<AuthSession> | null = null

async function refreshSession(): Promise<AuthSession> {
  const { refreshToken } = useAuthStore.getState()
  if (!refreshToken) throw new ApiError({ message: 'Missing refresh token' })

  const { data } = await apiClient.post<AuthSession>('/auth/refresh', {
    refreshToken,
  })
  useAuthStore.getState().setSession(data, useAuthStore.getState().persisted)
  return data
}

apiClient.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (axios.isCancel(error)) {
      return Promise.reject(error)
    }

    if (error instanceof AxiosError) {
      const originalRequest = error.config as
        | (InternalAxiosRequestConfig & { _retry?: boolean })
        | undefined

      // A 401 on a normal request means the access token expired: refresh once
      // and replay the request. Concurrent failures share one refresh call.
      if (
        error.response?.status === 401 &&
        originalRequest &&
        !originalRequest._retry &&
        !isRefreshExcluded(originalRequest.url)
      ) {
        originalRequest._retry = true

        try {
          refreshPromise ??= refreshSession().finally(() => {
            refreshPromise = null
          })
          const session = await refreshPromise
          originalRequest.headers.Authorization = `Bearer ${session.accessToken}`
          return apiClient(originalRequest)
        } catch (refreshError) {
          useAuthStore.getState().reset()
          return Promise.reject(toApiError(refreshError))
        }
      }
    }

    return Promise.reject(toApiError(error))
  },
)
