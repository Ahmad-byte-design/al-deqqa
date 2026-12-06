/** Public destinations shared by the router, public shell and homepage. */
export const PUBLIC_ROUTES = {
  home: '/',
  about: '/about',
  packages: '/packages',
  contact: '/contact',
  join: '/join',
  reservations: '/reservations',
  favorites: '/favorites',
  notifications: '/notifications',
  eventDesign: '/events/new',
  eventDesignSuccess: '/events/new/success',
} as const

export function getBandDetailsRoute(bandId: string): string {
  return `${PUBLIC_ROUTES.packages}/${bandId}`
}

export function getBandCustomizeRoute(bandId: string): string {
  return `${PUBLIC_ROUTES.packages}/${bandId}/customize`
}

export function getBandOccasionRoute(bandId: string): string {
  return `${PUBLIC_ROUTES.packages}/${bandId}/occasion`
}

export function getBandSuccessRoute(bandId: string): string {
  return `${PUBLIC_ROUTES.packages}/${bandId}/success`
}

/** Deposit payment page for one confirmed booking. */
export function getReservationPaymentRoute(bookingId: string): string {
  return `${PUBLIC_ROUTES.reservations}/${encodeURIComponent(bookingId)}/payment`
}

/** Post-payment confirmation shown after the deposit is collected. */
export function getReservationPaymentSuccessRoute(bookingId: string): string {
  return `${getReservationPaymentRoute(bookingId)}/success`
}

export const PROFILE_ROUTES = {
  customer: '/profile',
} as const

export const AUTH_ROUTES = {
  login: '/auth/login',
  register: '/auth/register',
} as const

export const PUBLIC_NAV_ITEMS = [
  { to: PUBLIC_ROUTES.home, labelKey: 'navigation.home', end: true },
  { to: PUBLIC_ROUTES.about, labelKey: 'navigation.about', end: false },
  { to: PUBLIC_ROUTES.packages, labelKey: 'navigation.packages', end: false },
] as const

/** Preserve the page a visitor meant to reach when sign-in is required. */
export function buildLoginUrl(returnTo: string): string {
  return `${AUTH_ROUTES.login}?returnTo=${encodeURIComponent(returnTo)}`
}

/** Only internal absolute paths may be used as a post-login destination. */
export function isSafeReturnTo(value: string | null): value is string {
  return value !== null && value.startsWith('/') && !value.startsWith('//')
}

/**
 * Customer profile is a placeholder until role-specific areas are implemented.
 * Staff areas can still be mapped here once roles are available from the backend.
 */
export function getProfileRoute(): string {
  // TODO(profile): accept the user and use roles to select a role-specific area.
  return PROFILE_ROUTES.customer
}
