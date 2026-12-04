import { beforeEach, describe, expect, it, vi } from 'vitest'
import { apiClient } from '@/lib/api'
import { getBand, listBands } from './bands.api'

vi.mock('@/lib/api', () => ({
  apiClient: {
    get: vi.fn(),
  },
}))

describe('bands API', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('treats GET /bands as a plain array without pagination or filter params', async () => {
    const bands = [{ id: 'band-1', name: 'Test band' }]
    vi.mocked(apiClient.get).mockResolvedValue({ data: bands })

    await expect(listBands()).resolves.toEqual(bands)
    expect(apiClient.get).toHaveBeenCalledWith('/bands')
  })

  it('fetches complete band details by ID', async () => {
    const details = {
      id: 'band-1',
      name: 'Test band',
      songs: [
        {
          id: 'song-1',
          title: 'Song',
          performanceTypeId: 'type-1',
          performanceTypeName: 'Live',
        },
      ],
      packages: [],
      addons: [],
      contacts: [],
      media: [],
      performanceTypes: [],
      bandType: 'music',
      basePrice: 0,
    }
    vi.mocked(apiClient.get).mockResolvedValue({ data: details })

    await expect(getBand('band-1')).resolves.toEqual(details)
    expect(apiClient.get).toHaveBeenCalledWith('/bands/band-1')
  })
})
