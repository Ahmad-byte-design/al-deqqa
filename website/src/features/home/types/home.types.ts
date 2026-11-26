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
