import { describe, expect, it } from 'vitest'
import {
  filterEventTypes,
  formatEventTypeDate,
  getEventTypeErrorMessage,
} from './event-types.utils'
import {
  eventTypeFormSchema,
  eventTypeNameSchema,
  type EventType,
} from './types'

const eventTypes: EventType[] = [
  {
    id: 'event-1',
    name: 'Wedding',
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-02T00:00:00.000Z',
  },
  {
    id: 'event-2',
    name: 'Conference',
    createdAt: 'invalid',
    updatedAt: 'invalid',
  },
]

describe('event types validation and helpers', () => {
  it('rejects empty and whitespace-only names', () => {
    expect(eventTypeNameSchema.safeParse('').success).toBe(false)
    expect(eventTypeNameSchema.safeParse('   ').success).toBe(false)
  })

  it('rejects names longer than 100 characters', () => {
    expect(eventTypeNameSchema.safeParse('a'.repeat(101)).success).toBe(false)
  })

  it('accepts and trims valid names', () => {
    expect(eventTypeFormSchema.parse({ name: '  Wedding  ' })).toEqual({
      name: 'Wedding',
    })
  })

  it('filters names locally without changing the source order', () => {
    expect(filterEventTypes(eventTypes, ' wedd ')).toEqual([eventTypes[0]])
    expect(filterEventTypes(eventTypes, 'missing')).toEqual([])
    expect(filterEventTypes(eventTypes, '')).toEqual(eventTypes)
  })

  it('formats valid dates and safely handles invalid dates', () => {
    expect(formatEventTypeDate('2025-01-01T00:00:00.000Z')).not.toBe('—')
    expect(formatEventTypeDate('invalid')).toBe('—')
  })

  it('returns clear permission and booking-conflict messages', () => {
    const forbidden = Object.assign(new Error('Forbidden'), {
      isAxiosError: true,
      response: { status: 403 },
    })
    const conflict = Object.assign(new Error('Conflict'), {
      isAxiosError: true,
      response: { status: 409 },
    })

    expect(getEventTypeErrorMessage(forbidden, 'list')).toContain('صلاحية')
    expect(getEventTypeErrorMessage(forbidden, 'save')).toContain('صلاحية')
    expect(getEventTypeErrorMessage(conflict, 'delete')).toContain(
      'ارتباطه بحجوزات موجودة'
    )
  })
})
