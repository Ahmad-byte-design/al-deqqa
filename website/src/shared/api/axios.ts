import axios, { AxiosError, type AxiosInstance } from 'axios'
import { env } from '@/app/config'
import { ApiError } from './api-error'

const REQUEST_TIMEOUT_MS = 15_000

export const apiClient: AxiosInstance = axios.create({
  baseURL: env.VITE_API_BASE_URL,
  timeout: REQUEST_TIMEOUT_MS,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
  // Configure credentials according to the backend authentication strategy.
  // For cookie-based auth, set this to true and coordinate CORS/sanctum/csrf as needed.
  withCredentials: false,
})

apiClient.interceptors.request.use((config) => {
  // Integration point: attach auth token/header when the auth mechanism is implemented.
  // Example:
  // const token = authStore.getState().accessToken
  // if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isCancel(error)) {
      return Promise.reject(error)
    }

    if (error instanceof AxiosError) {
      const status = error.response?.status
      const data = error.response?.data as
        | { message?: string; code?: string; errors?: unknown }
        | undefined

      return Promise.reject(
        new ApiError({
          message: data?.message ?? error.message ?? 'Unexpected API error',
          code: data?.code ?? error.code,
          status,
          details: data?.errors ?? data,
        }),
      )
    }

    return Promise.reject(
      new ApiError({
        message: error instanceof Error ? error.message : 'Unknown error',
      }),
    )
  },
)
