import { useQuery } from '@tanstack/react-query'
import { useAuthStore } from '@/features/auth/store/auth-store'
import { bookingKeys, fetchBooking } from '@/shared/api'

/**
 * `GET /bookings/:id` is bearer-protected and scoped to the signed-in user.
 * Used by the success screen after a booking is created.
 */
export function useBookingDetail(bookingId: string | null | undefined) {
  const isAuthenticated = useAuthStore((state) => Boolean(state.accessToken))

  return useQuery({
    queryKey: bookingKeys.detail(bookingId ?? ''),
    queryFn: ({ signal }) => fetchBooking(bookingId as string, signal),
    enabled: Boolean(bookingId) && isAuthenticated,
    staleTime: 60_000,
  })
}
