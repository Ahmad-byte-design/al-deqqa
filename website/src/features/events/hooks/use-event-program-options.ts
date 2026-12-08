import { useQuery } from '@tanstack/react-query'
import { useAuthStore } from '@/features/auth/store/auth-store'
import { fetchBands, fetchPerformances } from '@/shared/api'
import { MOCK_BANDS, MOCK_PERFORMANCES } from '../data/event-design-mock-data'

export function useEventProgramOptions(enabled: boolean) {
  const isAuthenticated = useAuthStore((state) => Boolean(state.accessToken))

  const bandsQuery = useQuery({
    queryKey: ['catalog', 'bands', 'event-design'],
    queryFn: ({ signal }) => fetchBands(signal),
    enabled: enabled && isAuthenticated,
    staleTime: 5 * 60_000,
    placeholderData: MOCK_BANDS,
  })

  const performancesQuery = useQuery({
    queryKey: ['catalog', 'performances', 'event-design'],
    queryFn: ({ signal }) => fetchPerformances(signal),
    enabled,
    staleTime: 5 * 60_000,
    placeholderData: MOCK_PERFORMANCES,
  })

  return {
    bandsQuery: {
      ...bandsQuery,
      data: bandsQuery.data?.length ? bandsQuery.data : MOCK_BANDS,
    },
    performancesQuery: {
      ...performancesQuery,
      data: performancesQuery.data?.length ? performancesQuery.data : MOCK_PERFORMANCES,
    },
  }
}
