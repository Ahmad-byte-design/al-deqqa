import { apiClient } from '@/lib/api'
import type {
  BandDetails,
  BandInput,
  BandListItem,
  MediaUploadResponse,
} from '../types'

export async function listBands(): Promise<BandListItem[]> {
  const { data } = await apiClient.get<BandListItem[]>('/bands')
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

export async function uploadBandMedia(
  file: File
): Promise<MediaUploadResponse> {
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
