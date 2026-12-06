const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

/** Stable customer-facing reference derived from the booking uuid. */
export function formatBookingReference(bookingId: string): string {
  return `DL-${bookingId.replace(/[^0-9a-z]/gi, '').slice(0, 6).toUpperCase()}`
}

/** Backend returns "20:00:00"; the cards only show hours and minutes. */
export function formatBookingTime(value: string): string {
  return value.slice(0, 5)
}

export function formatBookingDate(value: string, locale: string): string {
  if (!ISO_DATE_PATTERN.test(value)) return value

  const date = new Date(`${value}T00:00:00`)
  if (Number.isNaN(date.getTime())) return value

  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

/** Localized clock label from the backend's "HH:MM:SS" start time. */
export function formatBookingClockTime(value: string, locale: string): string {
  const [hours, minutes] = value.split(':').map(Number)
  if (hours === undefined || minutes === undefined) return value
  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return value

  const date = new Date()
  date.setHours(hours, minutes, 0, 0)

  return new Intl.DateTimeFormat(`${locale}-u-nu-latn`, {
    hour: 'numeric',
    minute: '2-digit',
  }).format(date)
}
