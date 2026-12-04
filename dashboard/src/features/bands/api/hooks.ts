import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from '@tanstack/react-query'
import type { BandInput } from '../types'
import {
  listBands,
  getBand,
  createBand,
  updateBand,
  deleteBand,
  uploadBandMedia,
} from './bands.api'
import { bandKeys } from './keys'

export function useBandsQuery() {
  return useQuery({
    queryKey: bandKeys.list(),
    queryFn: listBands,
    placeholderData: keepPreviousData,
  })
}

export function useBandQuery(bandId: string, enabled = true) {
  return useQuery({
    queryKey: bandKeys.detail(bandId),
    queryFn: () => getBand(bandId),
    enabled,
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
      queryClient.invalidateQueries({
        queryKey: bandKeys.detail(variables.bandId),
      })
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
