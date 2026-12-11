export type ReservationStatus =
  | 'awaitingConfirmation'
  | 'processing'
  | 'awaitingDeposit'
  | 'confirmed'
  | 'cancelled'
  | 'expired'

export type ReservationFilter = 'all' | ReservationStatus

/** One selectable value inside a custom event-design snapshot. */
export interface ReservationDesignValue {
  label?: string
  labelKey?: string
}

/** A labelled row describing a choice made while designing a custom event. */
export interface ReservationDesignRow {
  labelKey: string
  labelParams?: Record<string, string | number>
  values: ReservationDesignValue[]
}

export interface Reservation {
  bandNameKey: string
  bandName?: string
  /** Custom event-design bookings are grouped under one custom-band title. */
  custom?: boolean
  dateKey: string
  date?: string
  /** Snapshot of the event-design wizard, shown in the details panel. */
  design?: ReservationDesignRow[]
  id: string
  image: {
    altKey: string
    alt?: string
    height: number
    src: string
    width: number
  }
  locationKey: string
  location?: string
  /** Backend bookings provide the deposit; local fallback derives it from price. */
  deposit?: number
  /** True only when the backend booking is confirmed and the deposit is payable. */
  payable?: boolean
  /** Design price is already the final total, so the deposit is derived from it. */
  price: number
  reasonKey?: string
  reason?: string
  reference: string
  status: ReservationStatus
  timeKey: string
  time?: string
}

export const reservationFilters: readonly {
  id: ReservationFilter
  labelKey: string
}[] = [
  { id: 'all', labelKey: 'reservations.tabs.all' },
  { id: 'processing', labelKey: 'reservations.tabs.processing' },
  { id: 'awaitingConfirmation', labelKey: 'reservations.tabs.awaitingConfirmation' },
  { id: 'awaitingDeposit', labelKey: 'reservations.tabs.awaitingDeposit' },
  { id: 'confirmed', labelKey: 'reservations.tabs.confirmed' },
  { id: 'cancelled', labelKey: 'reservations.tabs.cancelled' },
]

export const RESERVATION_DEPOSIT_PERCENT = 20

export const reservations: readonly Reservation[] = [
  {
    id: 'leiali',
    bandNameKey: 'reservations.bands.leiali',
    status: 'awaitingConfirmation',
    locationKey: 'reservations.locations.rifDimashq',
    timeKey: 'reservations.times.730pm',
    dateKey: 'reservations.dates.tueFeb17',
    price: 320,
    reference: 'DL-2041',
    image: {
      src: '/images/home/bands/leiali-al-sham.png',
      altKey: 'reservations.images.leiali',
      width: 1672,
      height: 941,
    },
  },
  {
    id: 'latino',
    bandNameKey: 'reservations.bands.latino',
    status: 'processing',
    locationKey: 'reservations.locations.damascusHotel',
    timeKey: 'reservations.times.830pm',
    dateKey: 'reservations.dates.thuMay7',
    price: 390,
    reference: 'DL-2038',
    image: {
      src: '/images/home/bands/istanbul.png',
      altKey: 'reservations.images.latino',
      width: 1672,
      height: 941,
    },
  },
  {
    id: 'dan',
    bandNameKey: 'reservations.bands.dan',
    status: 'cancelled',
    locationKey: 'reservations.locations.rifDimashq',
    timeKey: 'reservations.times.730pm',
    dateKey: 'reservations.dates.tueFeb17',
    price: 320,
    reference: 'DL-2033',
    reasonKey: 'reservations.reasons.scheduleChange',
    image: {
      src: '/images/packages/band-daqqa-wa-farha.png',
      altKey: 'reservations.images.dan',
      width: 1536,
      height: 1024,
    },
  },
  {
    id: 'nagham',
    bandNameKey: 'reservations.bands.nagham',
    status: 'confirmed',
    locationKey: 'reservations.locations.rifDimashq',
    timeKey: 'reservations.times.730pm',
    dateKey: 'reservations.dates.tueFeb17',
    price: 320,
    reference: 'DL-2029',
    image: {
      src: '/images/packages/band-saharat-al-sham.png',
      altKey: 'reservations.images.nagham',
      width: 1536,
      height: 1024,
    },
  },
]

export function getVisibleReservations(
  filter: ReservationFilter,
): readonly Reservation[] {
  if (filter === 'all') return reservations

  return reservations.filter((reservation) => reservation.status === filter)
}

export function getReservationDeposit(
  price: number,
  backendDeposit?: number,
): {
  deposit: number
  remaining: number
} {
  const deposit =
    backendDeposit ?? Math.round((price * RESERVATION_DEPOSIT_PERCENT) / 100)

  return { deposit, remaining: Math.max(0, price - deposit) }
}
