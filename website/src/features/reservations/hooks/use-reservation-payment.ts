import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuthStore } from '@/features/auth/store/auth-store'
import {
  bookingKeys,
  createBookingPayment,
  fetchBookingPayments,
} from '@/shared/api'
import type { ApiPaymentType } from '@/shared/api'

/** Payment history for a booking, used to detect an already-paid deposit. */
export function useBookingPayments(bookingId: string | null | undefined) {
  const isAuthenticated = useAuthStore((state) => Boolean(state.accessToken))

  return useQuery({
    queryKey: bookingKeys.payments(bookingId ?? ''),
    queryFn: ({ signal }) => fetchBookingPayments(bookingId as string, signal),
    enabled: Boolean(bookingId) && isAuthenticated,
    staleTime: 30_000,
  })
}

export function useCreatePaymentMutation(bookingId: string | null | undefined) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (paymentType: ApiPaymentType) => {
      if (!bookingId) throw new Error('A booking is required to pay')
      return createBookingPayment(bookingId, paymentType)
    },
    onSuccess: () => {
      // A paid deposit changes the detail, the list card and the payment history.
      void queryClient.invalidateQueries({ queryKey: bookingKeys.all })
    },
  })
}
