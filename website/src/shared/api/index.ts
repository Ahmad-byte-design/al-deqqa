export { apiClient } from './axios'
export { ApiError, getApiErrorMessage, isApiError } from './api-error'
export type { ApiErrorPayload } from './api-error'
export { bandKeys, catalogKeys } from './query-keys'
export {
  apiNumber,
  cancelBooking,
  confirmBooking,
  createBooking,
  fetchBand,
  fetchBands,
  fetchBookingStatuses,
  fetchEventTypes,
  fetchMyBookings,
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
  ApiBooking,
  ApiBookingStatus,
  ApiEventType,
  ApiLookup,
  ApiPaginated,
  ApiPerformance,
  ApiPerformanceType,
  ApiTheme,
  ApiThemeStyle,
  CreateBookingPayload,
} from './catalog.api'
