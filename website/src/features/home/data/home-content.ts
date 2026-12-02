import { PUBLIC_ROUTES } from '@/app/router/routes'
import type {
  BandItem,
  BenefitItem,
  BookingStep,
  FooterContactItem,
  GalleryItem,
  MomentItem,
  StartingOption,
  StartPanel,
  StatItem,
} from '../types/home.types'

/** Local, typed content. Copy lives in locale files; images are approved local assets. */
export const benefits: BenefitItem[] = [
  { id: 'schedule', icon: 'calendar', labelKey: 'home.benefits.schedule' },
  { id: 'atmosphere', icon: 'sparkle', labelKey: 'home.benefits.atmosphere' },
  { id: 'bands', icon: 'shield', labelKey: 'home.benefits.bands' },
  { id: 'support', icon: 'headset', labelKey: 'home.benefits.support' },
]

export const startingOptions: StartingOption[] = [
  {
    id: 'design',
    image: {
      id: 'oud-player',
      src: '/images/home/options/oud-player.webp',
      altKey: 'home.options.alts.oud',
      width: 1000,
      height: 750,
    },
    headingKey: 'home.options.design.title',
    descriptionKey: 'home.options.design.description',
    ctaKey: 'home.options.design.cta',
    to: PUBLIC_ROUTES.eventDesign,
  },
  {
    id: 'packages',
    image: {
      id: 'dabke-troupe',
      src: '/images/home/gallery/dabke-troupe-01.webp',
      altKey: 'home.options.alts.dabke',
      width: 1200,
      height: 1042,
    },
    headingKey: 'home.options.packages.title',
    descriptionKey: 'home.options.packages.description',
    ctaKey: 'home.options.packages.cta',
    to: PUBLIC_ROUTES.packages,
  },
]

export const galleryItems: GalleryItem[] = [
  {
    id: 'levantine',
    src: '/images/home/gallery/daf-player.webp',
    altKey: 'home.gallery.alts.levantine',
    captionKey: 'home.gallery.captions.levantine',
    width: 768,
    height: 1024,
  },
  {
    id: 'jordanian-dabke',
    src: '/images/home/gallery/jordanian-dabke.webp',
    altKey: 'home.gallery.alts.jordanianDabke',
    captionKey: 'home.gallery.captions.jordanianDabke',
    width: 410,
    height: 266,
  },
  {
    id: 'entrance',
    src: '/images/home/gallery/wedding-entrance.webp',
    altKey: 'home.gallery.alts.entrance',
    captionKey: 'home.gallery.captions.entrance',
    width: 1024,
    height: 768,
  },
  {
    id: 'singer',
    src: '/images/home/gallery/arabic-singer.webp',
    altKey: 'home.gallery.alts.singer',
    captionKey: 'home.gallery.captions.singer',
    width: 499,
    height: 334,
  },
  {
    id: 'drums',
    src: '/images/home/gallery/darbuka.webp',
    altKey: 'home.gallery.alts.drums',
    captionKey: 'home.gallery.captions.drums',
    width: 1023,
    height: 530,
  },
]

/** Figma frame 3:3 content. All images are local copies of the design assets. */
export const stats: StatItem[] = [
  {
    id: 'clients',
    icon: '/images/home/stats/icon-party.svg',
    value: '+10,000',
    labelKey: 'home.stats.clients',
  },
  {
    id: 'events',
    icon: '/images/home/stats/icon-calendar.svg',
    value: '+3,500',
    labelKey: 'home.stats.events',
  },
  {
    id: 'bands',
    icon: '/images/home/stats/icon-artists.svg',
    value: '+150',
    labelKey: 'home.stats.bands',
  },
  {
    id: 'rating',
    icon: '/images/home/stats/icon-star.svg',
    value: '4.8',
    labelKey: 'home.stats.rating',
  },
]

/** Right-to-left reading order: graduation → engagement → homecoming → wedding → opening. */
export const moments: MomentItem[] = [
  {
    id: 'graduation',
    src: '/images/home/gallery/graduation-joy.png',
    altKey: 'home.moments.alts.graduation',
    captionKey: 'home.moments.captions.graduation',
    width: 207,
    height: 283,
  },
  {
    id: 'engagement',
    src: '/images/home/gallery/engagement-joy.png',
    altKey: 'home.moments.alts.engagement',
    captionKey: 'home.moments.captions.engagement',
    width: 207,
    height: 283,
  },
  {
    id: 'homecoming',
    src: '/images/home/gallery/diaspora-return.png',
    altKey: 'home.moments.alts.homecoming',
    captionKey: 'home.moments.captions.homecoming',
    width: 207,
    height: 283,
  },
  {
    id: 'wedding',
    src: '/images/home/gallery/wedding-joy.png',
    altKey: 'home.moments.alts.wedding',
    captionKey: 'home.moments.captions.wedding',
    width: 207,
    height: 283,
  },
  {
    id: 'opening',
    src: '/images/home/gallery/celebration-opening.png',
    altKey: 'home.moments.alts.opening',
    captionKey: 'home.moments.captions.opening',
    width: 207,
    height: 283,
  },
]

