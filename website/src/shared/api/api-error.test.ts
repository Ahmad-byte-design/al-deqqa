import { describe, expect, it } from 'vitest'
import { ApiError, isApiError } from './api-error'

describe('ApiError', () => {
  it('creates an error with metadata', () => {
    const error = new ApiError({
      message: 'Request failed',
      code: 'BAD_REQUEST',
      status: 400,
      details: { field: 'name' },
    })

    expect(error).toBeInstanceOf(Error)
    expect(error.name).toBe('ApiError')
    expect(error.message).toBe('Request failed')
    expect(error.code).toBe('BAD_REQUEST')
    expect(error.status).toBe(400)
    expect(error.details).toEqual({ field: 'name' })
  })

  it('detects ApiError instances', () => {
    expect(isApiError(new ApiError({ message: 'x' }))).toBe(true)
    expect(isApiError(new Error('x'))).toBe(false)
  })
})
