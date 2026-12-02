export type PackageFilterGroup = 'gender' | 'type' | 'performance'

export type PackageBandId =
  | 'ahl-al-farah'
  | 'aldqa'
  | 'bollywood'
  | 'daqqa-wa-farha'
  | 'istanbul'
  | 'laylat-tarab'
  | 'leiali-al-sham'
  | 'saharat-al-sham'

export type PackageFilterId =
  | 'men'
  | 'women'
  | 'mixed'
  | 'anyone'
  | 'shami'
  | 'indian'
  | 'korean'
  | 'dabkeDance'

export interface PackageFilterOption {
  /** Facet owner: selections combine with OR inside a group and AND across groups. */
  group: PackageFilterGroup
  id: PackageFilterId
  labelKey: string
}

export interface PackageBandImage {
  altKey: string
  height: number
  src: string
  width: number
}

/** A ready package card with a stable id for local list keys. */
export interface PackageBand {
  descriptionKey: string
  filters: readonly PackageFilterId[]
  id: PackageBandId
  image: PackageBandImage
  nameKey: string
  rating: number
  startingPrice: number
}
