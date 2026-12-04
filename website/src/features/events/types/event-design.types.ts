/** Content model for the custom event-design wizard. */
export type EventDesignStepId =
  | 'preferences'
  | 'program'
  | 'details'
  | 'review'

export interface EventDesignStep {
  id: EventDesignStepId
  labelKey: string
}

export interface EventOccasionOption {
  id: string
  labelKey: string
  iconSrc: string
  label?: string
  backendId?: string
}

export interface EventStyleOption {
  id: string
  labelKey: string
  iconSrc: string
  label?: string
  backendId?: string
}

export interface EventRegionalGroup {
  id: string
  labelKey: string
  options: EventRegionalOption[]
}

export interface EventRegionalOption {
  id: string
  labelKey: string
  label?: string
  backendId?: string
}
