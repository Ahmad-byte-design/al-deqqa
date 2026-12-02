export interface OccasionOption {
  id: string
  labelKey: string
}

export type OccasionPlaceType = 'outdoor' | 'indoor'

export type OccasionOutdoorPlaceId =
  | 'publicGarden'
  | 'street'
  | 'openSpace'
  | 'privateGarden'

/** Figma defaults for the third booking step. */
export const OCCASION_DEFAULT_TIME_ID = '8pm'
export const OCCASION_DEFAULT_DAY_ID = 'sun'
export const OCCASION_DEFAULT_DATE_ID = 'feb15'
export const OCCASION_DEFAULT_PLACE_TYPE: OccasionPlaceType = 'outdoor'
export const OCCASION_DEFAULT_OUTDOOR_PLACE: OccasionOutdoorPlaceId = 'publicGarden'

export const occasionTimeOptions: readonly OccasionOption[] = [
  { id: '4pm', labelKey: 'bandDetails.timeSlots.4pm' },
  { id: '5pm', labelKey: 'bandDetails.timeSlots.5pm' },
  { id: '7pm', labelKey: 'bandDetails.timeSlots.7pm' },
  { id: '8pm', labelKey: 'bandDetails.timeSlots.8pm' },
]

export const occasionDayOptions: readonly OccasionOption[] = [
  { id: 'sat', labelKey: 'bandDetails.days.sat' },
  { id: 'sun', labelKey: 'bandDetails.days.sun' },
  { id: 'mon', labelKey: 'bandDetails.days.mon' },
  { id: 'tue', labelKey: 'bandDetails.days.tue' },
  { id: 'wed', labelKey: 'bandDetails.days.wed' },
  { id: 'thu', labelKey: 'bandDetails.days.thu' },
]

export const occasionDateOptions: readonly OccasionOption[] = [
  { id: 'feb15', labelKey: 'bandDetails.occasion.dates.feb15' },
  { id: 'feb16', labelKey: 'bandDetails.occasion.dates.feb16' },
  { id: 'feb17', labelKey: 'bandDetails.occasion.dates.feb17' },
]

export const occasionPlaceTypes: readonly {
  id: OccasionPlaceType
  titleKey: string
  descriptionKey: string
}[] = [
  {
    id: 'outdoor',
    titleKey: 'bandDetails.occasion.type.outdoor',
    descriptionKey: 'bandDetails.occasion.type.outdoorDescription',
  },
  {
    id: 'indoor',
    titleKey: 'bandDetails.occasion.type.indoor',
    descriptionKey: 'bandDetails.occasion.type.indoorDescription',
  },
]

export const occasionOutdoorPlaces: readonly {
  id: OccasionOutdoorPlaceId
  labelKey: string
}[] = [
  { id: 'publicGarden', labelKey: 'bandDetails.occasion.outdoorDetails.publicGarden' },
  { id: 'street', labelKey: 'bandDetails.occasion.outdoorDetails.street' },
  { id: 'openSpace', labelKey: 'bandDetails.occasion.outdoorDetails.openSpace' },
  { id: 'privateGarden', labelKey: 'bandDetails.occasion.outdoorDetails.privateGarden' },
]

/** Recovered summary breakdown from the supplied frame. */
export const occasionPricing = {
  customization: 50,
  additionalServices: 25,
  transport: 10,
  depositPercent: 20,
} as const

export function getOccasionTotal(basePrice: number): {
  deposit: number
  remaining: number
  total: number
} {
  const total =
    basePrice +
    occasionPricing.customization +
    occasionPricing.additionalServices +
    occasionPricing.transport
  const deposit = Math.round((total * occasionPricing.depositPercent) / 100)

  return { deposit, remaining: total - deposit, total }
}
