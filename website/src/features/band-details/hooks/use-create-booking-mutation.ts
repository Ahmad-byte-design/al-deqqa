import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createBooking } from '@/shared/api'
import type { CreateBookingPayload } from '@/shared/api'

export function useCreateBookingMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: CreateBookingPayload) => createBooking(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['bookings'] })
    },
  })
}
