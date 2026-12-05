import { env } from '@/app/config'
import { apiClient } from './axios'
import { isApiError } from './api-error'

/** DTOs mirrored from the backend OpenAPI contract. */
export interface ApiBandProperties {
  rating?: number | null
  reviewCount?: number | null
  availability?: string | null
  [key: string]: unknown
}

export interface ApiBandMedia {
  id?: string
  bandId?: string
  mediaUrl: string
  mediaType?: 'image' | 'video'
}

export interface ApiBandSong {
  id: string
  title: string
  performanceTypeId?: string | null
  performanceTypeName?: string | null
}

/** Nest/TypeORM can serialize decimals as either strings or numbers. */
type ApiDecimal = string | number

export interface ApiBandPackage {
  id: string
  bandId?: string
  name: string
  description?: string | null
  price: ApiDecimal
  durationMinutes?: number | null
  includedSongsCount?: number | null
  isActive?: boolean
}

export interface ApiBandAddon {
  id: string
  addonId?: string
  name: string
  description?: string | null
  price: ApiDecimal
  isActive?: boolean
}

export interface ApiBandContact {
  id?: string
  contactType?: string | null
  contactValue?: string | null
}

export interface ApiLookup {
  id: string
  name: string
}

export interface ApiPerformanceType {
  id: string
  name: string
  description?: string | null
}

export interface ApiBand {
  id: string
  name: string
  description: string | null
  bandType?: string | null
  basePrice?: ApiDecimal | null
  bandComposition?: string | null
  memberCount?: number | null
  genreId?: string | null
  categoryId?: string | null
  genre?: ApiLookup | null
  category?: ApiLookup | null
  properties?: ApiBandProperties | null
  media?: ApiBandMedia[] | null
  songs?: ApiBandSong[] | null
  packages?: ApiBandPackage[] | null
  addons?: ApiBandAddon[] | null
  contacts?: ApiBandContact[] | null
  performanceTypes?: ApiPerformanceType[] | null
  createdAt?: string
  updatedAt?: string
}

export interface ApiEventType {
  id: string
  name: string
}

export interface ApiThemeStyle {
  id: string
  name: string
  theme?: { id: string; name: string } | null
}

export interface ApiTheme {
  id: string
  name: string
  styles?: ApiThemeStyle[] | null
}

export interface ApiPerformance {
  id: string
  name: string
  durationMinutes?: number | null
  defaultPerformersCount?: number | null
  estimatedPrice?: string | null
  style?: ApiThemeStyle | null
}

export type ApiBookingStatus =
  | 'pending'
  | 'confirmed'
  | 'rejected'
  | 'cancelled'
  | 'completed'

export interface ApiBooking {
  id: string
  userId: string
  bandId: string
  packageId?: string | null
  eventTypeId: string
  status: ApiBookingStatus
  bookingType: 'package' | 'custom'
  eventDate: string
  startTime: string
  endTime?: string | null
  guestCount: number
  durationMinutes?: number | null
  venueType: string
  venueAddress: string
  totalPrice: string
  depositAmount: string
  specialRequest?: string | null
  extraSongRequest?: string | null
  createdAt: string
  updatedAt: string
}

export interface ApiPaginated<T> {
  items: T[]
  total: number
  page: number
  limit: number
}

export interface CreateBookingPayload {
  bookingType: 'package' | 'custom'
  bandId: string
  eventTypeId: string
  eventDate: string
  startTime: string
  guestCount: number
  venueType: string
  venueAddress: string
  durationMinutes?: number
  packageId?: string
  specialRequest?: string
  extraSongRequest?: string
  songIds?: string[]
  addons?: { addonId: string; quantity: number }[]
}

const ABSOLUTE_URL_PATTERN = /^https?:\/\//i

/**
 * Media paths are root-relative (`/uploads/...`). The Vite proxy handles them
 * in development; deployed builds resolve them against the configured API host.
 */
export function resolveApiMediaUrl(mediaUrl: string): string {
  if (!mediaUrl || ABSOLUTE_URL_PATTERN.test(mediaUrl)) return mediaUrl

  if (ABSOLUTE_URL_PATTERN.test(env.VITE_API_BASE_URL)) {
    return new URL(mediaUrl, new URL(env.VITE_API_BASE_URL).origin).toString()
  }

  return mediaUrl
}

/** Backend decimals arrive as strings; keep the UI numeric models unchanged. */
export function apiNumber(value: string | number | null | undefined): number | null {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : null
  }
  if (typeof value !== 'string' || value.trim() === '') return null

  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : null
}

export async function fetchBands(signal?: AbortSignal): Promise<ApiBand[]> {
  const { data } = await apiClient.get<ApiBand[]>('/bands', { signal })
  return Array.isArray(data) ? data : []
}

export async function fetchBand(
  bandId: string,
  signal?: AbortSignal,
): Promise<ApiBand | null> {
  try {
    const { data } = await apiClient.get<ApiBand>(
      `/bands/${encodeURIComponent(bandId)}`,
      { signal },
    )
    return data ?? null
  } catch (error: unknown) {
    if (isApiError(error) && error.status === 404) return null
    throw error
  }
}

export async function fetchEventTypes(): Promise<ApiEventType[]> {
  const { data } = await apiClient.get<ApiEventType[]>('/event-types')
  return Array.isArray(data) ? data : []
}

export async function fetchThemes(): Promise<ApiTheme[]> {
  const { data } = await apiClient.get<ApiTheme[]>('/event-customization/themes')
  return Array.isArray(data) ? data : []
}

export async function fetchPerformances(): Promise<ApiPerformance[]> {
  const { data } = await apiClient.get<ApiPerformance[]>(
    '/event-customization/performances',
  )
  return Array.isArray(data) ? data : []
}

export async function fetchMyBookings(): Promise<ApiBooking[]> {
  const { data } = await apiClient.get<ApiPaginated<ApiBooking>>('/bookings/me')
  return Array.isArray(data?.items) ? data.items : []
}

export async function fetchBookingStatuses(): Promise<string[]> {
  const { data } = await apiClient.get<{ id: string; name: string }[]>(
    '/booking-statuses',
  )
  return Array.isArray(data) ? data.map((status) => status.name) : []
}

export async function createBooking(payload: CreateBookingPayload): Promise<ApiBooking> {
  const { data } = await apiClient.post<ApiBooking>('/bookings', payload)
  return data
}

export async function cancelBooking(bookingId: string): Promise<void> {
  await apiClient.post(`/bookings/${encodeURIComponent(bookingId)}/cancel`)
}

export async function confirmBooking(bookingId: string): Promise<void> {
  await apiClient.patch(
    `/admin/bookings/${encodeURIComponent(bookingId)}/status`,
    { status: 'confirmed' },
  )
}
