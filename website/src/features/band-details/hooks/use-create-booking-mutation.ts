import { useMutation, useQueryClient } from '@tanstack/react-query'
import { bookingKeys, createBooking } from '@/shared/api'
import type { CreateBookingPayload } from '@/shared/api'

export function useCreateBookingMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: CreateBookingPayload) => createBooking(payload),
    onSuccess: (booking) => {
      // Seed the detail cache from the create response, then refresh the
      // reservations list so the new booking appears immediately.
      queryClient.setQueryData(bookingKeys.detail(booking.id), booking)
      void queryClient.invalidateQueries({ queryKey: bookingKeys.lists() })
    },
  })
}
