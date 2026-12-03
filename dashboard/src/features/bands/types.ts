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
}

export type PaginatedBands = Paginated<BandListItem>
