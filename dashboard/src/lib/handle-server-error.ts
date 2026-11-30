import { toast } from 'sonner'
import { getErrorMessage } from './api'

export function handleServerError(error: unknown) {
  const message = getErrorMessage(error)
  toast.error(message)
}
