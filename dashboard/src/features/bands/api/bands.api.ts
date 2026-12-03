import { apiClient } from '@/lib/api'
import type { BandDetails, BandListItem, Lookup, PaginatedBands } from '../types'

/**
 * Data source is the public /bands endpoint because /admin/bands has no pagination/search/status.
 * To switch, change only this function.
 */

interface ListBandsParams {
  page?: number
  limit?: number
  search?: string
  genreId?: string
}

export async function listBands(params: ListBandsParams): Promise<PaginatedBands> {
  // Build query params, omitting undefined/empty values
  const queryParams: Record<string, string> = {}
  
  if (params.page !== undefined) {
    queryParams.page = String(params.page)
  }
  if (params.limit !== undefined) {
    queryParams.limit = String(params.limit)
  }
  if (params.search) {
    queryParams.search = params.search
  }
  if (params.genreId) {
    queryParams.genreId = params.genreId
  }

  const { data } = await apiClient.get<PaginatedBands>('/bands', {
    params: queryParams,
  })

  return data
}

export async function getBand(bandId: string): Promise<BandDetails> {
  const { data } = await apiClient.get<BandDetails>(`/bands/${bandId}`)
  return data
}

export async function listGenres(): Promise<Lookup[]> {
  const { data } = await apiClient.get<Lookup[]>('/genres')
  return data
}
