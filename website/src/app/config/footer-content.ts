import { PUBLIC_ROUTES } from '@/app/router/routes'

/** Static content for the shared footer. Visible strings stay in the locale files. */
export interface FooterIconItem {
  id: string
  iconSrc: string
  iconWidth: number
  iconHeight: number
  labelKey: string
}

export const footerTrustBadges: readonly FooterIconItem[] = [
  {
    id: 'payment',
    iconSrc: '/images/home/footer/icon-payment.svg',
    iconWidth: 10.667,
    iconHeight: 14,
    labelKey: 'home.footerHome.payment',
  },
  {
    id: 'quality',
    iconSrc: '/images/home/footer/icon-quality.svg',
    iconWidth: 13.333,
    iconHeight: 13.333,
    labelKey: 'home.footerHome.quality',
  },
  {
    id: 'contract',
    iconSrc: '/images/home/footer/icon-contract.svg',
    iconWidth: 12,
    iconHeight: 13.333,
    labelKey: 'home.footerHome.contract',
  },
  {
    id: 'guarantee',
    iconSrc: '/images/home/footer/icon-contract.svg',
    iconWidth: 15,
    iconHeight: 15,
    labelKey: 'home.footerHome.guarantee',
  }
]

export interface FooterContactItem extends FooterIconItem {
  href?: string
  direction?: 'ltr' | 'rtl'
}

export const footerContactItems: readonly FooterContactItem[] = [
  {
    id: 'phone',
    iconSrc: '/images/home/footer/icon-phone.svg',
    iconWidth: 13.5,
    iconHeight: 13.5,
    labelKey: 'home.footerHome.phone',
    href: 'tel:+966114508920',
    direction: 'ltr',
  },
  {
    id: 'email',
    iconSrc: '/images/home/footer/icon-email.svg',
    iconWidth: 15,
    iconHeight: 12,
    labelKey: 'home.footerHome.email',
    href: 'mailto:contact@aaldeqqah.sa',
    direction: 'ltr',
  },
  {
    id: 'location',
    iconSrc: '/images/home/footer/icon-location.svg',
    iconWidth: 12,
    iconHeight: 15,
    labelKey: 'home.footerHome.location',
  },
  {
    id: 'support',
    iconSrc: '/images/home/footer/icon-support.svg',
    iconWidth: 15,
    iconHeight: 15,
    labelKey: 'home.footerHome.support',
  },
]

export interface FooterQuickLink {
  id: string
  labelKey: string
  to: string
  requiresAuth?: boolean
}

export const footerQuickLinks: readonly FooterQuickLink[] = [
  {
    id: 'home',
    labelKey: 'home.footerHome.links.home',
    to: PUBLIC_ROUTES.home,
  },
  {
    id: 'about',
    labelKey: 'home.footerHome.links.about',
    to: PUBLIC_ROUTES.about,
  },
  {
    id: 'packages',
    labelKey: 'home.footerHome.links.packages',
    to: PUBLIC_ROUTES.packages,
  },
  {
    id: 'design',
    labelKey: 'home.footerHome.links.design',
    to: PUBLIC_ROUTES.eventDesign,
  },
  {
    id: 'reservations',
    labelKey: 'home.footerHome.links.reservations',
    to: PUBLIC_ROUTES.reservations,
    requiresAuth: true,
  },
]

export const footerVerifiedIcon = '/images/home/footer/icon-verified.svg'
