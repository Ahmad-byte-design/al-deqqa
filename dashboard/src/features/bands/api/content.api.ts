// Band content API functions for packages, addons, media, songs, and reviews
import { apiClient } from '@/lib/api'
import type {
  Package,
  PackageInput,
  BandAddon,
  BandAddonInput,
  BandMedia,
  Song,
  Review,
} from '../types'

// PACKAGES
export async function listPackages(bandId: string): Promise<Package[]> {
  const response = await apiClient.get<Package[]>(`/bands/${bandId}/packages`)
  return response.data
}

export async function createPackage(
  bandId: string,
  data: PackageInput
): Promise<Package> {
  const response = await apiClient.post<Package>(
    `/bands/${bandId}/packages`,
    data
  )
  return response.data
}

export async function updatePackage(
  bandId: string,
  packageId: string,
  data: PackageInput
): Promise<Package> {
  const response = await apiClient.patch<Package>(
    `/bands/${bandId}/packages/${packageId}`,
    data
  )
  return response.data
}

export async function deletePackage(
  bandId: string,
  packageId: string
): Promise<void> {
  await apiClient.delete(`/bands/${bandId}/packages/${packageId}`)
}

// ADDONS
export async function listAddons(bandId: string): Promise<BandAddon[]> {
  const response = await apiClient.get<BandAddon[]>(`/bands/${bandId}/addons`)
  return response.data
}

export async function updateAddon(
  bandId: string,
  addonId: string,
  data: BandAddonInput
): Promise<BandAddon> {
  const response = await apiClient.patch<BandAddon>(
    `/bands/${bandId}/addons/${addonId}`,
    data
  )
  return response.data
}

export async function deleteAddon(
  bandId: string,
  addonId: string
): Promise<void> {
  await apiClient.delete(`/bands/${bandId}/addons/${addonId}`)
}

// MEDIA
export async function listMedia(bandId: string): Promise<BandMedia[]> {
  const response = await apiClient.get<BandMedia[]>(`/bands/${bandId}/media`)
  return response.data
}

export async function createMedia(
  bandId: string,
  data: { mediaUrl: string; mediaType: 'image' | 'video' }
): Promise<BandMedia> {
  const response = await apiClient.post<BandMedia>(
    `/bands/${bandId}/media`,
    data
  )
  return response.data
}

export async function updateMedia(
  bandId: string,
  mediaId: string,
  data: { mediaUrl: string; mediaType: 'image' | 'video' }
): Promise<BandMedia> {
  const response = await apiClient.patch<BandMedia>(
    `/bands/${bandId}/media/${mediaId}`,
    data
  )
  return response.data
}

export async function deleteMedia(
  bandId: string,
  mediaId: string
): Promise<void> {
  await apiClient.delete(`/bands/${bandId}/media/${mediaId}`)
}

// SONGS
export async function listSongs(bandId: string): Promise<Song[]> {
  const response = await apiClient.get<Song[]>(`/bands/${bandId}/songs`)
  return response.data
}

// REVIEWS
export async function listReviews(bandId: string): Promise<Review[]> {
  const response = await apiClient.get<Review[]>(`/bands/${bandId}/reviews`)
  return response.data
}
