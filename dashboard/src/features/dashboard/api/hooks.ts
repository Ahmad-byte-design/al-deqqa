import { useQuery } from '@tanstack/react-query'
import { listAdminBookings, listAdminUsers, listBands } from './dashboard.api'
import { dashboardKeys } from './keys'

export function useDashboardBookingsQuery() {
  return useQuery({
    queryKey: dashboardKeys.bookings(),
    queryFn: () => listAdminBookings({ page: 1, limit: 5 }),
  })
}

export function useDashboardUsersQuery() {
  return useQuery({
    queryKey: dashboardKeys.users(),
    queryFn: () => listAdminUsers({ page: 1, limit: 1 }),
  })
}

export function useDashboardBandsQuery() {
  return useQuery({
    queryKey: dashboardKeys.bands(),
    queryFn: listBands,
  })
}
