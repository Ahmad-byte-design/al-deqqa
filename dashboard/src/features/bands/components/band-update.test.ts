import { describe, expect, it } from 'vitest'
import type { BandDetails, BandInput } from '../types'
import type { BandFormChanges } from './band-form'
import { buildBandUpdateInput } from './band-update'

const band: BandDetails = {
  id: 'band-1',
  name: 'Test band',
  bandType: 'music',
  basePrice: 0,
  genreId: 'genre-1',
  categoryId: 'category-1',
  properties: { lighting: 'warm' },
  performanceTypes: [],
  media: [
    {
      id: 'media-1',
      bandId: 'band-1',
      mediaUrl: '/one.jpg',
      mediaType: 'image',
    },
    {
      id: 'media-2',
      bandId: 'band-1',
      mediaUrl: '/two.jpg',
      mediaType: 'image',
    },
  ],
  songs: [
    {
      id: 'song-1',
      title: 'First song',
      performanceTypeId: 'type-1',
      performanceTypeName: 'Live',
    },
    {
      id: 'song-2',
      title: 'Second song',
      performanceTypeId: 'type-1',
      performanceTypeName: 'Live',
    },
  ],
  packages: [
    {
      id: 'package-1',
      bandId: 'band-1',
      name: 'First package',
      price: 100,
      durationMinutes: 60,
      includedSongsCount: 5,
      isActive: true,
    },
    {
      id: 'package-2',
      bandId: 'band-1',
      name: 'Second package',
      price: 200,
      durationMinutes: 90,
      includedSongsCount: 8,
      isActive: true,
    },
  ],
  addons: [
    { id: 'addon-1', addonId: 'catalog-1', name: 'First addon', price: 20 },
    { id: 'addon-2', addonId: 'catalog-2', name: 'Second addon', price: 30 },
  ],
  contacts: [
    { id: 'contact-1', contactType: 'phone', contactValue: '0500000001' },
    {
      id: 'contact-2',
      contactType: 'email',
      contactValue: 'band@example.test',
    },
  ],
}

const values: BandInput = {
  name: band.name,
  bandType: band.bandType,
  basePrice: band.basePrice,
  properties: band.properties ?? undefined,
  media: band.media.map(({ mediaUrl, mediaType }) => ({ mediaUrl, mediaType })),
  songs: band.songs?.map(({ title }) => ({ title })),
  packages: band.packages?.map(
    ({
      name,
      description,
      price,
      durationMinutes,
      includedSongsCount,
      isActive,
    }) => ({
      name,
      description: description ?? undefined,
      price,
      durationMinutes,
      includedSongsCount,
      isActive,
    })
  ),
  addons: band.addons?.map(({ name, description, price }) => ({
    name,
    description: description ?? undefined,
    price,
  })),
  contacts: band.contacts.map(({ contactType, contactValue }) => ({
    contactType: contactType ?? '',
    contactValue: contactValue ?? '',
  })),
}

const unchanged: BandFormChanges = {
  properties: false,
  media: false,
  songs: false,
  packages: false,
  addons: false,
  contacts: false,
}

describe('buildBandUpdateInput', () => {
  it('omits all untouched collections and retains existing genre IDs', () => {
    const input = buildBandUpdateInput(band, values, unchanged)

    expect(input.genreId).toBe('genre-1')
    expect(input.categoryId).toBe('category-1')
    expect(input.properties).toBeUndefined()
    expect(input.media).toBeUndefined()
    expect(input.songs).toBeUndefined()
    expect(input.packages).toBeUndefined()
    expect(input.addons).toBeUndefined()
    expect(input.contacts).toBeUndefined()
  })

  it('sends a changed collection while leaving the other existing collections untouched', () => {
    const input = buildBandUpdateInput(band, values, {
      ...unchanged,
      songs: true,
    })

    expect(input.songs).toEqual(values.songs)
    expect(input.media).toBeUndefined()
    expect(input.packages).toBeUndefined()
    expect(input.addons).toBeUndefined()
    expect(input.contacts).toBeUndefined()
  })
})
