import { useQuery } from '@tanstack/react-query'
import { useAuthStore } from '@/features/auth/store/auth-store'
import { fetchBands, fetchPerformances } from '@/shared/api'

export function useEventProgramOptions(enabled: boolean) {
  const isAuthenticated = useAuthStore((state) => Boolean(state.accessToken))

  const bandsQuery = useQuery({
    queryKey: ['catalog', 'bands', 'event-design'],
    queryFn: ({ signal }) => fetchBands(signal),
    enabled: enabled && isAuthenticated,
    staleTime: 5 * 60_000,
  })

  const performancesQuery = useQuery({
    queryKey: ['catalog', 'performances', 'event-design'],
    queryFn: ({ signal }) => fetchPerformances(signal),
    enabled,
    staleTime: 5 * 60_000,
  })

  return { bandsQuery, performancesQuery }
}
