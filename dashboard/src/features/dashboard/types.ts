import type { Paginated } from '@/types'

// Booking types for dashboard
export enum BookingStatus {
  PENDING = 'pending',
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
export interface DashboardUser {
  id: string
  fullName: string
  phone: string
  role: string
}

export type PaginatedUsers = Paginated<DashboardUser>

// Dashboard statistics
export interface DashboardStats {
  totalBookings: number
  totalUsers: number
  totalBands: number
}
