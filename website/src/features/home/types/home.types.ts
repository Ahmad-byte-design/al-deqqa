export interface HomeImage {
  id: string
  src: string
  altKey: string
  width: number
  height: number
}

export type BenefitIcon = 'calendar' | 'sparkle' | 'shield' | 'headset'

export interface BenefitItem {
  id: string
  icon: BenefitIcon
  labelKey: string
}

export interface StartingOption {
  id: string
  image: HomeImage
  headingKey: string
  descriptionKey: string
  ctaKey: string
  to: string
}

export interface GalleryItem extends HomeImage {
  captionKey: string
}

/** Types below back the Figma home-page composition (frame 3:3). */
export interface StatItem {
  id: string
  icon: string
  value: string
  labelKey: string
}

export interface MomentItem extends HomeImage {
  captionKey: string
}

export interface BandItem extends HomeImage {
  nameKey: string
  descriptionKey: string
  rating: string
  priceKey: string
}

export interface StartPanel {
  id: string
  image: HomeImage
  titleKey: string
  descriptionKey: string
  ctaKey: string
  to: string
  variant: 'design' | 'packages'
}

export interface BookingStep extends HomeImage {
  number: string
  titleKey: string
  descriptionKey: string
  wave: string
}

export interface FooterContactItem {
  id: string
  labelKey: string
  icon: string
  href?: string
}
