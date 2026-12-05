import { describe, expect, it } from 'vitest'
import type { ApiBand } from '@/shared/api'
import { isBackendBandId, mapApiBandToDetail } from './band-details.api'
import {
  createBandDetailShell,
  getBandDetail,
} from '../data/band-details-content'

const BAND_ID = '2f1a1e6a-7b3c-4d5e-8f90-1234567890ab'

const apiBand: ApiBand = {
  id: BAND_ID,
  name: 'Backend Band',
  description: 'Live description',
  basePrice: '420.00',
  properties: {
    availability: 'Available now',
    rating: 4.9,
    reviewCount: 42,
  },
  media: [
    { mediaUrl: '/uploads/main.jpg', mediaType: 'image' },
    { mediaUrl: '/uploads/thumb-1.jpg', mediaType: 'image' },
    { mediaUrl: '/uploads/thumb-2.jpg', mediaType: 'image' },
    { mediaUrl: '/uploads/show.mp4', mediaType: 'video' },
  ],
  songs: [
    { id: 'song-1', title: 'First song' },
    { id: 'song-2', title: 'Second song' },
  ],
  packages: [
    { id: 'package-std', name: 'Standard', price: 400, isActive: false },
    { id: 'package-gold', name: 'Gold', price: 420, isActive: true },
  ],
  addons: [
    { id: 'addon-lights', name: 'Stage lights', price: 30 },
    { id: 'addon-sound', name: 'Sound system', price: 75 },
  ],
}

describe('isBackendBandId', () => {
  it('accepts backend UUIDs and rejects local design slugs', () => {
    expect(isBackendBandId(BAND_ID)).toBe(true)
    expect(isBackendBandId('leiali-al-sham')).toBe(false)
    expect(isBackendBandId(undefined)).toBe(false)
  })
})

describe('mapApiBandToDetail', () => {
  it('layers live detail fields over a local fallback', () => {
    const fallback = getBandDetail('leiali-al-sham')
    expect(fallback).toBeDefined()

    const detail = mapApiBandToDetail(apiBand, fallback!)

    expect(detail.id).toBe(BAND_ID)
    expect(detail.backendId).toBe(BAND_ID)
    expect(detail.name).toBe('Backend Band')
    expect(detail.description).toBe('Live description')
    expect(detail.availability).toBe('Available now')
    expect(detail.rating).toBe(4.9)
    expect(detail.reviewCount).toBe(42)
    expect(detail.price).toBe(420)
    expect(detail.apiSongs).toHaveLength(2)
    expect(detail.apiAddons).toHaveLength(2)
    expect(detail.apiPackages).toHaveLength(2)
  })

  it('maps image media into the gallery and skips videos', () => {
    const detail = mapApiBandToDetail(apiBand, getBandDetail('leiali-al-sham')!)

    expect(detail.gallery.main.src).toBe('/uploads/main.jpg')
    expect(detail.gallery.main.alt).toBe('Backend Band')
    expect(detail.gallery.thumbnails[0]?.src).toBe('/uploads/thumb-1.jpg')
    expect(detail.gallery.thumbnails[1]?.src).toBe('/uploads/thumb-2.jpg')
  })

  it('renders backend-only bands through the generic shell', () => {
    const detail = mapApiBandToDetail(apiBand, createBandDetailShell(BAND_ID))

    expect(detail.id).toBe(BAND_ID)
    expect(detail.nameKey).toBe('bandDetails.generic.name')
    expect(detail.gallery.main.src).toBe('/uploads/main.jpg')
    expect(detail.price).toBe(420)
  })
})
