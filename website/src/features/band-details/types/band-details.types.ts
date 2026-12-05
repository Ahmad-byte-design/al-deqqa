export interface BandDetailGalleryImage {
  altKey: string
  height: number
  src: string
  width: number
  /** Backend-provided alt text; design keys remain the fallback. */
  alt?: string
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
  /** Backend song label and id used when creating a booking. */
  title?: string
  apiId?: string
}

export interface BandCustomizeAddon {
  categoryKey: string
  id: string
  imageAltKey: string
  imageSrc: string
  price: number
  titleKey: string
  /** Backend addon label and id used when creating a booking. */
  title?: string
  category?: string
  apiId?: string
}

export interface BandDetailDay {
  dayLabelKey: string
  dayNumber: string
  id: string
  monthLabelKey: string
  state: 'available' | 'selected' | 'unavailable'
}

export interface ApiBandSongRecord {
  id: string
  title: string
  performanceTypeId?: string | null
  performanceTypeName?: string | null
}

export interface ApiBandAddonRecord {
  id: string
  addonId?: string
  name: string
  description?: string | null
  price: string | number
}

export interface ApiBandPackageRecord {
  id: string
  name: string
  description?: string | null
  price: string | number
  durationMinutes?: number | null
  includedSongsCount?: number | null
  isActive?: boolean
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
  /** Backend-sourced display values layered over the unchanged design copy. */
  name?: string
  description?: string
  availability?: string
  backendId?: string
  apiSongs?: readonly ApiBandSongRecord[]
  apiAddons?: readonly ApiBandAddonRecord[]
  apiPackages?: readonly ApiBandPackageRecord[]
}
