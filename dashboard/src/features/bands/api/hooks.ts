import { useQuery, useMutation, useQueryClient, keepPreviousData } from '@tanstack/react-query'
import { listBands, getBand, listGenres, createBand, updateBand, deleteBand, uploadBandMedia } from './bands.api'
import { bandKeys, genreKeys } from './keys'
import type { BandInput } from '../types'

interface UseBandsQueryParams {
  page?: number
  limit?: number
  search?: string
  genreId?: string
}

export function useBandsQuery(params: UseBandsQueryParams) {
  return useQuery({
    queryKey: bandKeys.list(params),
    queryFn: () => listBands(params),
    placeholderData: keepPreviousData,
  })
}

export function useBandQuery(bandId: string) {
  return useQuery({
    queryKey: bandKeys.detail(bandId),
    queryFn: () => getBand(bandId),
  })
}

export function useGenresQuery() {
  return useQuery({
    queryKey: genreKeys.all,
    queryFn: listGenres,
    staleTime: 1000 * 60 * 60, // 1 hour (genres don't change often)
  })
}

export function useCreateBandMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: BandInput) => createBand(input),
    onSuccess: () => {
      // Invalidate bands list to refetch
      queryClient.invalidateQueries({ queryKey: bandKeys.lists() })
    },
  })
}

export function useUpdateBandMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ bandId, input }: { bandId: string; input: BandInput }) =>
      updateBand(bandId, input),
    onSuccess: (_, variables) => {
      // Invalidate the specific band and all lists
      queryClient.invalidateQueries({ queryKey: bandKeys.detail(variables.bandId) })
      queryClient.invalidateQueries({ queryKey: bandKeys.lists() })
    },
  })
}

export function useDeleteBandMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (bandId: string) => deleteBand(bandId),
    onSuccess: () => {
      // Invalidate bands list to refetch
      queryClient.invalidateQueries({ queryKey: bandKeys.lists() })
    },
  })
}

export function useUploadBandMediaMutation() {
  return useMutation({
    mutationFn: (file: File) => uploadBandMedia(file),
  })
}
