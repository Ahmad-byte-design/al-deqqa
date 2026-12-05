import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { EventDesignStepId } from '../types/event-design.types'

export interface EventDesignDraft {
  currentStep: EventDesignStepId
  occasionId: string
  styleIds: string[]
  regionalStyleIds: string[]
  selectedBandId: string
  selectedPerformanceIds: string[]
  selectedSongIds: string[]
  selectedAddonIds: string[]
  scheduleUnknown: boolean
  eventDate: string
  startTime: string
  venueType: 'indoor' | 'outdoor'
  venueAddress: string
  guestCount: string
  specialRequest: string
  completedBookingId: string | null
}

interface EventDesignStore extends EventDesignDraft {
  updateDraft: (draft: Partial<EventDesignDraft>) => void
  reset: () => void
}

export const initialEventDesignDraft: EventDesignDraft = {
  currentStep: 'preferences',
  occasionId: '',
  styleIds: [],
  regionalStyleIds: [],
  selectedBandId: '',
  selectedPerformanceIds: [],
  selectedSongIds: [],
  selectedAddonIds: [],
  scheduleUnknown: true,
  eventDate: '',
  startTime: '',
  venueType: 'indoor',
  venueAddress: '',
  guestCount: '',
  specialRequest: '',
  completedBookingId: null,
}

export const useEventDesignStore = create<EventDesignStore>()(
  persist(
    (set) => ({
      ...initialEventDesignDraft,
      updateDraft: (draft) => set(draft),
      reset: () => set({ ...initialEventDesignDraft }),
    }),
    {
      name: 'aldeqqa.event-design.draft',
      storage: createJSONStorage(() => sessionStorage),
    },
  ),
)
