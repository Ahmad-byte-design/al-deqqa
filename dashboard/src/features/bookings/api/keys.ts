import type { BookingsFilters } from '../types'

export const bookingsKeys = {
  all: ['bookings'] as const,
  lists: () => [...bookingsKeys.all, 'list'] as const,
  list: (filters: BookingsFilters) => [...bookingsKeys.lists(), filters] as const,
}
