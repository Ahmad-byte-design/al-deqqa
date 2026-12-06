import { create } from 'zustand'

export type FavoriteBand = {
  id: string
  name: string
  description: string
  imageSrc: string
  imageAlt: string
  rating: string
  price: string
  href: string
}

type FavoritesState = {
  items: FavoriteBand[]
  toggle: (band: FavoriteBand) => void
  remove: (id: string) => void
  has: (id: string) => boolean
  setItems: (items: FavoriteBand[]) => void
}

const STORAGE_KEY = 'aldeqqa.favorites.v1'

function readItems(): FavoriteBand[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as FavoriteBand[]) : []
  } catch {
    return []
  }
}

function writeItems(items: FavoriteBand[]) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch {
    // ignore
  }
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  items: readItems(),
  toggle: (band) => {
    const exists = get().items.some((i) => i.id === band.id)
    const next = exists ? get().items.filter((i) => i.id !== band.id) : [band, ...get().items]
    writeItems(next)
    set({ items: next })
  },
  remove: (id) => {
    const next = get().items.filter((i) => i.id !== id)
    writeItems(next)
    set({ items: next })
  },
  has: (id) => get().items.some((i) => i.id === id),
  setItems: (items) => {
    writeItems(items)
    set({ items })
  },
}))
