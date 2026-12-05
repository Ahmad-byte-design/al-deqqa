export { apiClient } from './axios'
export { ApiError, getApiErrorMessage, isApiError } from './api-error'
export type { ApiErrorPayload } from './api-error'
export { bandKeys, bookingKeys, catalogKeys } from './query-keys'
export {
  cancelBooking,
  confirmBooking,
  createBooking,
  fetchBooking,
  fetchMyBookings,
} from './bookings.api'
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
