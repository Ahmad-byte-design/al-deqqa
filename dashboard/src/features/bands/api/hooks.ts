import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { listBands, getBand, listGenres } from './bands.api'
import { bandKeys, genreKeys } from './keys'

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
