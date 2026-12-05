import { packageBands } from '@/features/packages/data/packages-content'
import type { BandDetail } from '../types/band-details.types'

const defaultExperiences: BandDetail['experiences'] = [
  {
    id: 'arada',
    number: '01',
    icon: 'arada',
    titleKey: 'bandDetails.experiences.arada.title',
    descriptionKey: 'bandDetails.experiences.arada.description',
    tagKey: 'bandDetails.experiences.arada.tag',
  },
  {
    id: 'zaffa',
    number: '02',
    icon: 'zaffa',
    titleKey: 'bandDetails.experiences.zaffa.title',
    descriptionKey: 'bandDetails.experiences.zaffa.description',
    tagKey: 'bandDetails.experiences.zaffa.tag',
  },
  {
    id: 'dabke',
    number: '03',
    icon: 'dabke',
    titleKey: 'bandDetails.experiences.dabke.title',
    descriptionKey: 'bandDetails.experiences.dabke.description',
    tagKey: 'bandDetails.experiences.dabke.tag',
  },
]

const defaultDays: BandDetail['days'] = [
  { id: 'sat-18', dayLabelKey: 'bandDetails.days.sat', dayNumber: '18', monthLabelKey: 'bandDetails.months.may', state: 'available' },
  { id: 'sun-19', dayLabelKey: 'bandDetails.days.sun', dayNumber: '19', monthLabelKey: 'bandDetails.months.may', state: 'selected' },
  { id: 'mon-20', dayLabelKey: 'bandDetails.days.mon', dayNumber: '20', monthLabelKey: 'bandDetails.months.may', state: 'unavailable' },
  { id: 'tue-21', dayLabelKey: 'bandDetails.days.tue', dayNumber: '21', monthLabelKey: 'bandDetails.months.may', state: 'available' },
  { id: 'wed-22', dayLabelKey: 'bandDetails.days.wed', dayNumber: '22', monthLabelKey: 'bandDetails.months.may', state: 'available' },
  { id: 'thu-23', dayLabelKey: 'bandDetails.days.thu', dayNumber: '23', monthLabelKey: 'bandDetails.months.may', state: 'available' },
]

const defaultTimeSlots: BandDetail['timeSlots'] = [
  { id: 'slot-1', labelKey: 'bandDetails.timeSlots.4pm', state: 'available' },
  { id: 'slot-2', labelKey: 'bandDetails.timeSlots.5pm', state: 'available' },
  { id: 'slot-3', labelKey: 'bandDetails.timeSlots.7pm', state: 'selected' },
  { id: 'slot-4', labelKey: 'bandDetails.timeSlots.8pm', state: 'available' },
]

const defaultReviews: BandDetail['reviews'] = [
  {
    id: 'review-1',
    authorNameKey: 'bandDetails.reviews.r1.name',
    authorInitialsKey: 'bandDetails.reviews.r1.initials',
    dateKey: 'bandDetails.reviews.r1.date',
    quoteKey: 'bandDetails.reviews.r1.quote',
    avatarTone: 'mint',
  },
  {
    id: 'review-2',
    authorNameKey: 'bandDetails.reviews.r2.name',
    authorInitialsKey: 'bandDetails.reviews.r2.initials',
    dateKey: 'bandDetails.reviews.r2.date',
    quoteKey: 'bandDetails.reviews.r2.quote',
    avatarTone: 'slate',
  },
  {
    id: 'review-3',
    authorNameKey: 'bandDetails.reviews.r3.name',
    authorInitialsKey: 'bandDetails.reviews.r3.initials',
    dateKey: 'bandDetails.reviews.r3.date',
    quoteKey: 'bandDetails.reviews.r3.quote',
    avatarTone: 'sand',
  },
]

/** Localized content keys live in common.json under bandDetails. */
export const leialiAlShamDetail: BandDetail = {
  id: 'leiali-al-sham',
  nameKey: 'bandDetails.bands.leiali.name',
  availabilityKey: 'bandDetails.bands.leiali.availability',
  descriptionKey: 'bandDetails.bands.leiali.description',
  taglineKey: 'bandDetails.bands.leiali.tagline',
  rating: 4.8,
  reviewCount: 128,
  price: 350,
  startingPriceLabelKey: 'bandDetails.startingFrom',
  priceNoteKey: 'bandDetails.bands.leiali.priceNote',
  gallery: {
    main: {
      src: '/images/packages/band-leiali-al-sham.png',
      altKey: 'bandDetails.bands.leiali.gallery.main',
      width: 1672,
      height: 941,
    },
    thumbnails: [
      {
        src: '/images/home/bands/leiali-al-sham.png',
        altKey: 'bandDetails.bands.leiali.gallery.thumb1',
        width: 1672,
        height: 941,
      },
      {
        src: '/images/home/gallery/wedding-entrance.webp',
        altKey: 'bandDetails.bands.leiali.gallery.thumb2',
        width: 410,
        height: 266,
      },
      {
        src: '/images/home/gallery/celebration-opening.png',
        altKey: 'bandDetails.bands.leiali.gallery.thumb3',
        width: 1536,
        height: 1024,
      },
    ],
    videoLabelKey: 'bandDetails.watchShow',
    videoDurationKey: 'bandDetails.bands.leiali.videoDuration',
  },
  experiences: defaultExperiences,
  bookingEyebrowKey: 'bandDetails.booking.eyebrow',
  bookingTitleKey: 'bandDetails.booking.title',
  bookingTitleEmphasisKey: 'bandDetails.booking.titleEmphasis',
  bookingDescriptionKey: 'bandDetails.booking.description',
  bookingSelectedSummaryKey: 'bandDetails.booking.selectedSummary',
  days: defaultDays,
  timeSlots: defaultTimeSlots,
  reviews: defaultReviews,
}

