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
  packages: (bandId: string) => [...bandKeys.detail(bandId), 'packages'] as const,
  addons: (bandId: string) => [...bandKeys.detail(bandId), 'addons'] as const,
  media: (bandId: string) => [...bandKeys.detail(bandId), 'media'] as const,
  songs: (bandId: string) => [...bandKeys.detail(bandId), 'songs'] as const,
  reviews: (bandId: string) => [...bandKeys.detail(bandId), 'reviews'] as const,
}

export const genreKeys = {
  all: ['genres'] as const,
}
