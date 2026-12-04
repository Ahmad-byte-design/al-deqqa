import { useMemo } from 'react'
import { apiNumber } from '@/shared/api'
import {
  DEFAULT_CUSTOMIZE_ADDONS,
  DEFAULT_CUSTOMIZE_SONGS,
} from '../data/band-customize-content'
import type {
  BandCustomizeAddon,
  BandCustomizeSong,
  BandDetail,
} from '../types/band-details.types'

export interface BandCustomizeData {
  addons: readonly BandCustomizeAddon[]
  songs: readonly BandCustomizeSong[]
}

/**
 * Keeps the Figma slot count and imagery. Backend songs/addons replace only
 * labels, prices and ids, so selection state and layout remain unchanged.
 */
export function useBandCustomizeData(detail: BandDetail | undefined): BandCustomizeData {
  return useMemo(() => {
    const apiSongs = detail?.apiSongs ?? []
    const apiAddons = detail?.apiAddons ?? []

    const songs: BandCustomizeSong[] = DEFAULT_CUSTOMIZE_SONGS.map((song, index) => {
      const apiSong = apiSongs[index]
      return {
        ...song,
        title: apiSong?.title?.trim() || undefined,
        apiId: apiSong?.id,
      }
    })

    const addons: BandCustomizeAddon[] = DEFAULT_CUSTOMIZE_ADDONS.map((addon, index) => {
      const apiAddon = apiAddons[index]
      return {
        ...addon,
        title: apiAddon?.name?.trim() || undefined,
        price: apiNumber(apiAddon?.price) ?? addon.price,
        apiId: apiAddon?.id,
      }
    })

    return { addons, songs }
  }, [detail])
}
