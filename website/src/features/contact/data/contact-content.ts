/** Static content for the Figma contact frame. Translatable copy stays in locale files. */

export const CONTACT_ASSETS = {
  introIllustration: '/images/contact/intro-illustration.webp',
  whatsappPhone: '/images/contact/whatsapp-phone.webp',
  featureIcons: {
    booking: '/images/contact/icon-booking.svg',
    preview: '/images/contact/icon-preview.svg',
    bands: '/images/contact/icon-bands.svg',
    details: '/images/contact/icon-details.svg',
    packages: '/images/contact/icon-packages.svg',
    occasions: '/images/contact/icon-occasions.svg',
  },
  detailIcons: {
    phone: '/images/contact/icon-phone.svg',
    email: '/images/contact/icon-email.svg',
    location: '/images/contact/icon-location.svg',
  },
  sendIcon: '/images/contact/icon-send.svg',
  whatsappIcon: '/images/contact/icon-whatsapp.svg',
} as const

export interface ContactFeature {
  id: string
  iconSrc: string
  titleKey: string
  descriptionKey: string
}

export const contactFeatures: readonly ContactFeature[] = [
  {
    id: 'booking',
    iconSrc: CONTACT_ASSETS.featureIcons.booking,
    titleKey: 'contact.features.booking.title',
    descriptionKey: 'contact.features.booking.description',
  },
  {
    id: 'preview',
    iconSrc: CONTACT_ASSETS.featureIcons.preview,
    titleKey: 'contact.features.preview.title',
    descriptionKey: 'contact.features.preview.description',
  },
  {
    id: 'bands',
    iconSrc: CONTACT_ASSETS.featureIcons.bands,
    titleKey: 'contact.features.bands.title',
    descriptionKey: 'contact.features.bands.description',
  },
  {
    id: 'details',
    iconSrc: CONTACT_ASSETS.featureIcons.details,
    titleKey: 'contact.features.details.title',
    descriptionKey: 'contact.features.details.description',
  },
  {
    id: 'packages',
    iconSrc: CONTACT_ASSETS.featureIcons.packages,
    titleKey: 'contact.features.packages.title',
    descriptionKey: 'contact.features.packages.description',
  },
  {
    id: 'occasions',
    iconSrc: CONTACT_ASSETS.featureIcons.occasions,
    titleKey: 'contact.features.occasions.title',
    descriptionKey: 'contact.features.occasions.description',
  },
]

export interface ContactDetailRow {
  id: string
  iconSrc: string
  iconWidth: number
  iconHeight: number
  valueKey: string
  direction?: 'ltr'
}

export const contactDetails: readonly ContactDetailRow[] = [
  {
    id: 'phone',
    iconSrc: CONTACT_ASSETS.detailIcons.phone,
    iconWidth: 48,
    iconHeight: 48,
    valueKey: 'contact.details.phone',
    direction: 'ltr',
  },
  {
    id: 'email',
    iconSrc: CONTACT_ASSETS.detailIcons.email,
    iconWidth: 48,
    iconHeight: 48,
    valueKey: 'contact.details.email',
    direction: 'ltr',
  },
  {
    id: 'location',
    iconSrc: CONTACT_ASSETS.detailIcons.location,
    iconWidth: 48,
    iconHeight: 48,
    valueKey: 'contact.details.location',
    direction: 'ltr',
  },
]

export const contactInquiryTypes = ['customer', 'band'] as const
export type ContactInquiryType = (typeof contactInquiryTypes)[number]
