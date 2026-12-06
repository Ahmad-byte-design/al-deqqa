import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  bandKeys,
  createReview,
  fetchBandReviews,
  reviewKeys,
  type CreateReviewPayload,
} from '@/shared/api'

export function useBandReviews(bandId: string | undefined) {
  return useQuery({
    queryKey: reviewKeys.band(bandId ?? ''),
    queryFn: ({ signal }) => fetchBandReviews(bandId as string, signal),
    enabled: Boolean(bandId),
    staleTime: 60_000,
  })
}

export function useCreateReviewMutation(bandId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: CreateReviewPayload) => createReview(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: reviewKeys.band(bandId) })
      await queryClient.invalidateQueries({ queryKey: bandKeys.detail(bandId) })
      await queryClient.invalidateQueries({ queryKey: bandKeys.lists() })
    },
  })
}
