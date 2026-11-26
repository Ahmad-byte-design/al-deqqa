import { useQuery } from '@tanstack/react-query'
import { getBandById, getBands } from '../api/bands.api'
import { bandsKeys } from '../query-keys'
import type { BandsListParams } from '../types'

export function useBands(params: BandsListParams = {}) {
  return useQuery({
    queryKey: bandsKeys.list(params),
    queryFn: () => getBands(params),
  })
}

export function useBand(id: string) {
  return useQuery({
    queryKey: bandsKeys.detail(id),
    queryFn: () => getBandById(id),
    enabled: Boolean(id),
  })
}
