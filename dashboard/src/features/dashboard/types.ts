import type { AdminUser, Paginated } from '@/types'

// Booking types for dashboard
export enum BookingStatus {
  PENDING = 'pending',
  AWAITING_DEPOSIT = 'awaiting_deposit',
  CONFIRMED = 'confirmed',
  CANCELLED = 'cancelled',
  COMPLETED = 'completed',
}

export interface DashboardBooking {
  id: string
  userId: string
  bandId: string
  status: BookingStatus
  eventDate: string
  startTime: string
  endTime: string
  guestCount: number
  totalPrice: number
  createdAt: string
}

export type PaginatedBookings = Paginated<DashboardBooking>

// User types for dashboard
export type DashboardUser = AdminUser

export type PaginatedUsers = Paginated<DashboardUser>

// Dashboard statistics
export interface DashboardStats {
  totalBookings: number
  totalUsers: number
  totalBands: number
}
