import { fetchBands, resolveApiMediaUrl, apiNumber } from '@/shared/api'
import type { ApiBand } from '@/shared/api'
import type { PackageBand, PackageFilterId } from '../types/packages.types'
import { packageBands as fallbackBands } from '../data/packages-content'

const IMAGE_SIZE = { height: 1024, width: 1536 } as const

function inferFilters(band: ApiBand): PackageFilterId[] {
  const haystack = [band.name, band.bandType, band.bandComposition, band.description]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()

  const filters: PackageFilterId[] = []

  if (/نساء|نسائي|بنات|women|female/.test(haystack)) filters.push('women')
  else if (/رجال|رجالي|شباب|men|male/.test(haystack)) filters.push('men')
  else if (/مختلط|mixed/.test(haystack)) filters.push('mixed')

  if (/شام|sham|levan|dabke|دبك/.test(haystack)) filters.push('shami')
  if (/هند|indian|bolly/.test(haystack)) filters.push('indian')
  if (/كور|korean/.test(haystack)) filters.push('korean')
  if (/دبك|dabke|عراض/.test(haystack)) filters.push('dabkeDance')

  return filters
}

function pickFallback(index: number): PackageBand {
  const fallback = fallbackBands[index % fallbackBands.length] ?? fallbackBands[0]
  if (!fallback) throw new Error('Package fallback content is empty')
  return fallback
}

export function mapBandToPackage(band: ApiBand, index: number): PackageBand {
  const fallback = pickFallback(index)
  const image = band.media?.find((item) => item.mediaUrl)?.mediaUrl
  const filters = inferFilters(band)

  return {
    id: band.id,
    backendId: band.id,
    nameKey: fallback.nameKey,
    descriptionKey: fallback.descriptionKey,
    name: band.name?.trim() || undefined,
    description: band.description?.trim() || undefined,
    filters: filters.length > 0 ? filters : fallback.filters,
    rating: typeof band.properties?.rating === 'number' ? band.properties.rating : fallback.rating,
    startingPrice: apiNumber(band.basePrice) ?? fallback.startingPrice,
    image: {
      ...IMAGE_SIZE,
      src: image ? resolveApiMediaUrl(image) : fallback.image.src,
      altKey: fallback.image.altKey,
      alt: band.name?.trim() || undefined,
    },
  }
}

export async function fetchPackageBands(
  signal?: AbortSignal,
): Promise<PackageBand[]> {
  const bands = await fetchBands(signal)
  return bands.map(mapBandToPackage)
}
