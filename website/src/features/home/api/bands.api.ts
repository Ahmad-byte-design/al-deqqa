/**
 * The home feature keeps its existing import surface while the shared catalog
 * client owns the backend contract used across features.
 */
export {
  fetchBands,
  resolveApiMediaUrl as resolveBandMediaUrl,
} from '@/shared/api/catalog.api'
export type {
  ApiBand,
  ApiBandMedia,
} from '@/shared/api/catalog.api'
