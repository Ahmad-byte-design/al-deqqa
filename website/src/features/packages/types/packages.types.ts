export type PackageFilterGroup = 'type' | 'theme' | 'performance' | 'gender'

export type PackageBandId = string

/** A filter option id (type, theme, performance, or gender). */
export type PackageFilterId = string

export interface PackageFilterOption {
  /** Facet owner: selections combine with AND across groups. */
  group: PackageFilterGroup
  id: PackageFilterId
  labelKey: string
  /** Parent option id for dependent filters (theme -> type, performance -> theme). */
  parentId?: PackageFilterId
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
