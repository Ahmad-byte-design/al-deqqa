/**
 * Query-key factory shared by every feature that reads the band catalog.
 * Keeping one source means a list/detail invalidation refreshes home,
 * packages and band details together instead of per-feature caches.
 */
export const bandKeys = {
  all: ['catalog', 'bands'] as const,
  lists: () => [...bandKeys.all, 'list'] as const,
  list: () => [...bandKeys.lists()] as const,
  details: () => [...bandKeys.all, 'detail'] as const,
  detail: (bandId: string) => [...bandKeys.details(), bandId] as const,
}

export const catalogKeys = {
  eventTypes: ['catalog', 'event-types'] as const,
  themes: ['catalog', 'themes'] as const,
  performances: ['catalog', 'performances'] as const,
  bookingStatuses: ['catalog', 'booking-statuses'] as const,
}
