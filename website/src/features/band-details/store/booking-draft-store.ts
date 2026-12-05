import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { OccasionOutdoorPlaceId, OccasionPlaceType } from '../data/occasion-content'

interface BookingOccasionDraft {
  address: string
  area: string
  dateId: string
  dayId: string
  outdoorPlace: OccasionOutdoorPlaceId
  placeType: OccasionPlaceType
  timeId: string
}

interface BookingDraftState {
  bandId: string | null
  customAudioName: string | null
  dedication: string
  occasion: BookingOccasionDraft | null
  selectedAddonIds: string[]
  selectedSongIds: string[]
  setCustomize: (draft: {
    bandId: string | null
    customAudioName: string | null
    dedication: string
    selectedAddonIds: readonly string[]
    selectedSongIds: readonly string[]
  }) => void
  setOccasion: (occasion: BookingOccasionDraft) => void
  reset: () => void
}

const EMPTY_DRAFT = {
  bandId: null,
  customAudioName: null,
  dedication: '',
  occasion: null,
  selectedAddonIds: [] as string[],
  selectedSongIds: [] as string[],
}

export const useBookingDraftStore = create<BookingDraftState>()(
  persist(
    (set) => ({
      ...EMPTY_DRAFT,

      setCustomize: (draft) =>
        set({
          bandId: draft.bandId,
          customAudioName: draft.customAudioName,
          dedication: draft.dedication,
          selectedAddonIds: [...draft.selectedAddonIds],
          selectedSongIds: [...draft.selectedSongIds],
        }),

      setOccasion: (occasion) => set({ occasion: { ...occasion } }),

      reset: () => set({ ...EMPTY_DRAFT }),
    }),
    {
      // Keep the wizard draft across the customize → occasion → success steps
      // and across accidental refreshes. Zustand owns client state; TanStack
      // Query remains the source of truth for server data.
      name: 'aldeqqa.booking-draft',
      version: 1,
    },
  ),
)
