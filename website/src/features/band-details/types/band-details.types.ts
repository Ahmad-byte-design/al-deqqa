export interface BandDetailGalleryImage {
  altKey: string
  height: number
  src: string
  width: number
}

export interface BandDetailExperience {
  descriptionKey: string
  icon: 'arada' | 'zaffa' | 'dabke'
  id: string
  number: string
  tagKey: string
  titleKey: string
}

export interface BandDetailReview {
  authorInitialsKey: string
  authorNameKey: string
  avatarTone: 'sand' | 'slate' | 'mint'
  dateKey: string
  id: string
  quoteKey: string
}

export interface BandDetailTimeSlot {
  id: string
  labelKey: string
  state: 'available' | 'selected' | 'unavailable'
}

export interface BandCustomizeSong {
  durationLabel: string
  id: string
  sourceLabelKey: string
  titleKey: string
}

export interface BandCustomizeAddon {
  categoryKey: string
  id: string
  imageAltKey: string
  imageSrc: string
  price: number
  titleKey: string
}

export interface BandDetailDay {
  dayLabelKey: string
  dayNumber: string
  id: string
  monthLabelKey: string
  state: 'available' | 'selected' | 'unavailable'
}

export interface BandDetail {
  availabilityKey: string
  bookingDescriptionKey: string
  bookingEyebrowKey: string
  bookingSelectedSummaryKey: string
  bookingTitleEmphasisKey: string
  bookingTitleKey: string
  days: readonly BandDetailDay[]
  descriptionKey: string
  experiences: readonly BandDetailExperience[]
  gallery: {
    main: BandDetailGalleryImage
    thumbnails: readonly BandDetailGalleryImage[]
    videoDurationKey: string
    videoLabelKey: string
  }
  id: string
  nameKey: string
  price: number
  priceNoteKey: string
  rating: number
  reviewCount: number
  reviews: readonly BandDetailReview[]
  startingPriceLabelKey: string
  taglineKey?: string
  timeSlots: readonly BandDetailTimeSlot[]
}
