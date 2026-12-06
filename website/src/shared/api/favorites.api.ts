import { apiClient } from './axios'
import type { ApiBand } from './catalog.api'

export interface ApiFavoriteBand {
  id: string
  name: string
  description?: string | null
  bandType?: string | null
  basePrice?: string | number | null
  media?: ApiBand['media']
  performanceTypes?: ApiBand['performanceTypes']
}

export interface ApiFavorite {
  favoritedAt: string
  band: ApiFavoriteBand
}

type FavoritesListResponse = ApiFavorite[] | { items: ApiFavorite[]; total?: number }

export async function fetchFavorites(signal?: AbortSignal): Promise<ApiFavorite[]> {
  const { data } = await apiClient.get<FavoritesListResponse>('/favorites', { signal })
  return Array.isArray(data) ? data : (data.items ?? [])
}

export async function addFavorite(bandId: string): Promise<ApiFavorite> {
  const { data } = await apiClient.post<ApiFavorite>('/favorites', { bandId })
  return data
}

export async function removeFavorite(bandId: string): Promise<void> {
  await apiClient.delete(`/favorites/${bandId}`)
}
