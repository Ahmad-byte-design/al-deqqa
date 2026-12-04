import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { cancelBooking } from '@/shared/api'
import { fetchReservations } from '../api/reservations.api'

export function useReservations() {
  return useQuery({
    queryKey: ['bookings', 'me'],
    queryFn: fetchReservations,
    staleTime: 30_000,
  })
}

export function useCancelReservationMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (bookingId: string) => cancelBooking(bookingId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['bookings'] })
    },
  })
}
