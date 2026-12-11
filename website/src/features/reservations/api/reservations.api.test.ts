import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { ApiBand, ApiBooking } from '@/shared/api'
import { fetchBands, fetchMyBookings } from '@/shared/api'
import { readLocalReservations } from '../data/local-reservations'
import type { Reservation } from '../data/reservations-content'
import {
  fetchReservations,
  mapBookingStatus,
  mapBookingToReservation,
} from './reservations.api'

vi.mock('@/shared/api', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/shared/api')>()
  return {
    ...actual,
    fetchBands: vi.fn(),
    fetchMyBookings: vi.fn(),
  }
})

vi.mock('../data/local-reservations', () => ({
  readLocalReservations: vi.fn(),
}))

const mockedFetchMyBookings = vi.mocked(fetchMyBookings)
const mockedFetchBands = vi.mocked(fetchBands)
const mockedReadLocalReservations = vi.mocked(readLocalReservations)

const BAND_ID = 'cc05dfc3-5a86-44fe-99af-6ead4dcadb82'
const BOOKING_ID = '6f0e9d8c-7b6a-4594-8321-0fedcba98765'

const booking: ApiBooking = {
  id: BOOKING_ID,
  userId: 'c43234e9-0f97-4820-a774-21af53154f60',
  bandId: BAND_ID,
  packageId: null,
  eventTypeId: '69294838-7a0a-43fe-acba-af2ee52203f2',
  status: 'pending',
  bookingType: 'custom',
  eventDate: '2030-06-15',
  startTime: '20:00:00',
  endTime: '22:00:00',
  guestCount: 120,
  durationMinutes: 120,
  venueType: 'wedding',
  venueAddress: 'Damascus, Syria',
  totalPrice: '1000.00',
  depositAmount: '300.00',
  specialRequest: null,
  extraSongRequest: null,
  createdAt: '2026-12-04T07:00:00.000Z',
  updatedAt: '2026-12-04T07:00:00.000Z',
}

const band: ApiBand = {
  id: BAND_ID,
  name: 'Backend Band',
  description: 'Live band description',
  media: [
    { mediaUrl: '/uploads/show.mp4', mediaType: 'video' },
    { mediaUrl: '/uploads/band.jpg', mediaType: 'image' },
  ],
}

describe('mapBookingStatus', () => {
  it('maps backend statuses to the reservation tabs', () => {
    expect(mapBookingStatus('pending')).toBe('processing')
    expect(mapBookingStatus('confirmed')).toBe('confirmed')
    expect(mapBookingStatus('completed')).toBe('confirmed')
    expect(mapBookingStatus('cancelled')).toBe('cancelled')
    expect(mapBookingStatus('rejected')).toBe('cancelled')
  })
})

describe('mapBookingToReservation', () => {
  it('maps prices, deposit, reference, date and time from the booking', () => {
    const reservation = mapBookingToReservation(
      booking,
      0,
      new Map([[BAND_ID, band]]),
    )

    expect(reservation.id).toBe(BOOKING_ID)
    expect(reservation.price).toBe(1000)
    expect(reservation.deposit).toBe(300)
    expect(reservation.payable).toBe(false)
    expect(reservation.reference).toBe('DL-6F0E9D')
    expect(reservation.date).toBe('2030-06-15')
    expect(reservation.time).toBe('20:00')
    expect(reservation.location).toBe('Damascus, Syria')
    expect(reservation.status).toBe('processing')
    expect(reservation.bandName).toBe('Backend Band')
  })

  it('uses the band image and keeps the local copy when no band matches', () => {
    const withBand = mapBookingToReservation(
      booking,
      0,
      new Map([[BAND_ID, band]]),
    )
    expect(withBand.image.src).toBe('/uploads/band.jpg')
    expect(withBand.image.alt).toBe('Backend Band')

    const withoutBand = mapBookingToReservation(booking, 0, new Map())
    expect(withoutBand.image.src).toMatch(/^\/images\//)
    expect(withoutBand.bandName).toBeUndefined()
    expect(withoutBand.location).toBe('Damascus, Syria')
  })

  it('surfaces the rejection reason for rejected bookings', () => {
    const rejected = mapBookingToReservation(
      { ...booking, status: 'rejected', specialRequest: 'Schedule clash' },
      0,
      new Map(),
    )

    expect(rejected.status).toBe('cancelled')
    expect(rejected.reason).toBe('Schedule clash')
  })
})

describe('fetchReservations', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockedReadLocalReservations.mockReturnValue([])
  })

  it('joins bookings with their band and preserves order', async () => {
    mockedFetchMyBookings.mockResolvedValue({
      items: [booking, { ...booking, id: 'second-booking' }],
      total: 2,
      page: 1,
      limit: 100,
    })
    mockedFetchBands.mockResolvedValue([band])

    const reservations = await fetchReservations({ limit: 100 })

    expect(reservations).toHaveLength(2)
    expect(reservations[0]?.bandName).toBe('Backend Band')
    expect(reservations[1]?.id).toBe('second-booking')
    expect(mockedFetchMyBookings).toHaveBeenCalledWith({ limit: 100 }, undefined)
  })

  it('still returns bookings when the band catalog fails', async () => {
    mockedFetchMyBookings.mockResolvedValue({
      items: [booking],
      total: 1,
      page: 1,
      limit: 100,
    })
    mockedFetchBands.mockRejectedValue(new Error('network'))

    const reservations = await fetchReservations()

    expect(reservations).toHaveLength(1)
    expect(reservations[0]?.id).toBe(BOOKING_ID)
    expect(reservations[0]?.image.src).toMatch(/^\/images\//)
  })

  it('keeps the custom design snapshot when a remote booking has a local copy', async () => {
    mockedFetchMyBookings.mockResolvedValue({
      items: [booking],
      total: 1,
      page: 1,
      limit: 100,
    })
    mockedFetchBands.mockResolvedValue([band])

    const design = [
      {
        labelKey: 'events.design.sections.style.title',
        values: [{ labelKey: 'packages.filters.type.arabicMiddleEast' }],
      },
    ]
    const localSnapshot: Reservation = {
      id: BOOKING_ID,
      bandNameKey: 'reservations.bands.custom',
      custom: true,
      status: 'processing',
      locationKey: 'reservations.locations.rifDimashq',
      timeKey: 'reservations.times.730pm',
      dateKey: 'reservations.dates.tueFeb17',
      price: 1000,
      reference: '#LOCAL',
      design,
      image: {
        src: '/images/home/bands/leiali-al-sham.png',
        altKey: 'reservations.images.leiali',
        width: 1672,
        height: 941,
      },
    }
    mockedReadLocalReservations.mockReturnValue([localSnapshot])

    const reservations = await fetchReservations()

    expect(reservations).toHaveLength(1)
    expect(reservations[0]).toMatchObject({
      id: BOOKING_ID,
      bandNameKey: 'reservations.bands.custom',
      custom: true,
      design,
    })
    expect(reservations[0]?.bandName).toBeUndefined()
  })
})
