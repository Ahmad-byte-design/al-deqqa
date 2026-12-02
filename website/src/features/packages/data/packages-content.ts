import type {
  PackageBand,
  PackageFilterGroup,
  PackageFilterId,
  PackageFilterOption,
} from '../types/packages.types'

/** Facet chips in the requested order: gender, type, then performance. */
export const packageFilters: PackageFilterOption[] = [
  { group: 'gender', id: 'men', labelKey: 'packages.filters.men' },
  { group: 'gender', id: 'women', labelKey: 'packages.filters.women' },
  { group: 'gender', id: 'mixed', labelKey: 'packages.filters.mixed' },
  { group: 'gender', id: 'anyone', labelKey: 'packages.filters.anyone' },
  { group: 'type', id: 'shami', labelKey: 'packages.filters.shami' },
  { group: 'type', id: 'indian', labelKey: 'packages.filters.indian' },
  { group: 'type', id: 'korean', labelKey: 'packages.filters.korean' },
  {
    group: 'performance',
    id: 'dabkeDance',
    labelKey: 'packages.filters.dabkeDance',
  },
]

const imageSize = { height: 1024, width: 1536 } as const

/** Six packages in the exact order of the supplied Figma grid. */
export const packageBands: PackageBand[] = [
  {
    descriptionKey: 'packages.bands.descriptions.aldqa',
    filters: ['men', 'shami', 'dabkeDance'],
    id: 'aldqa',
    image: {
      ...imageSize,
      altKey: 'packages.bands.alts.aldqa',
      src: '/images/packages/band-aldqa.png',
    },
    nameKey: 'packages.bands.names.aldqa',
    rating: 4.7,
    startingPrice: 330,
  },
  {
    descriptionKey: 'packages.bands.descriptions.laylatTarab',
    filters: ['mixed', 'shami'],
    id: 'laylat-tarab',
    image: {
      ...imageSize,
      altKey: 'packages.bands.alts.laylatTarab',
      src: '/images/packages/band-laylat-tarab.png',
    },
    nameKey: 'packages.bands.names.laylatTarab',
    rating: 4.7,
    startingPrice: 325,
  },
  {
    descriptionKey: 'packages.bands.descriptions.leiali',
    filters: ['men', 'shami', 'dabkeDance'],
    id: 'leiali-al-sham',
    image: {
      ...imageSize,
      altKey: 'packages.bands.alts.leiali',
      src: '/images/packages/band-leiali-al-sham.png',
    },
    nameKey: 'packages.bands.names.leiali',
    rating: 4.8,
    startingPrice: 350,
  },
  {
    descriptionKey: 'packages.bands.descriptions.saharatAlSham',
    filters: ['mixed', 'shami'],
    id: 'saharat-al-sham',
    image: {
      ...imageSize,
      altKey: 'packages.bands.alts.saharatAlSham',
      src: '/images/packages/band-saharat-al-sham.png',
    },
    nameKey: 'packages.bands.names.saharatAlSham',
    rating: 4.3,
    startingPrice: 300,
  },
  {
    descriptionKey: 'packages.bands.descriptions.ahlAlFarah',
    filters: ['mixed', 'shami', 'dabkeDance'],
    id: 'ahl-al-farah',
    image: {
      ...imageSize,
      altKey: 'packages.bands.alts.ahlAlFarah',
      src: '/images/packages/band-ahl-al-farah.png',
    },
    nameKey: 'packages.bands.names.ahlAlFarah',
    rating: 4.1,
    startingPrice: 250,
  },
  {
    descriptionKey: 'packages.bands.descriptions.daqqaWaFarha',
    filters: ['women', 'shami', 'dabkeDance'],
    id: 'daqqa-wa-farha',
    image: {
      ...imageSize,
      altKey: 'packages.bands.alts.daqqaWaFarha',
      src: '/images/packages/band-daqqa-wa-farha.png',
    },
    nameKey: 'packages.bands.names.daqqaWaFarha',
    rating: 4.1,
    startingPrice: 290,
  },
]

/**
 * Faceted filtering: each facet holds one selection from its select input,
 * and different facets narrow the result together. `anyone` is a gender
 * wildcard that removes the gender constraint entirely.
 */
export function filterPackageBands(
  bands: readonly PackageBand[],
  activeFilters: readonly PackageFilterId[],
): PackageBand[] {
  const effectiveFilters = activeFilters.includes('anyone')
    ? activeFilters.filter((id) => {
        const option = packageFilters.find((filter) => filter.id === id)
        return id !== 'anyone' && option?.group !== 'gender'
      })
    : activeFilters

  if (effectiveFilters.length === 0) return [...bands]

  const activeByGroup = effectiveFilters.reduce<
    Partial<Record<PackageFilterGroup, PackageFilterId[]>>
  >((groups, id) => {
    const option = packageFilters.find((filter) => filter.id === id)
    if (!option) return groups

    const selected = groups[option.group] ?? []
    selected.push(id)
    groups[option.group] = selected
    return groups
  }, {})

  const facets = Object.values(activeByGroup)

  return bands.filter((band) =>
    facets.every((ids) => ids.some((id) => band.filters.includes(id))),
  )
}

/** Replaces the current selection in one facet while preserving the others. */
export function selectPackageFilter(
  activeFilters: readonly PackageFilterId[],
  group: PackageFilterGroup,
  id: PackageFilterId | null,
): PackageFilterId[] {
  const remaining = activeFilters.filter((filter) => {
    const option = packageFilters.find((candidate) => candidate.id === filter)
    return option?.group !== group
  })

  if (id === null) return remaining

  const option = packageFilters.find((candidate) => candidate.id === id)
  if (!option || option.group !== group) return remaining

  return [...remaining, id]
}
