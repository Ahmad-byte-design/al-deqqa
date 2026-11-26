import type { BandsListParams } from './types'

export const bandsKeys = {
  all: ['bands'] as const,
  lists: () => [...bandsKeys.all, 'list'] as const,
  list: (params: BandsListParams = {}) => [...bandsKeys.lists(), params] as const,
  details: () => [...bandsKeys.all, 'detail'] as const,
  detail: (id: string) => [...bandsKeys.details(), id] as const,
}
