import { QueryClient, type DefaultOptions } from '@tanstack/react-query'
import { isApiError } from '@/shared/api'

const NON_RETRYABLE_STATUSES = new Set([400, 401, 403, 404, 422])

function shouldRetry(failureCount: number, error: unknown): boolean {
  if (failureCount >= 2) return false
  if (isApiError(error) && error.status && NON_RETRYABLE_STATUSES.has(error.status)) {
    return false
  }
  return true
}

const defaultOptions: DefaultOptions = {
  queries: {
    staleTime: 60_000,
    gcTime: 5 * 60_000,
    retry: shouldRetry,
    refetchOnWindowFocus: false,
  },
  mutations: {
    retry: false,
  },
}

export function createQueryClient(): QueryClient {
  return new QueryClient({ defaultOptions })
}

export const queryClient = createQueryClient()
