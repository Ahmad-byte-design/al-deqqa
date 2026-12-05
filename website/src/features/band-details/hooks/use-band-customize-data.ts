import { useMemo } from 'react'
import { apiNumber } from '@/shared/api'
import {
  DEFAULT_CUSTOMIZE_ADDONS,
  DEFAULT_CUSTOMIZE_SONGS,
} from '../data/band-customize-content'
import type {
  ApiBandAddonRecord,
  ApiBandSongRecord,
  BandCustomizeAddon,
  BandCustomizeSong,
  BandDetail,
} from '../types/band-details.types'

export interface BandCustomizeData {
  addons: readonly BandCustomizeAddon[]
  songs: readonly BandCustomizeSong[]
}

function mapApiSongs(
  songs: readonly ApiBandSongRecord[],
): BandCustomizeSong[] {
  return songs.map((song, index) => {
    const fallback =
      DEFAULT_CUSTOMIZE_SONGS[index % DEFAULT_CUSTOMIZE_SONGS.length]
    if (!fallback) {
      throw new Error('Band customize song fallback content is empty')
    }

    return {
      ...fallback,
      id: song.id,
      apiId: song.id,
      title: song.title?.trim() || undefined,
    }
  })
}

function mapApiAddons(
  addons: readonly ApiBandAddonRecord[],
): BandCustomizeAddon[] {
  return addons.map((addon, index) => {
    const fallback =
      DEFAULT_CUSTOMIZE_ADDONS[index % DEFAULT_CUSTOMIZE_ADDONS.length]
    if (!fallback) {
      throw new Error('Band customize addon fallback content is empty')
    }

    return {
      ...fallback,
      id: addon.id,
      apiId: addon.id,
      title: addon.name?.trim() || undefined,
      price: apiNumber(addon.price) ?? fallback.price,
    }
  })
}

/**
 * Live songs and addons replace the design list when the detail endpoint
 * returns them; otherwise the Figma slots remain so local fallback bands keep
 * their existing layout and imagery.
 */
export function useBandCustomizeData(detail: BandDetail | undefined): BandCustomizeData {
  return useMemo(() => {
    const apiSongs = detail?.apiSongs ?? []
    const apiAddons = detail?.apiAddons ?? []

    return {
      songs:
        apiSongs.length > 0 ? mapApiSongs(apiSongs) : DEFAULT_CUSTOMIZE_SONGS,
      addons:
        apiAddons.length > 0
          ? mapApiAddons(apiAddons)
          : DEFAULT_CUSTOMIZE_ADDONS,
    }
  }, [detail])
}
