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
  availability: (bandId: string) =>
    [...bandKeys.detail(bandId), 'availability'] as const,
}

/**
 * Booking caches are split by list query and by id so a cancel/create can
 * refresh the reservations page and any open detail view together.
 */
export const bookingKeys = {
  all: ['bookings'] as const,
  lists: () => [...bookingKeys.all, 'list'] as const,
  list: (query: object = {}) => [...bookingKeys.lists(), query] as const,
  details: () => [...bookingKeys.all, 'detail'] as const,
  detail: (bookingId: string) => [...bookingKeys.details(), bookingId] as const,
  payments: (bookingId: string) => [...bookingKeys.detail(bookingId), 'payments'] as const,
}

export const catalogKeys = {
  eventTypes: ['catalog', 'event-types'] as const,
  themes: ['catalog', 'themes'] as const,
  performances: ['catalog', 'performances'] as const,
  bookingStatuses: ['catalog', 'booking-statuses'] as const,
}

export const reviewKeys = {
  all: ['reviews'] as const,
  band: (bandId: string) => [...reviewKeys.all, 'band', bandId] as const,
}

export const favoriteKeys = {
  all: ['favorites'] as const,
  list: () => [...favoriteKeys.all, 'list'] as const,
}

export const statisticsKeys = {
  home: ['statistics', 'home'] as const,
}
