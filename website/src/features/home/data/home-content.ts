import { PUBLIC_ROUTES } from '@/app/router/routes'
import type { BenefitItem, GalleryItem, StartingOption } from '../types/home.types'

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
    to: PUBLIC_ROUTES.design,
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
