import { describe, expect, it } from 'vitest'
import { VERIFIED_USER_ROLES } from './types'
import { formatUserDate, isCurrentUser } from './users.utils'

describe('user management helpers', () => {
  it('only treats a matching known user ID as the current user', () => {
    expect(isCurrentUser('admin-1', 'admin-1')).toBe(true)
    expect(isCurrentUser('user-1', 'admin-1')).toBe(false)
    expect(isCurrentUser('admin-1', undefined)).toBe(false)
  })

  it('only exposes backend-verified role values', () => {
    expect(VERIFIED_USER_ROLES).toEqual(['admin', 'user'])
  })

  it('formats valid dates and safely handles invalid dates', () => {
    expect(formatUserDate('not-a-date')).toBe('—')
    expect(formatUserDate('2025-01-01T00:00:00.000Z')).not.toBe('—')
  })
})
