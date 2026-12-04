import { apiClient } from '@/lib/api'
import type { PaginatedBookings, PaginatedUsers } from '../types'
import type { Band } from '@/features/bands/types'

interface ListBookingsParams {
  page?: number
  limit?: number
}

interface ListUsersParams {
  page?: number
  limit?: number
}

export async function listAdminBookings(
  params: ListBookingsParams
): Promise<PaginatedBookings> {
  const { data } = await apiClient.get<PaginatedBookings>('/admin/bookings', {
    params,
  })
  return data
}

export async function listAdminUsers(
  params: ListUsersParams
): Promise<PaginatedUsers> {
  const { data } = await apiClient.get<PaginatedUsers>('/admin/users', {
    params,
  })
  return data
}

export async function listBands(): Promise<Band[]> {
  const { data } = await apiClient.get<Band[]>('/bands')
  return data
}
