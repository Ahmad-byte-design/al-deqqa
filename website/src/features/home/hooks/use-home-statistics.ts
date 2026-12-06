import { useQuery } from '@tanstack/react-query'
import { fetchHomeStatistics, statisticsKeys } from '@/shared/api'

export function useHomeStatistics() {
  return useQuery({
    queryKey: statisticsKeys.home,
    queryFn: ({ signal }) => fetchHomeStatistics(signal),
    staleTime: 5 * 60_000,
  })
}
