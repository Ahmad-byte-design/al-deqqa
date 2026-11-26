export interface ApiErrorPayload {
  message: string
  code?: string
  status?: number
  details?: unknown
}

export class ApiError extends Error {
  readonly code?: string
  readonly status?: number
  readonly details?: unknown

  constructor({ message, code, status, details }: ApiErrorPayload) {
    super(message)
    this.name = 'ApiError'
    this.code = code
    this.status = status
    this.details = details
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError
}
