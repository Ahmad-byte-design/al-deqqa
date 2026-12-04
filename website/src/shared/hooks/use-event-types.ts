import { useQuery } from '@tanstack/react-query'
import { useAuthStore } from '@/features/auth/store/auth-store'
import { fetchEventTypes } from '@/shared/api'
import type { ApiEventType } from '@/shared/api'

/** `GET /event-types` is bearer-protected; fall back to an empty list. */
export function useEventTypes(): ApiEventType[] {
  const isAuthenticated = useAuthStore((state) => Boolean(state.accessToken))

  const { data } = useQuery({
    queryKey: ['catalog', 'event-types'],
    queryFn: fetchEventTypes,
    enabled: isAuthenticated,
    staleTime: 5 * 60_000,
  })

  return data ?? []
}
