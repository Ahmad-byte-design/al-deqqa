interface BandListParams {
  page?: number
  limit?: number
  search?: string
  genreId?: string
}

export const bandKeys = {
  all: ['bands'] as const,
  lists: () => [...bandKeys.all, 'list'] as const,
  list: (params: BandListParams) => [...bandKeys.lists(), params] as const,
  details: () => [...bandKeys.all, 'detail'] as const,
  detail: (id: string) => [...bandKeys.details(), id] as const,
}

export const genreKeys = {
  all: ['genres'] as const,
}
