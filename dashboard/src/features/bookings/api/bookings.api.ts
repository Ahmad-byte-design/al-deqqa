import { apiClient } from '@/lib/api'
import type {
  Booking,
  PaginatedBookings,
  UpdateBookingStatusRequest,
  QuoteBookingRequest,
  BookingsFilters,
} from '../types'

export async function listBookings(
  filters: BookingsFilters
): Promise<PaginatedBookings> {
  // Build query params, omitting undefined values
  const params: Record<string, string> = {}

  if (filters.page !== undefined) {
    params.page = String(filters.page)
  }
  if (filters.limit !== undefined) {
    params.limit = String(filters.limit)
  }
  if (filters.status && filters.status !== 'all') {
    params.status = filters.status
  }
  if (filters.bandId) {
    params.bandId = filters.bandId
  }
  if (filters.userId) {
    params.userId = filters.userId
  }
  if (filters.fromDate) {
    params.fromDate = filters.fromDate
  }
  if (filters.toDate) {
    params.toDate = filters.toDate
  }

  const { data } = await apiClient.get<PaginatedBookings>('/admin/bookings', {
    params,
  })

  return data
}

export async function updateBookingStatus(
  bookingId: string,
  request: UpdateBookingStatusRequest
): Promise<Booking> {
  const { data } = await apiClient.patch<Booking>(
    `/admin/bookings/${bookingId}/status`,
    request
  )
  return data
}

export async function quoteCustomBooking(
  bookingId: string,
  request: QuoteBookingRequest
): Promise<Booking> {
  const { data } = await apiClient.patch<Booking>(
    `/admin/bookings/${bookingId}/quote`,
    request
  )
  return data
}
