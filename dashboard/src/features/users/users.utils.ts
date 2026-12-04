import { isAxiosError } from 'axios'
import { format, isValid, parseISO } from 'date-fns'
import { ar } from 'date-fns/locale'
import { getErrorMessage } from '@/lib/api/errors'

export function isCurrentUser(
  userId: string,
  currentUserId: string | undefined
): boolean {
  return currentUserId !== undefined && userId === currentUserId
}

export function formatUserDate(value: string): string {
  const date = parseISO(value)
  return isValid(date) ? format(date, 'PPP', { locale: ar }) : '—'
}

export function getUsersErrorMessage(
  error: unknown,
  action: 'read' | 'update'
): string {
  if (isAxiosError(error)) {
    if (error.response?.status === 403) {
      return action === 'read'
        ? 'ليس لديك صلاحية لعرض بيانات المستخدمين'
        : 'ليس لديك صلاحية لتعديل بيانات المستخدمين'
    }

    if (error.response?.status === 404) {
      return 'المستخدم المطلوب غير موجود أو تم حذفه'
    }

    if (
      (error.response?.status === 400 || error.response?.status === 422) &&
      getErrorMessage(error) === 'حدث خطأ غير متوقع'
    ) {
      return 'البيانات المرسلة غير صالحة، يرجى التحقق منها والمحاولة مجدداً'
    }
  }

  return getErrorMessage(error)
}
