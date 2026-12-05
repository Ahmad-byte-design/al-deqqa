import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuthStore } from '@/features/auth/store/auth-store'
import { bookingKeys, cancelBooking } from '@/shared/api'
import type { ApiBookingListQuery } from '@/shared/api'
import { fetchReservations } from '../api/reservations.api'

/** The reservations page lists the customer's history in one pass. */
const RESERVATIONS_QUERY: ApiBookingListQuery = { limit: 100 }

export function useReservations() {
  const isAuthenticated = useAuthStore((state) => Boolean(state.accessToken))

  return useQuery({
    queryKey: bookingKeys.list(RESERVATIONS_QUERY),
    queryFn: ({ signal }) => fetchReservations(RESERVATIONS_QUERY, signal),
    enabled: isAuthenticated,
    staleTime: 30_000,
  })
}

export function useCancelReservationMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (bookingId: string) => cancelBooking(bookingId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: bookingKeys.all })
    },
  })
}
