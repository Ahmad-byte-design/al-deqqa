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
  selectedDateIso: string | null
  selectedSlotStartIso: string | null
  selectedSlotEndIso: string | null
  setCustomize: (draft: {
    bandId: string | null
    customAudioName: string | null
    dedication: string
    selectedAddonIds: readonly string[]
    selectedSongIds: readonly string[]
  }) => void
  setOccasion: (occasion: BookingOccasionDraft) => void
  setAvailability: (draft: {
    dateIso: string
    slotStartIso: string | null
    slotEndIso: string | null
  }) => void
  reset: () => void
}

const EMPTY_DRAFT = {
  bandId: null,
  customAudioName: null,
  dedication: '',
  occasion: null,
  selectedAddonIds: [] as string[],
  selectedSongIds: [] as string[],
  selectedDateIso: null as string | null,
  selectedSlotStartIso: null as string | null,
  selectedSlotEndIso: null as string | null,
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

      setAvailability: (draft) =>
        set({
          selectedDateIso: draft.dateIso,
          selectedSlotStartIso: draft.slotStartIso,
          selectedSlotEndIso: draft.slotEndIso,
        }),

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
