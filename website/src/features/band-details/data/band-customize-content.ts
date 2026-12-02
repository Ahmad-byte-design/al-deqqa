import type { BandCustomizeAddon, BandCustomizeSong } from '../types/band-details.types'

export const DEFAULT_CUSTOMIZE_SONGS: readonly BandCustomizeSong[] = [
  {
    id: 'ya-sham',
    titleKey: 'bandDetails.customize.songs.yaSham.title',
    sourceLabelKey: 'bandDetails.customize.songs.source',
    durationLabel: '4:20',
  },
  {
    id: 'ahd-al-arab',
    titleKey: 'bandDetails.customize.songs.ahdAlArab.title',
    sourceLabelKey: 'bandDetails.customize.songs.source',
    durationLabel: '3:50',
  },
  {
    id: 'dabke-shamiya',
    titleKey: 'bandDetails.customize.songs.dabkeShamiya.title',
    sourceLabelKey: 'bandDetails.customize.songs.source',
    durationLabel: '4:10',
  },
  {
    id: 'mawal-sham',
    titleKey: 'bandDetails.customize.songs.mawalSham.title',
    sourceLabelKey: 'bandDetails.customize.songs.source',
    durationLabel: '3:45',
  },
]

export const DEFAULT_CUSTOMIZE_ADDONS: readonly BandCustomizeAddon[] = [
  {
    id: 'photography',
    titleKey: 'bandDetails.customize.addons.photography.title',
    categoryKey: 'bandDetails.customize.addons.photography.category',
    price: 100,
    imageSrc: '/images/home/gallery/wedding-entrance.webp',
    imageAltKey: 'bandDetails.customize.addons.photography.alt',
  },
  {
    id: 'videography',
    titleKey: 'bandDetails.customize.addons.videography.title',
    categoryKey: 'bandDetails.customize.addons.videography.category',
    price: 150,
    imageSrc: '/images/home/gallery/celebration-opening.png',
    imageAltKey: 'bandDetails.customize.addons.videography.alt',
  },
  {
    id: 'sound-system',
    titleKey: 'bandDetails.customize.addons.soundSystem.title',
    categoryKey: 'bandDetails.customize.addons.soundSystem.category',
    price: 75,
    imageSrc: '/images/home/gallery/engagement-joy.png',
    imageAltKey: 'bandDetails.customize.addons.soundSystem.alt',
  },
  {
    id: 'stage-lighting',
    titleKey: 'bandDetails.customize.addons.stageLighting.title',
    categoryKey: 'bandDetails.customize.addons.stageLighting.category',
    price: 50,
    imageSrc: '/images/home/gallery/wedding-joy.png',
    imageAltKey: 'bandDetails.customize.addons.stageLighting.alt',
  },
]

export const CUSTOMIZE_DEDICATION_MAX_LENGTH = 180