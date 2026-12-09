import { packageFilters } from '@/features/packages/data/packages-content'
import type {
  EventDesignStep,
  EventOccasionOption,
  EventRegionalGroup,
  EventStyleOption,
} from '../types/event-design.types'

export const EVENT_DESIGN_STEPS: EventDesignStep[] = [
  {
    id: 'preferences',
    labelKey: 'events.design.stepper.preferences',
  },
  {
    id: 'program',
    labelKey: 'events.design.stepper.program',
  },
  {
    id: 'review',
    labelKey: 'events.design.stepper.review',
  },
]

export const EVENT_OCCASIONS: EventOccasionOption[] = [
  {
    id: 'homecoming',
    labelKey: 'events.design.occasions.homecoming',
    iconSrc: '/images/events/occasions/plane.svg',
  },
  {
    id: 'opening',
    labelKey: 'events.design.occasions.opening',
    iconSrc: '/images/events/occasions/store.svg',
  },
  {
    id: 'birthday',
    labelKey: 'events.design.occasions.birthday',
    iconSrc: '/images/events/occasions/cake.svg',
  },
  {
    id: 'graduation',
    labelKey: 'events.design.occasions.graduation',
    iconSrc: '/images/events/occasions/graduation.svg',
  },
  {
    id: 'engagement',
    labelKey: 'events.design.occasions.engagement',
    iconSrc: '/images/events/occasions/ring.svg',
  },
  {
    id: 'wedding',
    labelKey: 'events.design.occasions.wedding',
    iconSrc: '/images/events/occasions/wedding-rings.svg',
  },
]

// Event type choices (first section: "شو الطابع اللي بتحبه؟") — from packages filters
export const EVENT_TYPE_OPTIONS: EventStyleOption[] = [
  {
    id: 'arabic-middle-east',
    labelKey: 'packages.filters.type.arabicMiddleEast',
    iconSrc: '/images/events/styles/sham-domes.svg',
  },
  {
    id: 'asian',
    labelKey: 'packages.filters.type.asian',
    iconSrc: '/images/events/styles/korean-gate.svg',
  },
  {
    id: 'latin',
    labelKey: 'packages.filters.type.latin',
    iconSrc: '/images/events/styles/circassian-dancer.svg',
  },
  {
    id: 'european-mediterranean',
    labelKey: 'packages.filters.type.europeanMediterranean',
    iconSrc: '/images/events/styles/istanbul.svg',
  },
  {
    id: 'african',
    labelKey: 'packages.filters.type.african',
    iconSrc: '/images/events/styles/lotus.svg',
  },
]

/** Theme options (second section: "أي ستايل بتفضل؟"), filtered by selected type ids */
export function getEventThemeOptions(selectedTypeIds: string[]) {
  return packageFilters.filter(
    (f) => f.group === 'theme' && f.parentId && selectedTypeIds.includes(f.parentId),
  )
}

/** For backward-compatible grouping in UI if needed */
export const EVENT_REGIONAL_GROUPS: EventRegionalGroup[] = []