import type {
  PackageBand,
  PackageFilterGroup,
  PackageFilterId,
  PackageFilterOption,
} from '../types/packages.types'

/**
 * Facet options in UI order: type, theme, performance, gender.
 * Themes belong to a type; performances belong to a theme.
 */
export const packageFilters: PackageFilterOption[] = [
  // Types
  { group: 'type', id: 'arabic-middle-east', labelKey: 'packages.filters.type.arabicMiddleEast' },
  { group: 'type', id: 'asian', labelKey: 'packages.filters.type.asian' },
  { group: 'type', id: 'latin', labelKey: 'packages.filters.type.latin' },
  { group: 'type', id: 'european-mediterranean', labelKey: 'packages.filters.type.europeanMediterranean' },
  { group: 'type', id: 'african', labelKey: 'packages.filters.type.african' },

  // Themes - Arabic & Middle Eastern
  { group: 'theme', id: 'shami', parentId: 'arabic-middle-east', labelKey: 'packages.filters.theme.shami' },
  { group: 'theme', id: 'mawlawiya', parentId: 'arabic-middle-east', labelKey: 'packages.filters.theme.mawlawiya' },
  { group: 'theme', id: 'lebanese', parentId: 'arabic-middle-east', labelKey: 'packages.filters.theme.lebanese' },
  { group: 'theme', id: 'egyptian', parentId: 'arabic-middle-east', labelKey: 'packages.filters.theme.egyptian' },
  { group: 'theme', id: 'gulf', parentId: 'arabic-middle-east', labelKey: 'packages.filters.theme.gulf' },
  { group: 'theme', id: 'iraqi', parentId: 'arabic-middle-east', labelKey: 'packages.filters.theme.iraqi' },
  { group: 'theme', id: 'moroccan', parentId: 'arabic-middle-east', labelKey: 'packages.filters.theme.moroccan' },
  { group: 'theme', id: 'kurdish', parentId: 'arabic-middle-east', labelKey: 'packages.filters.theme.kurdish' },
  { group: 'theme', id: 'turkish', parentId: 'arabic-middle-east', labelKey: 'packages.filters.theme.turkish' },

  // Themes - Asian
  { group: 'theme', id: 'indian', parentId: 'asian', labelKey: 'packages.filters.theme.indian' },
  { group: 'theme', id: 'pakistani', parentId: 'asian', labelKey: 'packages.filters.theme.pakistani' },
  { group: 'theme', id: 'korean', parentId: 'asian', labelKey: 'packages.filters.theme.korean' },
  { group: 'theme', id: 'chinese', parentId: 'asian', labelKey: 'packages.filters.theme.chinese' },

  // Themes - Latin
  { group: 'theme', id: 'salsa', parentId: 'latin', labelKey: 'packages.filters.theme.salsa' },
  { group: 'theme', id: 'bachata', parentId: 'latin', labelKey: 'packages.filters.theme.bachata' },
  { group: 'theme', id: 'brazilian-samba', parentId: 'latin', labelKey: 'packages.filters.theme.brazilianSamba' },
  { group: 'theme', id: 'argentine-tango', parentId: 'latin', labelKey: 'packages.filters.theme.argentineTango' },
  { group: 'theme', id: 'reggaeton', parentId: 'latin', labelKey: 'packages.filters.theme.reggaeton' },

  // Themes - European & Mediterranean
  { group: 'theme', id: 'greek', parentId: 'european-mediterranean', labelKey: 'packages.filters.theme.greek' },
  { group: 'theme', id: 'spanish', parentId: 'european-mediterranean', labelKey: 'packages.filters.theme.spanish' },
  { group: 'theme', id: 'italian', parentId: 'european-mediterranean', labelKey: 'packages.filters.theme.italian' },
  { group: 'theme', id: 'balkan', parentId: 'european-mediterranean', labelKey: 'packages.filters.theme.balkan' },
  { group: 'theme', id: 'irish', parentId: 'european-mediterranean', labelKey: 'packages.filters.theme.irish' },
  { group: 'theme', id: 'caucasian', parentId: 'european-mediterranean', labelKey: 'packages.filters.theme.caucasian' },

  // Themes - African
  { group: 'theme', id: 'african-drums', parentId: 'african', labelKey: 'packages.filters.theme.africanDrums' },
  { group: 'theme', id: 'afrobeat', parentId: 'african', labelKey: 'packages.filters.theme.afrobeat' },
  { group: 'theme', id: 'nubian', parentId: 'african', labelKey: 'packages.filters.theme.nubian' },
  { group: 'theme', id: 'amapiano', parentId: 'african', labelKey: 'packages.filters.theme.amapiano' },

  // Performances
  { group: 'performance', id: 'arada-dabke', parentId: 'shami', labelKey: 'packages.filters.performance.aradaDabke' },
  { group: 'performance', id: 'inshaad', parentId: 'mawlawiya', labelKey: 'packages.filters.performance.inshaad' },
  { group: 'performance', id: 'zaffa-tabla', parentId: 'egyptian', labelKey: 'packages.filters.performance.zaffaTabla' },
  { group: 'performance', id: 'amaria', parentId: 'moroccan', labelKey: 'packages.filters.performance.amaria' },
  { group: 'performance', id: 'bollywood', parentId: 'indian', labelKey: 'packages.filters.performance.bollywood' },
  { group: 'performance', id: 'bhangra', parentId: 'indian', labelKey: 'packages.filters.performance.bhangra' },
  { group: 'performance', id: 'mehndi', parentId: 'indian', labelKey: 'packages.filters.performance.mehndi' },
  { group: 'performance', id: 'qawwali', parentId: 'pakistani', labelKey: 'packages.filters.performance.qawwali' },
  { group: 'performance', id: 'kpop', parentId: 'korean', labelKey: 'packages.filters.performance.kpop' },
  { group: 'performance', id: 'fans-dragon', parentId: 'chinese', labelKey: 'packages.filters.performance.fansDragon' },
  { group: 'performance', id: 'zorba', parentId: 'greek', labelKey: 'packages.filters.performance.zorba' },
  { group: 'performance', id: 'flamenco', parentId: 'spanish', labelKey: 'packages.filters.performance.flamenco' },
  { group: 'performance', id: 'tarantella', parentId: 'italian', labelKey: 'packages.filters.performance.tarantella' },
  { group: 'performance', id: 'hora', parentId: 'balkan', labelKey: 'packages.filters.performance.hora' },
  { group: 'performance', id: 'circassian', parentId: 'caucasian', labelKey: 'packages.filters.performance.circassian' },
  { group: 'performance', id: 'armenian', parentId: 'caucasian', labelKey: 'packages.filters.performance.armenian' },
  { group: 'performance', id: 'georgian', parentId: 'caucasian', labelKey: 'packages.filters.performance.georgian' },

  // Gender
  { group: 'gender', id: 'men', labelKey: 'packages.filters.gender.men' },
  { group: 'gender', id: 'women', labelKey: 'packages.filters.gender.women' },
  { group: 'gender', id: 'mixed', labelKey: 'packages.filters.gender.mixed' },
  { group: 'gender', id: 'anyone', labelKey: 'packages.filters.gender.anyone' },
]

