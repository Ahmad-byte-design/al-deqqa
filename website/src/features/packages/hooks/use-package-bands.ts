import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { useAuthStore } from '@/features/auth/store/auth-store'
import { fetchPackageBands } from '../api/packages.api'
import { packageBands as fallbackBands } from '../data/packages-content'
import type { PackageBand } from '../types/packages.types'

/**
 * `GET /bands` is bearer-protected, so signed-out visitors keep the Figma
 * catalogue while authenticated visitors see the live backend catalogue.
 */
export function usePackageBands(): PackageBand[] {
  const isAuthenticated = useAuthStore((state) => Boolean(state.accessToken))

  const { data } = useQuery({
    queryKey: ['catalog', 'bands', 'packages'],
    queryFn: fetchPackageBands,
    enabled: isAuthenticated,
    staleTime: 5 * 60_000,
  })

  return useMemo(() => {
    if (!data || data.length === 0) return fallbackBands
    return data
  }, [data])
}
