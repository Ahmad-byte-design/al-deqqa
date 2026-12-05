import { isAxiosError } from 'axios'
import { format, isValid, parseISO } from 'date-fns'
import { ar } from 'date-fns/locale'
import { getErrorMessage } from '@/lib/api'
import type { EventType } from './types'

export function filterEventTypes(
  eventTypes: EventType[],
  search: string
): EventType[] {
  const query = search.trim().toLocaleLowerCase()
  if (!query) return eventTypes

  return eventTypes.filter((eventType) =>
    eventType.name.toLocaleLowerCase().includes(query)
  )
}

export function formatEventTypeDate(value: string): string {
  const date = parseISO(value)
  return isValid(date) ? format(date, 'PPP', { locale: ar }) : '—'
}

export function getEventTypeErrorMessage(
  error: unknown,
  action: 'list' | 'save' | 'delete'
): string {
  if (isAxiosError(error)) {
    const status = error.response?.status

    if (status === 403) {
      return action === 'list'
        ? 'ليس لديك صلاحية لعرض أنواع المناسبات'
        : 'ليس لديك صلاحية لتنفيذ هذا الإجراء على أنواع المناسبات'
    }

    if (status === 404) {
      return 'نوع المناسبة المطلوب غير موجود'
    }

    if (status === 409 && action === 'delete') {
      return 'لا يمكن حذف نوع المناسبة لارتباطه بحجوزات موجودة.'
    }
  }

  return getErrorMessage(error)
}
