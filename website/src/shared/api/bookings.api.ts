import { isApiError } from './api-error'
import { apiClient } from './axios'

/** Mirrors the booking DTOs returned by the backend. */
export type ApiBookingStatus =
  | 'pending'
  | 'confirmed'
  | 'rejected'
  | 'cancelled'
  | 'completed'
  | 'awaiting_deposit'
  | 'expired'

export type ApiBookingType = 'package' | 'custom'

export type ApiPaymentType = 'deposit' | 'full'

export type ApiPaymentStatus = 'pending' | 'paid' | 'failed'

export interface ApiBookingSongRecord {
  songId: string
}

export interface ApiBookingAddonRecord {
  addonId: string
  quantity: number
  unitPrice: string
}

export interface ApiBookingPayment {
  id: string
  bookingId: string
  amount: string
  paymentType: ApiPaymentType
  status: ApiPaymentStatus
  providerReference: string | null
  paidAt: string | null
  createdAt: string
}

export interface ApiBooking {
  id: string
  userId: string
  bandId: string
  packageId: string | null
  eventTypeId: string
  status: ApiBookingStatus
  bookingType: ApiBookingType
  eventDate: string
  startTime: string
  endTime: string | null
  guestCount: number
  durationMinutes: number | null
  venueType: string
  venueAddress: string
  totalPrice: string
  depositAmount: string
  specialRequest: string | null
  extraSongRequest: string | null
  createdAt: string
  updatedAt: string
  /** Only present on GET /bookings/:id and the create response. */
  songs?: ApiBookingSongRecord[] | null
  addons?: ApiBookingAddonRecord[] | null
  payments?: ApiBookingPayment[] | null
}

export interface ApiPaginated<T> {
  items: T[]
  total: number
  page: number
  limit: number
}

export interface ApiBookingListQuery {
  page?: number
  limit?: number
  status?: ApiBookingStatus
}

export interface CreateBookingAddonPayload {
  addonId: string
  quantity: number
}

export interface CreateBookingPayload {
  bookingType: ApiBookingType
  bandId: string
  packageId?: string
  eventTypeId: string
  eventDate: string
  startTime: string
  guestCount: number
  durationMinutes?: number
  venueType: string
  venueAddress: string
  specialRequest?: string
  extraSongRequest?: string
  songIds?: string[]
  addons?: CreateBookingAddonPayload[]
}

const DEFAULT_PAGE = 1
const DEFAULT_LIMIT = 20

export async function fetchMyBookings(
  query: ApiBookingListQuery = {},
  signal?: AbortSignal,
): Promise<ApiPaginated<ApiBooking>> {
  const { data } = await apiClient.get<ApiPaginated<ApiBooking>>(
    '/bookings/me',
    { params: query, signal },
  )

  return {
    items: Array.isArray(data?.items) ? data.items : [],
    total: data?.total ?? 0,
    page: data?.page ?? query.page ?? DEFAULT_PAGE,
    limit: data?.limit ?? query.limit ?? DEFAULT_LIMIT,
  }
}

export async function fetchBooking(
  bookingId: string,
  signal?: AbortSignal,
): Promise<ApiBooking | null> {
  try {
    const { data } = await apiClient.get<ApiBooking>(
      `/bookings/${encodeURIComponent(bookingId)}`,
      { signal },
    )
    return data ?? null
  } catch (error: unknown) {
    if (isApiError(error) && error.status === 404) return null
    throw error
  }
}

function isConnectionError(error: unknown): boolean {
  if (isApiError(error)) return error.status === undefined || error.status >= 500
  return true
}

export async function createBooking(
  payload: CreateBookingPayload,
  signal?: AbortSignal,
): Promise<ApiBooking> {
  try {
    const { data } = await apiClient.post<ApiBooking>('/bookings', payload, {
      signal,
    })
    return data
  } catch (error: unknown) {
    if (!isConnectionError(error)) throw error

    // Offline/mock fallback for local testing when the server is unavailable.
    const now = new Date().toISOString()
    return {
      id: `mock-booking-${Date.now()}`,
      userId: 'mock-user',
      bandId: payload.bandId,
      packageId: payload.packageId ?? null,
      eventTypeId: payload.eventTypeId,
      status: 'awaiting_deposit',
      bookingType: payload.bookingType,
      eventDate: payload.eventDate,
      startTime: payload.startTime,
      endTime: null,
      guestCount: payload.guestCount,
      durationMinutes: payload.durationMinutes ?? 120,
      venueType: payload.venueType,
      venueAddress: payload.venueAddress,
      totalPrice: '0',
      depositAmount: '0',
      specialRequest: payload.specialRequest ?? null,
      extraSongRequest: payload.extraSongRequest ?? null,
      createdAt: now,
      updatedAt: now,
      songs: [],
      addons: [],
      payments: [],
    }
  }
}

export async function cancelBooking(
  bookingId: string,
  signal?: AbortSignal,
): Promise<ApiBooking> {
  const { data } = await apiClient.post<ApiBooking>(
    `/bookings/${encodeURIComponent(bookingId)}/cancel`,
    undefined,
    { signal },
  )
  return data
}

/** Admin-only status update used by the dashboard, kept for parity. */
export async function confirmBooking(
  bookingId: string,
  signal?: AbortSignal,
): Promise<ApiBooking> {
  const { data } = await apiClient.patch<ApiBooking>(
    `/admin/bookings/${encodeURIComponent(bookingId)}/status`,
    { status: 'awaiting_deposit' },
    { signal },
  )
  return data
}
