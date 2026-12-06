import { useQuery } from '@tanstack/react-query'
import { bandKeys, fetchBandAvailability } from '@/shared/api'
import { isBackendBandId } from '../api/band-details.api'

export function useBandAvailability(
  bandId: string | undefined,
  durationMinutes = 120,
) {
  const canFetch = Boolean(bandId && isBackendBandId(bandId))

  return useQuery({
    queryKey: bandKeys.availability(bandId ?? ''),
    queryFn: ({ signal }) =>
      fetchBandAvailability(bandId as string, { durationMinutes }, signal),
    enabled: canFetch,
    staleTime: 60_000,
  })
}
