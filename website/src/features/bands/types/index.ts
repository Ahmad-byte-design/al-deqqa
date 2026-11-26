export interface Band {
  id: string
  name: string
  genre: string
  city: string
  description?: string
  imageUrl?: string
  rating?: number
}

export interface BandsListParams {
  search?: string
  genre?: string
  city?: string
  page?: number
}
