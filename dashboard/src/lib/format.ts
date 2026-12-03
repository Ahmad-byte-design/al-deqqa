import { format as dateFnsFormat, parseISO } from 'date-fns'
import { ar } from 'date-fns/locale'
import { CURRENCY } from '@/config/app'

/**
 * Format a price value with currency symbol
 * @param value - The numeric price value
 * @returns Formatted price string in Arabic locale
 */
export function formatPrice(value: number): string {
  return new Intl.NumberFormat('ar', {
    style: 'currency',
    currency: CURRENCY,
  }).format(value)
}

/**
 * Format a date string or Date object to Arabic date format
 * @param date - ISO date string or Date object
 * @returns Formatted date string (e.g., "١٥ يناير ٢٠٢٤")
 */
export function formatDate(date: string | Date): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date
  return dateFnsFormat(dateObj, 'dd MMMM yyyy', { locale: ar })
}

/**
 * Format a date string or Date object to Arabic datetime format
 * @param date - ISO date string or Date object
 * @returns Formatted datetime string (e.g., "١٥ يناير ٢٠٢٤ ٠٢:٣٠ م")
 */
export function formatDateTime(date: string | Date): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date
  return dateFnsFormat(dateObj, 'dd MMMM yyyy hh:mm a', { locale: ar })
}

/**
 * Format duration in minutes to Arabic text
 * @param minutes - Duration in minutes
 * @returns Formatted duration string (e.g., "٩٠ دقيقة" or "ساعة و٣٠ دقيقة")
 */
export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} دقيقة`
  }

  const hours = Math.floor(minutes / 60)
  const remainingMinutes = minutes % 60

  if (remainingMinutes === 0) {
    return hours === 1 ? 'ساعة' : `${hours} ساعات`
  }

  const hoursText = hours === 1 ? 'ساعة' : `${hours} ساعات`
  return `${hoursText} و${remainingMinutes} دقيقة`
}

