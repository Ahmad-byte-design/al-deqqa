import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'
import type { BandDetails } from '../types'
import { EditBandDialog } from './edit-band-dialog'

const mocks = vi.hoisted(() => ({
  useBandQuery: vi.fn(),
  updateBand: vi.fn(),
  uploadMedia: vi.fn(),
}))

vi.mock('../api/hooks', () => ({
  useBandQuery: mocks.useBandQuery,
  useUpdateBandMutation: () => ({ mutateAsync: mocks.updateBand }),
  useUploadBandMediaMutation: () => ({ mutateAsync: mocks.uploadMedia }),
}))

vi.mock('sonner', () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}))

const band: BandDetails = {
  id: 'band-1',
  name: 'Test band',
  description: 'Existing description',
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

describe('EditBandDialog', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mocks.useBandQuery.mockReturnValue({
      data: band,
      isLoading: false,
      isError: false,
      refetch: vi.fn(),
    })
    mocks.updateBand.mockResolvedValue(band)
  })

  it('fetches complete details and omits unchanged related collections from the update', async () => {
    const screen = await render(
      <EditBandDialog bandId='band-1' open onOpenChange={vi.fn()} />
    )

    expect(mocks.useBandQuery).toHaveBeenCalledWith('band-1', true)
    await expect
      .element(screen.getByLabelText('اسم الباقة').nth(1))
      .toHaveValue('Second package')
    await expect
      .element(screen.getByPlaceholder('عنوان الأغنية').nth(1))
      .toHaveValue('Second song')

    await userEvent.click(screen.getByRole('button', { name: 'حفظ' }))
    await vi.waitFor(() => expect(mocks.updateBand).toHaveBeenCalledOnce())

    const [{ bandId, input }] = mocks.updateBand.mock.calls[0] as [
      { bandId: string; input: Record<string, unknown> },
    ]
    expect(bandId).toBe('band-1')
    expect(input.genreId).toBe('genre-1')
    expect(input.categoryId).toBe('category-1')
    expect(input.properties).toBeUndefined()
    expect(input.media).toBeUndefined()
    expect(input.songs).toBeUndefined()
    expect(input.packages).toBeUndefined()
    expect(input.addons).toBeUndefined()
    expect(input.contacts).toBeUndefined()
  })
})
