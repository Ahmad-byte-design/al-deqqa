import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { useAuthStore } from '@/features/auth/store/auth-store'
import { bandKeys, fetchBand } from '@/shared/api'
import {
  createBandDetailShell,
  getBandDetail,
} from '../data/band-details-content'
import { isBackendBandId, mapApiBandToDetail } from '../api/band-details.api'
import type { BandDetail } from '../types/band-details.types'

export interface BandDetailResult {
  detail: BandDetail | undefined
  error: unknown
  isError: boolean
  isLoading: boolean
  isNotFound: boolean
  refetch: () => void
}

/**
 * `GET /bands/:id` is bearer-protected, so only signed-in visitors with a
 * backend UUID issue a request. Local design ids keep rendering their fallback
 * content without touching the network.
 */
export function useBandDetailResult(
  bandId: string | undefined,
): BandDetailResult {
  const isAuthenticated = useAuthStore((state) => Boolean(state.accessToken))
  const canFetch = Boolean(bandId && isBackendBandId(bandId) && isAuthenticated)

  const query = useQuery({
    queryKey: bandKeys.detail(bandId ?? ''),
    queryFn: ({ signal }) => fetchBand(bandId as string, signal),
    enabled: canFetch,
    staleTime: 5 * 60_000,
  })

  const detail = useMemo(() => {
    const localDetail = getBandDetail(bandId)

    // Backend records that are not part of the design catalogue still need a
    // shell so media, prices, songs and addons can be layered on top.
    if (query.data) {
      const target =
        localDetail ??
        (bandId && isBackendBandId(bandId)
          ? createBandDetailShell(bandId)
          : undefined)

      return target ? mapApiBandToDetail(query.data, target) : undefined
    }

    return localDetail
  }, [bandId, query.data])

  const isLoading = canFetch && query.isPending
  const isError = canFetch && query.isError

  return {
    detail,
    error: query.error,
    isError,
    isLoading,
    isNotFound: !detail && !isLoading && !isError,
    refetch: () => {
      void query.refetch()
    },
  }
}

/** Convenience for leaves that only need the resolved detail. */
export function useBandDetail(bandId: string | undefined): BandDetail | undefined {
  return useBandDetailResult(bandId).detail
}
