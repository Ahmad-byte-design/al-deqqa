import { apiClient } from '@/shared/api'
import type { Band, BandsListParams } from '../types'

export async function getBands(params: BandsListParams = {}): Promise<Band[]> {
  const response = await apiClient.get<Band[]>('/bands', { params })
  return response.data
}

export async function getBandById(id: string): Promise<Band> {
  const response = await apiClient.get<Band>(`/bands/${id}`)
  return response.data
}
