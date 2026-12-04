import type { Paginated } from '@/types'

export interface Lookup {
  id: string
  name: string
}

export interface PerformanceType {
  id: string
  name: string
  description: string
}

export interface Band {
  id: string
  name: string
  description?: string | null
  bandType: string
  basePrice: number
  genre?: Lookup | null
  category?: Lookup | null
}

export interface BandListItem extends Band {
  performanceTypes: PerformanceType[]
}

export interface BandMedia {
  id: string
  bandId: string
  mediaUrl: string
  mediaType: 'image' | 'video'
}

export interface BandContact {
  id?: string
  contactType?: string
  contactValue?: string
}

export interface BandDetails extends Band {
  media: BandMedia[]
  contacts: BandContact[]
  performanceTypes: PerformanceType[]
  bandComposition?: string | null
  memberCount?: number | null
  properties?: Record<string, unknown> | null
  genreId?: string | null
  categoryId?: string | null
  createdAt?: string
  updatedAt?: string
  songs?: Song[]
  packages?: Package[]
  addons?: BandAddon[]
}

export type PaginatedBands = Paginated<BandListItem>

// Band Creation/Update Input
export interface BandInput {
  name: string
  description?: string
  bandType: string
  basePrice?: number
  genreId?: string
  categoryId?: string
  bandComposition?: string
  memberCount?: number
  properties?: Record<string, unknown>
  media?: Array<{
    mediaUrl: string
    mediaType: 'image' | 'video'
  }>
  songs?: Array<{
    title: string
  }>
  packages?: PackageInput[]
  addons?: Array<{
    name: string
    description?: string
    price: number
  }>
  contacts?: Array<{
    contactType: string
    contactValue: string
  }>
}

// Media Upload Response
export interface MediaUploadResponse {
  mediaUrl: string
}

// Package
export interface Package {
  id: string
  bandId: string
  name: string
  description?: string | null
  price: number
  durationMinutes: number
  includedSongsCount: number
  isActive: boolean
}

export interface PackageInput {
  name: string
  description?: string
  price: number
  durationMinutes: number
  includedSongsCount: number
  isActive?: boolean
}

// Addon
export interface BandAddon {
  id: string
  addonId: string // Catalog addon ID
  name: string
  description?: string | null
  price: number
}

export interface BandAddonInput {
  addonId: string
  price: number
}

// Song
export interface Song {
  id: string
  title: string
  performanceTypeId: string
  performanceTypeName: string
}

// Review
export interface Review {
  id: string
  userId: string
  bandId: string
  bookingId: string
  rating: number
  comment?: string | null
  createdAt: string
}

