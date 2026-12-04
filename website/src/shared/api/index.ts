export { apiClient } from './axios'
export { ApiError, getApiErrorMessage, isApiError } from './api-error'
export type { ApiErrorPayload } from './api-error'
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
  ApiBandMedia,
  ApiBandPackage,
  ApiBandProperties,
  ApiBandSong,
  ApiBooking,
  ApiBookingStatus,
  ApiEventType,
  ApiPaginated,
  ApiPerformance,
  ApiPerformanceType,
  ApiTheme,
  ApiThemeStyle,
  CreateBookingPayload,
} from './catalog.api'
