import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { bandKeys, fetchBands } from '@/shared/api'
import { mapBandToPackage } from '../api/packages.api'
import { packageBands as fallbackBands } from '../data/packages-content'
import type { PackageBand } from '../types/packages.types'

/**
 * Loads the public band catalogue and falls back to local package data when
 * the request fails or returns no data. The raw list query is shared with
 * home and band details via `bandKeys`.
 */
export function usePackageBands(): PackageBand[] {
  const { data } = useQuery({
    queryKey: bandKeys.list(),
    queryFn: ({ signal }) => fetchBands(signal),
    staleTime: 5 * 60_000,
  })

  return useMemo(() => {
    if (!data || data.length === 0) return fallbackBands
    return data.map(mapBandToPackage)
  }, [data])
}
