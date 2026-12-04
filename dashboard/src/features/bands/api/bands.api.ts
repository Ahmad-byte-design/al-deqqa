import { apiClient } from '@/lib/api'
import type { BandDetails, BandInput, Lookup, MediaUploadResponse, PaginatedBands } from '../types'

/**
 * Data source is the public /bands endpoint for browsing.
 * Admin operations use /bands CRUD endpoints with appropriate permissions.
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

export async function createBand(input: BandInput): Promise<BandDetails> {
  const { data } = await apiClient.post<BandDetails>('/bands', input)
  return data
}

export async function updateBand(
  bandId: string,
  input: BandInput
): Promise<BandDetails> {
  const { data } = await apiClient.patch<BandDetails>(`/bands/${bandId}`, input)
  return data
}

export async function deleteBand(bandId: string): Promise<void> {
  await apiClient.delete(`/bands/${bandId}`)
}

export async function uploadBandMedia(file: File): Promise<MediaUploadResponse> {
  const formData = new FormData()
  formData.append('file', file)

  const { data } = await apiClient.post<MediaUploadResponse>(
    '/bands/upload-media',
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }
  )

  return data
}

export async function listGenres(): Promise<Lookup[]> {
  const { data } = await apiClient.get<Lookup[]>('/genres')
  return data
}
