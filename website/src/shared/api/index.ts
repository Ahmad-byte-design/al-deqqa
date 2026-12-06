export { apiClient } from './axios'
export { ApiError, getApiErrorMessage, isApiError } from './api-error'
export type { ApiErrorPayload } from './api-error'
export { bandKeys, bookingKeys, catalogKeys, favoriteKeys, reviewKeys, statisticsKeys } from './query-keys'
export {
  cancelBooking,
  confirmBooking,
  createBooking,
  fetchBooking,
  fetchMyBookings,
} from './bookings.api'
export { createBookingPayment, fetchBookingPayments } from './payments.api'
export type {
  ApiBooking,
  ApiBookingAddonRecord,
  ApiBookingListQuery,
  ApiBookingPayment,
  ApiBookingSongRecord,
  ApiBookingStatus,
  ApiBookingType,
  ApiPaginated,
  ApiPaymentStatus,
  ApiPaymentType,
  CreateBookingAddonPayload,
  CreateBookingPayload,
} from './bookings.api'
export {
  apiNumber,
  fetchBand,
  fetchBandAvailability,
  fetchBands,
  fetchBookingStatuses,
  fetchEventTypes,
  fetchPerformances,
  fetchThemes,
  resolveApiMediaUrl,
} from './catalog.api'
export type {
  ApiBand,
  ApiBandAddon,
  ApiBandAvailability,
  ApiBandAvailabilitySlot,
  ApiBandContact,
  ApiBandMedia,
  ApiBandPackage,
  ApiBandProperties,
  ApiBandSong,
  ApiEventType,
  ApiLookup,
  ApiPerformance,
  ApiPerformanceType,
  ApiTheme,
  ApiThemeStyle,
} from './catalog.api'

export { createReview, fetchBandReviews } from './reviews.api'
export type {
  ApiBandReview,
  ApiBandReviewsResponse,
  ApiCreatedReview,
  ApiReviewReviewer,
  CreateReviewPayload,
} from './reviews.api'

export { addFavorite, fetchFavorites, removeFavorite } from './favorites.api'
export type { ApiFavorite, ApiFavoriteBand } from './favorites.api'

export { fetchHomeStatistics } from './statistics.api'
export type { ApiHomeStatistics } from './statistics.api'