interface FallbackBand {
  id: string
  nameKey: string
  descriptionKey: string
  rating: number
  startingPrice: number
  image: {
    src: string
    altKey: string
    width: number
    height: number
  }
}

function createFallbackDetail(band: FallbackBand): BandDetail {
  return {
    id: band.id,
    nameKey: band.nameKey,
    availabilityKey: 'bandDetails.availability',
    descriptionKey: band.descriptionKey,
    rating: band.rating,
    reviewCount: 128,
    price: band.startingPrice,
    startingPriceLabelKey: 'bandDetails.startingFrom',
    priceNoteKey: 'bandDetails.genericPriceNote',
    gallery: {
      main: {
        src: band.image.src,
        altKey: band.image.altKey,
        width: band.image.width,
        height: band.image.height,
      },
      thumbnails: [
        {
          src: band.image.src,
          altKey: band.image.altKey,
          width: band.image.width,
          height: band.image.height,
        },
        {
          src: '/images/home/gallery/wedding-entrance.webp',
          altKey: 'bandDetails.bands.leiali.gallery.thumb2',
          width: 410,
          height: 266,
        },
        {
          src: '/images/home/gallery/celebration-opening.png',
          altKey: 'bandDetails.bands.leiali.gallery.thumb3',
          width: 1536,
          height: 1024,
        },
      ],
      videoLabelKey: 'bandDetails.watchShow',
      videoDurationKey: 'bandDetails.bands.leiali.videoDuration',
    },
    experiences: defaultExperiences,
    bookingEyebrowKey: 'bandDetails.booking.eyebrow',
    bookingTitleKey: 'bandDetails.booking.title',
    bookingTitleEmphasisKey: 'bandDetails.booking.titleEmphasis',
    bookingDescriptionKey: 'bandDetails.booking.description',
    bookingSelectedSummaryKey: 'bandDetails.booking.selectedSummary',
    days: defaultDays,
    timeSlots: defaultTimeSlots,
    reviews: defaultReviews,
  }
}

/**
 * Neutral design shell for backend-only bands that are not in the local
 * catalogue. Live API values replace the copy and imagery in the mapper.
 */
export function createBandDetailShell(bandId: string): BandDetail {
  return {
    ...leialiAlShamDetail,
    id: bandId,
    nameKey: 'bandDetails.generic.name',
    descriptionKey: 'bandDetails.generic.description',
    name: undefined,
    description: undefined,
    availability: undefined,
    backendId: bandId,
    apiSongs: [],
    apiAddons: [],
    apiPackages: [],
  }
}

const explicitDetails: Record<string, BandDetail> = {
  'leiali-al-sham': leialiAlShamDetail,
}

/** Homepage bands that are not part of the ready-package catalogue. */
const homeBandDetails: Record<string, BandDetail> = {
  istanbul: createFallbackDetail({
    id: 'istanbul',
    nameKey: 'home.bands.names.istanbul',
    descriptionKey: 'home.bands.descriptions.istanbul',
    rating: 4.7,
    startingPrice: 325,
    image: {
      src: '/images/home/bands/istanbul.png',
      altKey: 'home.bands.alts.istanbul',
      width: 375,
      height: 167,
    },
  }),
  bollywood: createFallbackDetail({
    id: 'bollywood',
    nameKey: 'home.bands.names.bollywood',
    descriptionKey: 'home.bands.descriptions.bollywood',
    rating: 4.7,
    startingPrice: 330,
    image: {
      src: '/images/home/bands/bollywood.png',
      altKey: 'home.bands.alts.bollywood',
      width: 375,
      height: 167,
    },
  }),
}

export const bandDetailsById: Record<string, BandDetail> = {
  ...Object.fromEntries(
    packageBands.map((band) => [band.id, explicitDetails[band.id] ?? createFallbackDetail(band)]),
  ),
  ...homeBandDetails,
}

export function getBandDetail(bandId: string | undefined): BandDetail | undefined {
  if (!bandId) return undefined
  return bandDetailsById[bandId]
}
