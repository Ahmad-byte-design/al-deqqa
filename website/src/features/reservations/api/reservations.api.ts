import { apiNumber, fetchBands, fetchMyBookings } from '@/shared/api'
import type { ApiBand, ApiBooking } from '@/shared/api'
import type { Reservation, ReservationStatus } from '../data/reservations-content'
import { reservations as fallbackReservations } from '../data/reservations-content'

function mapStatus(status: ApiBooking['status']): ReservationStatus {
  switch (status) {
    case 'confirmed':
    case 'completed':
      return 'confirmed'
    case 'cancelled':
    case 'rejected':
      return 'cancelled'
    case 'pending':
    default:
      return 'processing'
  }
}

function shortReference(id: string): string {
  return `DL-${id.slice(0, 6).toUpperCase()}`
}

function formatTime(value: string): string {
  // "20:00:00" -> "20:00"
  return value.slice(0, 5)
}

function pickFallback(index: number) {
  return fallbackReservations[index % fallbackReservations.length] ?? fallbackReservations[0]
}

function mapBooking(booking: ApiBooking, index: number, bandsById: Map<string, ApiBand>): Reservation {
  const fallback = pickFallback(index)
  const band = bandsById.get(booking.bandId)
  if (!fallback) {
    // Should not happen; keeps type safety.
    return {
      bandNameKey: 'reservations.bands.leiali',
      bandName: band?.name ?? booking.bandId,
      dateKey: 'reservations.dates.tueFeb17',
      date: booking.eventDate,
      id: booking.id,
      image: { altKey: 'reservations.images.leiali', height: 941, src: '/images/home/bands/leiali-al-sham.png', width: 1672 },
      locationKey: 'reservations.locations.rifDimashq',
      location: booking.venueAddress,
      price: apiNumber(booking.totalPrice) ?? 0,
      reference: shortReference(booking.id),
      status: mapStatus(booking.status),
      timeKey: 'reservations.times.730pm',
      time: formatTime(booking.startTime),
    }
  }

  return {
    ...fallback,
    id: booking.id,
    bandName: band?.name ?? undefined,
    bandNameKey: fallback.bandNameKey,
    date: booking.eventDate,
    dateKey: fallback.dateKey,
    time: formatTime(booking.startTime),
    timeKey: fallback.timeKey,
    location: booking.venueAddress || undefined,
    locationKey: fallback.locationKey,
    price: apiNumber(booking.totalPrice) ?? fallback.price,
    reference: shortReference(booking.id),
    status: mapStatus(booking.status),
    reason: booking.status === 'rejected' ? (booking.specialRequest ?? undefined) : undefined,
    reasonKey: booking.status === 'cancelled' ? fallback.reasonKey : undefined,
    image: {
      ...fallback.image,
      alt: band?.name ?? undefined,
    },
  }
}

export async function fetchReservations(): Promise<Reservation[]> {
  const [bookings, bands] = await Promise.all([fetchMyBookings(), fetchBands().catch(() => [] as ApiBand[])])
  const bandsById = new Map(bands.map((band) => [band.id, band]))
  return bookings.map((booking, index) => mapBooking(booking, index, bandsById))
}