export const bands: BandItem[] = [
  {
    id: 'leiali-al-sham',
    src: '/images/home/bands/leiali-al-sham.png',
    altKey: 'home.bands.alts.leiali',
    nameKey: 'home.bands.names.leiali',
    descriptionKey: 'home.bands.descriptions.leiali',
    rating: '4.8',
    priceKey: 'home.bands.prices.leiali',
    width: 375,
    height: 167,
  },
  {
    id: 'istanbul',
    src: '/images/home/bands/istanbul.png',
    altKey: 'home.bands.alts.istanbul',
    nameKey: 'home.bands.names.istanbul',
    descriptionKey: 'home.bands.descriptions.istanbul',
    rating: '4.7',
    priceKey: 'home.bands.prices.istanbul',
    width: 375,
    height: 167,
  },
  {
    id: 'bollywood',
    src: '/images/home/bands/bollywood.png',
    altKey: 'home.bands.alts.bollywood',
    nameKey: 'home.bands.names.bollywood',
    descriptionKey: 'home.bands.descriptions.bollywood',
    rating: '4.7',
    priceKey: 'home.bands.prices.bollywood',
    width: 375,
    height: 167,
  },
]

export const startPanels: StartPanel[] = [
  {
    id: 'packages',
    image: {
      id: 'ready-packages',
      src: '/images/home/options/packages.png',
      altKey: 'home.start.alts.packages',
      width: 605,
      height: 319,
    },
    titleKey: 'home.start.packages.title',
    descriptionKey: 'home.start.packages.description',
    ctaKey: 'home.start.packages.cta',
    to: PUBLIC_ROUTES.packages,
    variant: 'packages',
  },
  {
    id: 'design',
    image: {
      id: 'design-event',
      src: '/images/home/options/design.png',
      altKey: 'home.start.alts.design',
      width: 605,
      height: 319,
    },
    titleKey: 'home.start.design.title',
    descriptionKey: 'home.start.design.description',
    ctaKey: 'home.start.design.cta',
    to: PUBLIC_ROUTES.eventDesign,
    variant: 'design',
  },
]

export const bookingSteps: BookingStep[] = [
  {
    id: 'choose-offer',
    src: '/images/home/booking/step-1-offer.png',
    altKey: 'home.booking.alts.choose',
    wave: '/images/home/booking/step-1-wave.svg',
    number: '1',
    titleKey: 'home.booking.steps.choose.title',
    descriptionKey: 'home.booking.steps.choose.description',
    width: 282,
    height: 272,
  },
  {
    id: 'date-place',
    src: '/images/home/booking/step-2-details.png',
    altKey: 'home.booking.alts.schedule',
    wave: '/images/home/booking/step-2-wave.svg',
    number: '2',
    titleKey: 'home.booking.steps.schedule.title',
    descriptionKey: 'home.booking.steps.schedule.description',
    width: 281,
    height: 280,
  },
  {
    id: 'confirm',
    src: '/images/home/booking/step-3-confirm.png',
    altKey: 'home.booking.alts.confirm',
    wave: '/images/home/booking/step-3-wave.svg',
    number: '3',
    titleKey: 'home.booking.steps.confirm.title',
    descriptionKey: 'home.booking.steps.confirm.description',
    width: 282,
    height: 279,
  },
]

export const footerContacts: FooterContactItem[] = [
  {
    id: 'phone',
    labelKey: 'home.footerHome.phone',
    icon: '/images/home/footer/icon-phone.svg',
    href: 'tel:+966114508920',
  },
  {
    id: 'email',
    labelKey: 'home.footerHome.email',
    icon: '/images/home/footer/icon-email.svg',
    href: 'mailto:contact@aaldeqqah.sa',
  },
  {
    id: 'location',
    labelKey: 'home.footerHome.location',
    icon: '/images/home/footer/icon-location.svg',
  },
  {
    id: 'support',
    labelKey: 'home.footerHome.support',
    icon: '/images/home/footer/icon-support.svg',
  },
]
