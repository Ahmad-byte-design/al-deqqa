import { describe, it, expect, vi, beforeEach } from 'vitest'
import { apiClient } from '@/lib/api'
import { listBands } from './bands.api'

vi.mock('@/lib/api', () => ({
  apiClient: {
    get: vi.fn(),
  },
}))

describe('listBands', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('omits undefined and empty params from the request', async () => {
    vi.mocked(apiClient.get).mockResolvedValue({
      data: { items: [], page: 1, limit: 20, total: 0 },
    })

    await listBands({
      page: 1,
      limit: 20,
      search: undefined,
      genreId: undefined,
    })

    expect(apiClient.get).toHaveBeenCalledWith('/bands', {
      params: {
        page: '1',
        limit: '20',
      },
    })
  })

  it('includes search and genreId when provided', async () => {
    vi.mocked(apiClient.get).mockResolvedValue({
      data: { items: [], page: 1, limit: 20, total: 0 },
    })

    await listBands({
      page: 2,
      limit: 10,
      search: 'test band',
      genreId: 'genre-123',
    })

    expect(apiClient.get).toHaveBeenCalledWith('/bands', {
      params: {
        page: '2',
        limit: '10',
        search: 'test band',
        genreId: 'genre-123',
      },
    })
  })

  it('omits empty search string', async () => {
    vi.mocked(apiClient.get).mockResolvedValue({
      data: { items: [], page: 1, limit: 20, total: 0 },
    })

    await listBands({
      page: 1,
      limit: 20,
      search: '',
    })

    expect(apiClient.get).toHaveBeenCalledWith('/bands', {
      params: {
        page: '1',
        limit: '20',
      },
    })
  })
})
