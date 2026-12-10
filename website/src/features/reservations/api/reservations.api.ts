import {
  apiNumber,
  fetchBands,
  fetchMyBookings,
  resolveApiMediaUrl,
} from '@/shared/api'
import type {
  ApiBand,
  ApiBooking,
  ApiBookingListQuery,
  ApiBookingStatus,
} from '@/shared/api'
import {
  formatBookingReference,
  formatBookingTime,
} from '@/shared/lib/booking'
import type { Reservation, ReservationStatus } from '../data/reservations-content'
import { reservations as fallbackReservations } from '../data/reservations-content'
import { readLocalReservations } from '../data/local-reservations'

export function mapBookingStatus(status: ApiBookingStatus): ReservationStatus {
  switch (status) {
    case 'awaiting_deposit':
      return 'awaitingDeposit'
    case 'confirmed':
    case 'completed':
      return 'confirmed'
    case 'cancelled':
    case 'rejected':
      return 'cancelled'
    case 'expired':
      return 'expired'
    case 'pending':
    default:
      return 'processing'
  }
}

function pickFallback(index: number) {
  return (
    fallbackReservations[index % fallbackReservations.length] ??
    fallbackReservations[0]
  )
}

function findBandImage(band: ApiBand | undefined): string | undefined {
  return band?.media?.find(
    (item) => Boolean(item.mediaUrl) && item.mediaType !== 'video',
  )?.mediaUrl
}

export function mapBookingToReservation(
  booking: ApiBooking,
  index: number,
  bandsById: Map<string, ApiBand>,
): Reservation {
  const fallback = pickFallback(index)
  const band = bandsById.get(booking.bandId)
  const imageUrl = findBandImage(band)
  const price = apiNumber(booking.totalPrice) ?? fallback?.price ?? 0

  const base: Reservation = {
    bandNameKey: fallback?.bandNameKey ?? 'reservations.bands.leiali',
    bandName: band?.name?.trim() || undefined,
    dateKey: fallback?.dateKey ?? 'reservations.dates.tueFeb17',
    date: booking.eventDate,
    deposit: apiNumber(booking.depositAmount) ?? undefined,
    id: booking.id,
    payable: booking.status === 'awaiting_deposit',
    image: {
      altKey: fallback?.image.altKey ?? 'reservations.images.leiali',
      alt: band?.name?.trim() || undefined,
      height: fallback?.image.height ?? 941,
      src: imageUrl
        ? resolveApiMediaUrl(imageUrl)
        : (fallback?.image.src ?? '/images/home/bands/leiali-al-sham.png'),
      width: fallback?.image.width ?? 1672,
    },
    locationKey: fallback?.locationKey ?? 'reservations.locations.rifDimashq',
    location: booking.venueAddress || undefined,
    price,
    reference: formatBookingReference(booking.id),
    status: mapBookingStatus(booking.status),
    timeKey: fallback?.timeKey ?? 'reservations.times.730pm',
    time: formatBookingTime(booking.startTime),
  }

  if (booking.status === 'rejected' && booking.specialRequest) {
    return { ...base, reason: booking.specialRequest }
  }

  return base
}

export async function fetchReservations(
  query: ApiBookingListQuery = {},
  signal?: AbortSignal,
): Promise<Reservation[]> {
  const local = readLocalReservations()
  try {
    const [bookings, bands] = await Promise.all([
      fetchMyBookings(query, signal),
      fetchBands(signal).catch((error: unknown) => {
        if (signal?.aborted) throw error
        return [] as ApiBand[]
      }),
    ])

    const bandsById = new Map(bands.map((band) => [band.id, band]))

    const remote = bookings.items.map((booking, index) =>
      mapBookingToReservation(booking, index, bandsById),
    )
    const localById = new Map(local.map((reservation) => [reservation.id, reservation]))
    const mergedRemote = remote.map((reservation) => {
      const snapshot = localById.get(reservation.id)
      if (!snapshot?.custom) return reservation

      return {
        ...reservation,
        bandNameKey: 'reservations.bands.custom',
        bandName: undefined,
        custom: true,
        design: snapshot.design,
        deposit: reservation.deposit ?? snapshot.deposit,
        price: reservation.price > 0 ? reservation.price : snapshot.price,
      }
    })
    const remoteIds = new Set(mergedRemote.map((r) => r.id))
    return [...local.filter((r) => !remoteIds.has(r.id)), ...mergedRemote]
  } catch (error: unknown) {
    if (signal?.aborted) throw error
    if (local.length) return local
    throw error
  }
}
