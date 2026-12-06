import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { listBookings, updateBookingStatus, quoteCustomBooking } from './bookings.api'
import { bookingsKeys } from './keys'
import { getErrorMessage } from '@/lib/api'
import type { BookingsFilters } from '../types'

export function useBookingsQuery(filters: BookingsFilters) {
  return useQuery({
    queryKey: bookingsKeys.list(filters),
    queryFn: () => listBookings(filters),
  })
}

export function useUpdateBookingStatusMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      bookingId,
      status,
    }: {
      bookingId: string
      status: 'awaiting_deposit' | 'rejected' | 'completed'
    }) => updateBookingStatus(bookingId, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: bookingsKeys.lists() })
      toast.success('تم تحديث حالة الحجز بنجاح')
    },
    onError: (error) => {
      const message = getErrorMessage(error)
      toast.error(message)
    },
  })
}

export function useQuoteBookingMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      bookingId,
      totalPrice,
      depositAmount,
    }: {
      bookingId: string
      totalPrice: string
      depositAmount: string
    }) => quoteCustomBooking(bookingId, { totalPrice, depositAmount }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: bookingsKeys.lists() })
      toast.success('تم إرسال العرض بنجاح')
    },
    onError: (error) => {
      const message = getErrorMessage(error)
      toast.error(message)
    },
  })
}
