import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { EventDesignStepId } from '../types/event-design.types'

export interface PerformanceCustomization {
  lineup: 'any' | 'male' | 'female' | 'mixed'
  durationMinutes: string
  performersCount: string
  startTime: string
  songRequest: string
  shoutout: string
  notes: string
  addonIds: string[]
}

export interface EventDesignDraft {
  currentStep: EventDesignStepId
  occasionId: string
  selectedTypeIds: string[]
  selectedThemeIds: string[]
  selectedBandId: string
  selectedPerformanceIds: string[]
  selectedSongIds: string[]
  selectedAddonIds: string[]
  addonQuantities: Record<string, number>
  performanceCustomizations: Record<string, PerformanceCustomization>
  scheduleUnknown: boolean
  eventDate: string
  startTime: string
  venueType: 'indoor' | 'outdoor'
  venueAddress: string
  venueArea: string
  outdoorPlace: string
  permitChoice: 'hasPermit' | 'needHelp' | ''
  guestCount: string
  durationMinutes: string
  specialRequest: string
  extraSongRequest: string
  completedBookingId: string | null
}

interface EventDesignStore extends EventDesignDraft {
  updateDraft: (draft: Partial<EventDesignDraft>) => void
  reset: () => void
}

export const initialEventDesignDraft: EventDesignDraft = {
  currentStep: 'preferences',
  occasionId: '',
  selectedTypeIds: [],
  selectedThemeIds: [],
  selectedBandId: '',
  selectedPerformanceIds: [],
  selectedSongIds: [],
  selectedAddonIds: [],
  addonQuantities: {},
  performanceCustomizations: {},
  scheduleUnknown: true,
  eventDate: '',
  startTime: '',
  venueType: 'outdoor',
  venueAddress: '',
  venueArea: '',
  outdoorPlace: '',
  permitChoice: '',
  guestCount: '',
  durationMinutes: '120',
  specialRequest: '',
  extraSongRequest: '',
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