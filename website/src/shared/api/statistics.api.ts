import { apiClient } from './axios'

export interface ApiHomeStatistics {
  totalBands: number
  totalBookings: number
  totalCustomers: number
  averageRating: number
}

export async function fetchHomeStatistics(signal?: AbortSignal): Promise<ApiHomeStatistics> {
  const { data } = await apiClient.get<ApiHomeStatistics>('/statistics/home', { signal })
  return data
}
