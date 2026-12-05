import { useQuery } from '@tanstack/react-query'
import { useAuthStore } from '@/features/auth/store/auth-store'
import { catalogKeys, fetchEventTypes } from '@/shared/api'
import type { ApiEventType } from '@/shared/api'

/** `GET /event-types` is bearer-protected; anonymous visitors get no options. */
export function useEventTypes(): ApiEventType[] {
  const isAuthenticated = useAuthStore((state) => Boolean(state.accessToken))

  const { data } = useQuery({
    queryKey: catalogKeys.eventTypes,
    queryFn: ({ signal }) => fetchEventTypes(signal),
    enabled: isAuthenticated,
    staleTime: 5 * 60_000,
  })

  return data ?? []
}
