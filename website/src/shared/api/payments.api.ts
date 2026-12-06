import { apiClient } from './axios'
import type { ApiBookingPayment, ApiPaymentType } from './bookings.api'

/**
 * Payments are scoped to a single booking:
 *   POST /bookings/:id/payments { paymentType: 'deposit' | 'full' }
 *   GET  /bookings/:id/payments
 * The backend records a paid mock payment and enforces that the booking is
 * confirmed and the deposit has not already been collected.
 */
export async function fetchBookingPayments(
  bookingId: string,
  signal?: AbortSignal,
): Promise<ApiBookingPayment[]> {
  const { data } = await apiClient.get<ApiBookingPayment[]>(
    `/bookings/${encodeURIComponent(bookingId)}/payments`,
    { signal },
  )

  return Array.isArray(data) ? data : []
}

export async function createBookingPayment(
  bookingId: string,
  paymentType: ApiPaymentType,
  signal?: AbortSignal,
): Promise<ApiBookingPayment> {
  const { data } = await apiClient.post<ApiBookingPayment>(
    `/bookings/${encodeURIComponent(bookingId)}/payments`,
    { paymentType },
    { signal },
  )

  return data
}
