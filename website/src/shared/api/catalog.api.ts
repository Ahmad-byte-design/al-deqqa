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

const ABSOLUTE_URL_PATTERN = /^https?:\/\//i

/**
 * Media paths are root-relative (`/uploads/...`). The Vite proxy handles them
 * in development; deployed builds resolve them against the configured API host.
 */
export function resolveApiMediaUrl(mediaUrl: string): string {
  if (!mediaUrl || ABSOLUTE_URL_PATTERN.test(mediaUrl)) return mediaUrl
  if (mediaUrl.startsWith('/images/')) return mediaUrl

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

type BandsListResponse =
  | ApiBand[]
  | { items?: ApiBand[]; data?: ApiBand[]; bands?: ApiBand[] }

const MOCK_BANDS: ApiBand[] = [
  {
    id: '11111111-1111-4111-8111-111111111111',
    name: 'فرقة ليالي الشام',
    description: 'عراضة وزفة شامية أصلية تجمع بين الطرب واللمسة العصرية لمناسباتكم.',
    basePrice: 350,
    properties: { rating: 4.9, reviewCount: 42, availability: 'متاح للحجز' },
    media: [{ mediaUrl: '/images/home/bands/leiali-al-sham.png', mediaType: 'image' }],
  },
  {
    id: '22222222-2222-4222-8222-222222222222',
    name: 'فرقة اسطنبول',
    description: 'عروض المولوية على أنغام تركية.',
    basePrice: 325,
    properties: { rating: 4.8, reviewCount: 36, availability: 'متاح للحجز' },
    media: [{ mediaUrl: '/images/home/bands/istanbul.png', mediaType: 'image' }],
  },
  {
    id: '33333333-3333-4333-8333-333333333333',
    name: 'فرقة إيقاع بوليود',
    description: 'عروض راقصة بطابع هندي.',
    basePrice: 330,
    properties: { rating: 4.7, reviewCount: 28, availability: 'متاح للحجز' },
    media: [{ mediaUrl: '/images/home/bands/bollywood.png', mediaType: 'image' }],
  },
]

function isConnectionError(error: unknown): boolean {
  if (isApiError(error)) return error.status === undefined || error.status >= 500
  return true
}

export async function fetchBands(signal?: AbortSignal): Promise<ApiBand[]> {
  try {
    const { data } = await apiClient.get<BandsListResponse>('/bands', { signal })
    if (Array.isArray(data)) return data
    if (data && typeof data === 'object') {
      const wrapped = data as { items?: unknown; data?: unknown; bands?: unknown }
      if (Array.isArray(wrapped.items)) return wrapped.items as ApiBand[]
      if (Array.isArray(wrapped.data)) return wrapped.data as ApiBand[]
      if (Array.isArray(wrapped.bands)) return wrapped.bands as ApiBand[]
    }
    return MOCK_BANDS
  } catch (error: unknown) {
    if (isConnectionError(error)) return MOCK_BANDS
    throw error
  }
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
    return data ?? MOCK_BANDS.find((b) => b.id === bandId) ?? null
  } catch (error: unknown) {
    if (isApiError(error) && error.status === 404) {
      return MOCK_BANDS.find((b) => b.id === bandId) ?? null
    }
    if (isConnectionError(error)) {
      return MOCK_BANDS.find((b) => b.id === bandId) ?? MOCK_BANDS[0] ?? null
    }
    throw error
  }
}

export async function fetchEventTypes(
  signal?: AbortSignal,
): Promise<ApiEventType[]> {
  const { data } = await apiClient.get<ApiEventType[]>('/event-types', {
    signal,
  })
  return Array.isArray(data) ? data : []
}

export async function fetchThemes(signal?: AbortSignal): Promise<ApiTheme[]> {
  const { data } = await apiClient.get<ApiTheme[]>(
    '/event-customization/themes',
    { signal },
  )
  return Array.isArray(data) ? data : []
}

export async function fetchPerformances(
  signal?: AbortSignal,
): Promise<ApiPerformance[]> {
  const { data } = await apiClient.get<ApiPerformance[]>(
    '/event-customization/performances',
    { signal },
  )
  return Array.isArray(data) ? data : []
}

export async function fetchBookingStatuses(
  signal?: AbortSignal,
): Promise<string[]> {
  const { data } = await apiClient.get<{ id: string; name: string }[]>(
    '/booking-statuses',
    { signal },
  )
  return Array.isArray(data) ? data.map((status) => status.name) : []
}

export interface ApiBandAvailabilitySlot {
  startAt: string
  endAt: string
}

export interface ApiBandAvailabilityDay {
  date: string
  availableSlots: ApiBandAvailabilitySlot[]
}

export interface ApiBandAvailability {
  startDate: string
  endDate: string
  durationMinutes: number
  days: ApiBandAvailabilityDay[]
}

function buildMockAvailability(durationMinutes = 120): ApiBandAvailability {
  const start = new Date()
  start.setHours(0, 0, 0, 0)
  const days: ApiBandAvailabilityDay[] = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(start)
    date.setDate(start.getDate() + index)
    const isoDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
    const slots: ApiBandAvailabilitySlot[] = ['16:00', '17:00', '19:00', '20:00', '21:00'].map((time) => {
      const [hh = 0, mm = 0] = time.split(':').map(Number)
      const slotStart = new Date(date)
      slotStart.setHours(hh, mm, 0, 0)
      const slotEnd = new Date(slotStart.getTime() + durationMinutes * 60_000)
      const fmt = (d: Date) => {
        const y = d.getFullYear()
        const mo = String(d.getMonth() + 1).padStart(2, '0')
        const da = String(d.getDate()).padStart(2, '0')
        const h = String(d.getHours()).padStart(2, '0')
        const mi = String(d.getMinutes()).padStart(2, '0')
        return `${y}-${mo}-${da}T${h}:${mi}:00+03:00`
      }
      return { startAt: fmt(slotStart), endAt: fmt(slotEnd) }
    })
    return { date: isoDate, availableSlots: slots }
  })

  return {
    startDate: days[0]?.date ?? '',
    endDate: days[days.length - 1]?.date ?? '',
    durationMinutes,
    days,
  }
}

export async function fetchBandAvailability(
  bandId: string,
  params: { durationMinutes?: number } = {},
  signal?: AbortSignal,
): Promise<ApiBandAvailability> {
  try {
    const { data } = await apiClient.get<ApiBandAvailability>(
      `/bands/${encodeURIComponent(bandId)}/availability`,
      { params, signal },
    )

    const days = Array.isArray(data?.days)
      ? data.days.map((day) => ({
          date: day?.date ?? '',
          availableSlots: Array.isArray(day?.availableSlots)
            ? day.availableSlots
                .filter((slot) => Boolean(slot?.startAt))
                .map((slot) => ({
                  startAt: slot.startAt,
                  endAt: slot.endAt ?? '',
                }))
            : [],
        }))
      : []

    if (days.length > 0) {
      return {
        startDate: data?.startDate ?? days[0]?.date ?? '',
        endDate: data?.endDate ?? days[days.length - 1]?.date ?? '',
        durationMinutes: data?.durationMinutes ?? params.durationMinutes ?? 120,
        days,
      }
    }

    return buildMockAvailability(params.durationMinutes ?? 120)
  } catch (error: unknown) {
    if (isConnectionError(error)) return buildMockAvailability(params.durationMinutes ?? 120)
    throw error
  }
}
