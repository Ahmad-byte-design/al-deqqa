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
    id: 'details',
    labelKey: 'events.design.stepper.details',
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

export const EVENT_STYLES: EventStyleOption[] = [
  {
    id: 'asian',
    labelKey: 'events.design.styles.asian',
    iconSrc: '/images/events/styles/korean-gate.svg',
  },
  {
    id: 'european',
    labelKey: 'events.design.styles.european',
    iconSrc: '/images/events/styles/istanbul.svg',
  },
  {
    id: 'latin',
    labelKey: 'events.design.styles.latin',
    iconSrc: '/images/events/styles/circassian-dancer.svg',
  },
  {
    id: 'african',
    labelKey: 'events.design.styles.african',
    iconSrc: '/images/events/styles/lotus.svg',
  },
  {
    id: 'arab',
    labelKey: 'events.design.styles.arab',
    iconSrc: '/images/events/styles/sham-domes.svg',
  },
]

export const EVENT_REGIONAL_GROUPS: EventRegionalGroup[] = [
  {
    id: 'arab',
    labelKey: 'events.design.groups.arab',
    options: [
      { id: 'gulf', labelKey: 'events.design.regional.gulf' },
      { id: 'iraqi', labelKey: 'events.design.regional.iraqi' },
      { id: 'egyptian', labelKey: 'events.design.regional.egyptian' },
      { id: 'levantine', labelKey: 'events.design.regional.levantine' },
    ],
  },
  {
    id: 'latin',
    labelKey: 'events.design.groups.latin',
    options: [
      { id: 'pakistani', labelKey: 'events.design.regional.pakistani' },
      { id: 'chinese', labelKey: 'events.design.regional.chinese' },
      { id: 'korean', labelKey: 'events.design.regional.korean' },
      { id: 'indian', labelKey: 'events.design.regional.indian' },
    ],
  },
]
