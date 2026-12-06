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
  const add = (...ids: PackageFilterId[]) => {
    for (const id of ids) if (!filters.includes(id)) filters.push(id)
  }

  // Gender
  if (/نساء|نسائي|بنات|women|female/.test(haystack)) add('women')
  else if (/رجال|رجالي|شباب|men|male/.test(haystack)) add('men')
  else if (/مختلط|mixed/.test(haystack)) add('mixed')

  // Arabic & Middle Eastern
  if (/شام|sham|levan|دبك|عراض/.test(haystack)) add('arabic-middle-east', 'shami')
  if (/عراض|دبك|dabke/.test(haystack)) add('arabic-middle-east', 'shami', 'arada-dabke')
  if (/مولوي|mawlawi|انشاد|inshad/.test(haystack)) add('arabic-middle-east', 'mawlawiya')
  if (/لبنان|leban/.test(haystack)) add('arabic-middle-east', 'lebanese')
  if (/مصر|egypt|زف/.test(haystack)) add('arabic-middle-east', 'egyptian')
  if (/زف|طبل|zaffa/.test(haystack)) add('arabic-middle-east', 'egyptian', 'zaffa-tabla')
  if (/خليج|gulf|khaleeji/.test(haystack)) add('arabic-middle-east', 'gulf')
  if (/عراق|iraq/.test(haystack)) add('arabic-middle-east', 'iraqi')
  if (/مغرب|morocc|عماري/.test(haystack)) add('arabic-middle-east', 'moroccan')
  if (/عماري|amaria/.test(haystack)) add('arabic-middle-east', 'moroccan', 'amaria')
  if (/كرد|kurd/.test(haystack)) add('arabic-middle-east', 'kurdish')
  if (/ترك|turk/.test(haystack)) add('arabic-middle-east', 'turkish')

  // Asian
  if (/هند|indian|bolly|bhangra|mehndi/.test(haystack)) add('asian', 'indian')
  if (/bolly/.test(haystack)) add('bollywood')
  if (/bhangra|بهانغرا/.test(haystack)) add('bhangra')
  if (/mehndi|مهندي/.test(haystack)) add('mehndi')
  if (/باكستان|pakistan|qawwali|قوالي/.test(haystack)) add('asian', 'pakistani')
  if (/qawwali|قوالي/.test(haystack)) add('qawwali')
  if (/كور|korean|k-pop|kpop/.test(haystack)) add('asian', 'korean')
  if (/k-pop|kpop/.test(haystack)) add('kpop')
  if (/صين|chin|dragon|تنين/.test(haystack)) add('asian', 'chinese')

  // Latin
  if (/سالسا|salsa/.test(haystack)) add('latin', 'salsa')
  if (/باتشاتا|bachata/.test(haystack)) add('latin', 'bachata')
  if (/سامبا|samba/.test(haystack)) add('latin', 'brazilian-samba')
  if (/تانغو|tango/.test(haystack)) add('latin', 'argentine-tango')
  if (/ريغيتون|reggaeton/.test(haystack)) add('latin', 'reggaeton')

  // European & Mediterranean
  if (/يونان|greek|زوربا|zorba/.test(haystack)) add('european-mediterranean', 'greek')
  if (/زوربا|zorba/.test(haystack)) add('zorba')
  if (/إسبان|اسبان|spanish|flamenco|فلامنكو/.test(haystack)) add('european-mediterranean', 'spanish')
  if (/flamenco|فلامنكو/.test(haystack)) add('flamenco')
  if (/إيطال|ايطال|italian|taran/.test(haystack)) add('european-mediterranean', 'italian')
  if (/taran|تارانتيلا/.test(haystack)) add('tarantella')
  if (/بلقان|balkan|hora|هورا/.test(haystack)) add('european-mediterranean', 'balkan')
  if (/hora|هورا/.test(haystack)) add('hora')
  if (/أيرلند|ايرلند|irish/.test(haystack)) add('european-mediterranean', 'irish')
  if (/قوقاز|caucas|شركس|circass|أرمن|armen|جورج|georg/.test(haystack))
    add('european-mediterranean', 'caucasian')

  // African
  if (/أفريق|افريق|afric|amapiano|أمابيانو|نوبي|nubian|afrobeat|أفروبيت/.test(haystack)) add('african')
  if (/طبول|drum/.test(haystack)) add('african', 'african-drums')
  if (/afrobeat|أفروبيت/.test(haystack)) add('african', 'afrobeat')
  if (/نوبي|nubian/.test(haystack)) add('african', 'nubian')
  if (/amapiano|أمابيانو/.test(haystack)) add('african', 'amapiano')

  return filters
}

function pickFallback(index: number): PackageBand {
  const fallback = fallbackBands[index % fallbackBands.length] ?? fallbackBands[0]
  if (!fallback) throw new Error('Package fallback content is empty')
  return fallback
}

export function mapBandToPackage(band: ApiBand, index: number): PackageBand {
  const fallback = pickFallback(index)
  const image = band.media?.find(
    (item) => item.mediaUrl && item.mediaType !== 'video',
  )?.mediaUrl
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