const imageSize = { height: 1024, width: 1536 } as const

/** Six packages in the exact order of the supplied Figma grid. */
export const packageBands: PackageBand[] = [
  {
    descriptionKey: 'packages.bands.descriptions.aldqa',
    filters: ['men', 'arabic-middle-east', 'shami', 'arada-dabke'],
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
    filters: ['mixed', 'arabic-middle-east', 'shami'],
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
    filters: ['men', 'arabic-middle-east', 'shami', 'arada-dabke'],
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
    filters: ['mixed', 'arabic-middle-east', 'shami'],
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
    filters: ['mixed', 'arabic-middle-east', 'shami', 'arada-dabke'],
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
    filters: ['women', 'arabic-middle-east', 'shami', 'arada-dabke'],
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

/** Options visible for a group given current selections (cascading). */
export function getVisibleFilterOptions(
  group: PackageFilterGroup,
  activeFilters: readonly PackageFilterId[],
): PackageFilterOption[] {
  const options = packageFilters.filter((filter) => filter.group === group)

  if (group === 'theme') {
    const selectedType = getSelectedFilter(activeFilters, 'type')
    return selectedType ? options.filter((option) => option.parentId === selectedType) : options
  }

  if (group === 'performance') {
    const selectedTheme = getSelectedFilter(activeFilters, 'theme')
    if (selectedTheme) {
      return options.filter((option) => option.parentId === selectedTheme)
    }
    const selectedType = getSelectedFilter(activeFilters, 'type')
    if (selectedType) {
      const themeIds = new Set(
        packageFilters
          .filter((option) => option.group === 'theme' && option.parentId === selectedType)
          .map((option) => option.id),
      )
      return options.filter((option) => option.parentId && themeIds.has(option.parentId))
    }
    return options
  }

  return options
}

export function getSelectedFilter(
  activeFilters: readonly PackageFilterId[],
  group: PackageFilterGroup,
): PackageFilterId | undefined {
  return activeFilters.find(
    (id) => packageFilters.find((filter) => filter.id === id)?.group === group,
  )
}

/**
 * Faceted filtering: each facet holds one selection, and different facets
 * narrow the result together. `anyone` is a gender wildcard that removes the
 * gender constraint entirely.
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

/** Replaces the selection in one facet and clears invalid dependent selections. */
export function selectPackageFilter(
  activeFilters: readonly PackageFilterId[],
  group: PackageFilterGroup,
  id: PackageFilterId | null,
): PackageFilterId[] {
  const remaining = activeFilters.filter((filter) => {
    const option = packageFilters.find((candidate) => candidate.id === filter)
    return option?.group !== group
  })

  let next = [...remaining]
  if (id !== null) {
    const option = packageFilters.find((candidate) => candidate.id === id)
    if (option && option.group === group) next = [...next, id]
  }

  // Selecting a theme implies its type.
  if (group === 'theme' && id !== null) {
    const themeOption = packageFilters.find((option) => option.id === id)
    if (themeOption?.parentId) {
      next = next.filter((filterId) => getSelectedFilter([filterId], 'type') !== filterId)
      next = [...next, themeOption.parentId]
    }
  }

  // Selecting a performance implies its theme (and that theme's type).
  if (group === 'performance' && id !== null) {
    const performanceOption = packageFilters.find((option) => option.id === id)
    const themeOption = packageFilters.find((option) => option.id === performanceOption?.parentId)
    if (themeOption) {
      next = next.filter((filterId) => getSelectedFilter([filterId], 'theme') !== filterId)
      next = [...next, themeOption.id]
      if (themeOption.parentId) {
        next = next.filter((filterId) => getSelectedFilter([filterId], 'type') !== filterId)
        next = [...next, themeOption.parentId]
      }
    }
  }

  // Cascade: changing type clears theme/performance if they no longer match.
  if (group === 'type') {
    const selectedType = getSelectedFilter(next, 'type')
    const selectedTheme = getSelectedFilter(next, 'theme')
    if (selectedTheme) {
      const themeOption = packageFilters.find((option) => option.id === selectedTheme)
      if (!selectedType || themeOption?.parentId !== selectedType) {
        next = next.filter((filterId) => filterId !== selectedTheme)
      }
    }
    const currentTheme = getSelectedFilter(next, 'theme')
    const selectedPerformance = getSelectedFilter(next, 'performance')
    if (selectedPerformance) {
      const performanceOption = packageFilters.find((option) => option.id === selectedPerformance)
      if (!currentTheme || performanceOption?.parentId !== currentTheme) {
        next = next.filter((filterId) => filterId !== selectedPerformance)
      }
    }
  }

  // Cascade: changing theme clears performance if it no longer matches.
  if (group === 'theme') {
    const selectedTheme = getSelectedFilter(next, 'theme')
    const selectedPerformance = getSelectedFilter(next, 'performance')
    if (selectedPerformance) {
      const performanceOption = packageFilters.find((option) => option.id === selectedPerformance)
      if (!selectedTheme || performanceOption?.parentId !== selectedTheme) {
        next = next.filter((filterId) => filterId !== selectedPerformance)
      }
    }
  }

  return next
}
