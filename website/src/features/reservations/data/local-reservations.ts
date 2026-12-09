import type { Reservation } from './reservations-content'

const STORAGE_KEY = 'local_reservations_v1'

export function readLocalReservations(): Reservation[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    return Array.isArray(parsed) ? (parsed as Reservation[]) : []
  } catch {
    return []
  }
}

export function addLocalReservation(reservation: Reservation): void {
  if (typeof window === 'undefined') return
  const existing = readLocalReservations().filter((item) => item.id !== reservation.id)
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify([reservation, ...existing]))
}
