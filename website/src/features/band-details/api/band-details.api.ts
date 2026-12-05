import { apiNumber, resolveApiMediaUrl } from '@/shared/api'
import type { ApiBand } from '@/shared/api'
import type { BandDetail } from '../types/band-details.types'

/** Accept any UUID version (v4 today, but v7 is increasingly common). */
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

export function isBackendBandId(bandId: string | undefined): boolean {
  return Boolean(bandId && UUID_PATTERN.test(bandId))
}

/** Backend values are layered over the existing design detail, not vice versa. */
export function mapApiBandToDetail(band: ApiBand, fallback: BandDetail): BandDetail {
  const images = (band.media ?? []).filter(
    (item) => Boolean(item.mediaUrl) && item.mediaType !== 'video',
  )
  const mainImage = images[0]
  const thumbnailImages = images.slice(1, 4)
  const packages = band.packages ?? []
  const activePackage =
    packages.find((item) => item.isActive !== false) ?? packages[0]

  const withMedia = (
    image: BandDetail['gallery']['main'],
    mediaUrl: string | undefined,
  ): BandDetail['gallery']['main'] =>
    mediaUrl
      ? {
          ...image,
          src: resolveApiMediaUrl(mediaUrl),
          alt: band.name?.trim() || undefined,
        }
      : image

  return {
    ...fallback,
    id: band.id,
    backendId: band.id,
    name: band.name?.trim() || undefined,
    description: band.description?.trim() || undefined,
    availability: band.properties?.availability?.trim() || undefined,
    rating:
      typeof band.properties?.rating === 'number'
        ? band.properties.rating
        : fallback.rating,
    reviewCount:
      typeof band.properties?.reviewCount === 'number'
        ? band.properties.reviewCount
        : fallback.reviewCount,
    price:
      apiNumber(band.basePrice) ??
      apiNumber(activePackage?.price) ??
      fallback.price,
    apiSongs: band.songs ?? [],
    apiAddons: band.addons ?? [],
    apiPackages: packages,
    gallery: {
      ...fallback.gallery,
      main: withMedia(fallback.gallery.main, mainImage?.mediaUrl),
      thumbnails: fallback.gallery.thumbnails.map((image, index) =>
        withMedia(image, thumbnailImages[index]?.mediaUrl),
      ),
    },
  }
}
