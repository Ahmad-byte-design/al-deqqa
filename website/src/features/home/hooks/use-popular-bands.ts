import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useAuthStore } from '@/features/auth/store/auth-store'
import { bandKeys } from '@/shared/api'
import {
  fetchBands,
  resolveBandMediaUrl,
  type ApiBand,
} from '../api/bands.api'
import { bands as fallbackBands } from '../data/home-content'
import type { PopularBandItem } from '../types/home.types'

/** The home design is a single three-column row. */
const POPULAR_BANDS_LIMIT = 3

function formatRating(value: number | null | undefined): string | null {
  if (typeof value !== 'number' || !Number.isFinite(value)) return null
  return value.toFixed(1)
}

/**
 * Prices come back as decimal strings such as "350.00". Keep Latin digits so
 * the amount matches the existing `$` price treatment in both locales.
 */
function formatPrice(value: string | number | null | undefined): string | null {
  if (value === null || value === undefined || value === '') return null

  const amount = Number(value)
  if (!Number.isFinite(amount)) return null

  return new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(amount)
}

/**
 * `GET /api/v1/bands` currently requires a bearer token, so anonymous visitors
 * keep the local fallback content. Once the endpoint is public (or the visitor
 * is signed in) the same cards render live backend data.
 */
export function usePopularBands(): PopularBandItem[] {
  const { t } = useTranslation('common')
  const isAuthenticated = useAuthStore((state) => Boolean(state.accessToken))

  const { data } = useQuery({
    queryKey: bandKeys.list(),
    queryFn: ({ signal }) => fetchBands(signal),
    // The endpoint is bearer-protected today; do not fire a doomed anonymous
    // request from the public home page. Remove this guard once `/bands` is
    // exposed publicly (or point this at a public home endpoint).
    enabled: isAuthenticated,
    staleTime: 5 * 60_000,
  })

  const fallbackItems = useMemo<PopularBandItem[]>(
    () =>
      fallbackBands.map((band) => ({
        id: band.id,
        detailId: band.id,
        name: t(band.nameKey),
        description: t(band.descriptionKey),
        rating: band.rating,
        price: t(band.priceKey),
        imageSrc: band.src,
        imageAlt: t(band.altKey),
        imageWidth: band.width,
        imageHeight: band.height,
      })),
    [t],
  )

  return useMemo<PopularBandItem[]>(() => {
    if (!data || data.length === 0) return fallbackItems

    return data.slice(0, POPULAR_BANDS_LIMIT).map((band, index) =>
      mapApiBand(band, index, fallbackItems, t),
    )
  }, [data, fallbackItems, t])
}

function pickFallback(
  fallbackItems: PopularBandItem[],
  index: number,
): PopularBandItem {
  const fallback = fallbackItems[index % fallbackItems.length]
  if (!fallback) {
    throw new Error('Popular band fallback content is missing')
  }
  return fallback
}

function mapApiBand(
  band: ApiBand,
  index: number,
  fallbackItems: PopularBandItem[],
  t: (key: string, options?: Record<string, unknown>) => string,
): PopularBandItem {
  const fallback = pickFallback(fallbackItems, index)
  const mediaUrl = band.media?.find((item) => Boolean(item.mediaUrl))?.mediaUrl
  const name = band.name?.trim() || fallback.name
  const price = formatPrice(band.basePrice)

  return {
    id: band.id,
    detailId: band.id || fallback.id,
    name,
    description: band.description?.trim() || fallback.description,
    rating: formatRating(band.properties?.rating) ?? fallback.rating,
    price: price ? t('home.bands.startingFrom', { price }) : fallback.price,
    imageSrc: mediaUrl ? resolveBandMediaUrl(mediaUrl) : fallback.imageSrc,
    imageAlt: name,
    imageWidth: fallback.imageWidth,
    imageHeight: fallback.imageHeight,
  }
}
