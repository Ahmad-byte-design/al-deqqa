import type { Paginated } from '@/types'

// Booking status enum - matches backend
export enum BookingStatus {
  PENDING = 'pending',
  AWAITING_DEPOSIT = 'awaiting_deposit',
  CONFIRMED = 'confirmed',
  REJECTED = 'rejected',
  CANCELLED = 'cancelled',
  COMPLETED = 'completed',
}

// Booking type enum
export enum BookingType {
  PACKAGE = 'package',
  CUSTOM = 'custom',
}

// Venue type enum
export enum VenueType {
  INDOOR = 'indoor',
  OUTDOOR = 'outdoor',
}

// Full booking interface from backend
export interface Booking {
  id: string
  userId: string
  bandId: string
  packageId: string | null
  eventTypeId: string | null
  status: BookingStatus
  bookingType: BookingType
  eventDate: string
  startTime: string
  endTime: string
  guestCount: number
  durationMinutes: number
  venueType: VenueType
  venueAddress: string
  totalPrice: number
  depositAmount: number
  specialRequest: string | null
  extraSongRequest: string | null
  createdAt: string
  updatedAt: string
}

export type PaginatedBookings = Paginated<Booking>

// Status update request
export interface UpdateBookingStatusRequest {
  status: 'awaiting_deposit' | 'rejected' | 'completed'
}

// Quote request for custom bookings
export interface QuoteBookingRequest {
  totalPrice: string
  depositAmount: string
}

// Filters for bookings list
export interface BookingsFilters {
  page?: number
  limit?: number
  status?: BookingStatus | 'all'
  bandId?: string
  userId?: string
  fromDate?: string
  toDate?: string
}
