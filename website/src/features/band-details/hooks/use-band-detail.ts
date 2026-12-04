import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { useAuthStore } from '@/features/auth/store/auth-store'
import { fetchBand } from '@/shared/api'
import { getBandDetail } from '../data/band-details-content'
import { isBackendBandId, mapApiBandToDetail } from '../api/band-details.api'
import type { BandDetail } from '../types/band-details.types'

/**
 * Local design ids stay local; backend UUIDs load their live record. While a
 * protected request is pending or unavailable, the original detail is rendered.
 */
export function useBandDetail(bandId: string | undefined): BandDetail | undefined {
  const fallback = useMemo(() => getBandDetail(bandId), [bandId])
  const isAuthenticated = useAuthStore((state) => Boolean(state.accessToken))
  const enabled = isAuthenticated && isBackendBandId(bandId)

  const { data } = useQuery({
    queryKey: ['catalog', 'band', bandId],
    queryFn: () => fetchBand(bandId as string),
    enabled,
    staleTime: 5 * 60_000,
  })

  return useMemo(() => {
    if (!fallback || !data) return fallback
    return mapApiBandToDetail(data, fallback)
  }, [data, fallback])
}
