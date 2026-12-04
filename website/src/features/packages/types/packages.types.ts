export type PackageFilterGroup = 'gender' | 'type' | 'performance'

export type PackageBandId = string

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
  /** Optional backend-provided alt text. */
  alt?: string
}

export interface PackageBand {
  descriptionKey: string
  filters: readonly PackageFilterId[]
  id: PackageBandId
  image: PackageBandImage
  nameKey: string
  rating: number
  startingPrice: number
  /** Backend-sourced display text; i18n keys remain the fallback. */
  name?: string
  description?: string
  /** Original backend id when this card was mapped from API data. */
  backendId?: string
}
