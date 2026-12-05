import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { useAuthStore } from '@/features/auth/store/auth-store'
import { bandKeys, fetchBands } from '@/shared/api'
import { mapBandToPackage } from '../api/packages.api'
import { packageBands as fallbackBands } from '../data/packages-content'
import type { PackageBand } from '../types/packages.types'

/**
 * `GET /bands` is bearer-protected, so signed-out visitors keep the Figma
 * catalogue while authenticated visitors see the live backend catalogue.
 * The raw list query is shared with home and band details via `bandKeys`.
 */
export function usePackageBands(): PackageBand[] {
  const isAuthenticated = useAuthStore((state) => Boolean(state.accessToken))

  const { data } = useQuery({
    queryKey: bandKeys.list(),
    queryFn: ({ signal }) => fetchBands(signal),
    enabled: isAuthenticated,
    staleTime: 5 * 60_000,
  })

  return useMemo(() => {
    if (!data || data.length === 0) return fallbackBands
    return data.map(mapBandToPackage)
  }, [data])
}
