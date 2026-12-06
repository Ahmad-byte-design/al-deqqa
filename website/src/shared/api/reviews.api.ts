import { apiClient } from './axios'

export interface ApiReviewReviewer {
  id: string
  fullName: string
}

export interface ApiBandReview {
  id: string
  rating: number
  comment: string | null
  createdAt: string
  reviewer?: ApiReviewReviewer | null
}

export interface ApiBandReviewsResponse {
  items: ApiBandReview[]
  total: number
  page: number
  limit: number
}

export interface CreateReviewPayload {
  bookingId: string
  rating: number
  comment: string
}

export interface ApiCreatedReview {
  id: string
  bookingId: string
  bandId: string
  rating: number
  comment: string | null
  createdAt: string
}

export async function fetchBandReviews(
  bandId: string,
  signal?: AbortSignal,
): Promise<ApiBandReviewsResponse> {
  const { data } = await apiClient.get<ApiBandReviewsResponse>(`/bands/${bandId}/reviews`, {
    signal,
  })
  return data
}

export async function createReview(payload: CreateReviewPayload): Promise<ApiCreatedReview> {
  const { data } = await apiClient.post<ApiCreatedReview>('/reviews', payload)
  return data
}
