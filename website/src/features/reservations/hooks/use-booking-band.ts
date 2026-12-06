import { useQuery } from '@tanstack/react-query'
import { useAuthStore } from '@/features/auth/store/auth-store'
import { bandKeys, fetchBand } from '@/shared/api'

/** Loads the band behind a booking so the payment summary can show its live data. */
export function useBookingBand(bandId: string | null | undefined) {
  const isAuthenticated = useAuthStore((state) => Boolean(state.accessToken))

  return useQuery({
    queryKey: bandKeys.detail(bandId ?? ''),
    queryFn: ({ signal }) => fetchBand(bandId as string, signal),
    enabled: Boolean(bandId) && isAuthenticated,
    staleTime: 5 * 60_000,
  })
}
