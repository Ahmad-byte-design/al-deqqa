import { AxiosError } from 'axios'
import type { ApiErrorBody } from '@/types'

export function getErrorMessage(error: unknown): string {
  if (!error) return 'حدث خطأ غير متوقع'

  // Axios error with API response
  if (error instanceof AxiosError) {
    const data = error.response?.data as ApiErrorBody | undefined

    if (data?.message) {
      // Message can be string or string[]
      if (Array.isArray(data.message)) {
        return data.message.join(' • ')
      }
      return data.message
    }

    // Network/timeout errors
    if (error.code === 'ECONNABORTED' || error.code === 'ERR_NETWORK') {
      return 'تعذّر الاتصال بالخادم'
    }

    if (error.message === 'Network Error') {
      return 'تعذّر الاتصال بالخادم'
    }

    // Status-based fallbacks
    if (error.response?.status === 401) {
      return 'البريد الإلكتروني أو كلمة المرور غير صحيحة'
    }

    if (error.response?.status === 403) {
      return 'ليس لديك صلاحية لتنفيذ هذا الإجراء'
    }

    if (error.response?.status === 404) {
      return 'المورد المطلوب غير موجود'
    }

    if (error.response?.status === 409) {
      return 'البيانات المدخلة تتعارض مع بيانات موجودة'
    }

    if (error.response?.status && error.response.status >= 500) {
      return 'حدث خطأ في الخادم، الرجاء المحاولة لاحقاً'
    }
  }

  // Generic Error object
  if (error instanceof Error) {
    return error.message
  }

  // Fallback
  return 'حدث خطأ غير متوقع'
}
