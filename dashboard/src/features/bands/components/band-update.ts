import type { BandDetails, BandInput } from '../types'
import type { BandFormChanges } from './band-form'

const relatedCollections = [
  'media',
  'songs',
  'packages',
  'addons',
  'contacts',
] as const

export function buildBandUpdateInput(
  band: BandDetails,
  values: BandInput,
  changes: BandFormChanges
): BandInput {
  const input: BandInput = {
    ...values,
    genreId: band.genreId ?? undefined,
    categoryId: band.categoryId ?? undefined,
  }

  if (!changes.properties) delete input.properties
  for (const collection of relatedCollections) {
    if (!changes[collection]) delete input[collection]
  }

  return input
}
