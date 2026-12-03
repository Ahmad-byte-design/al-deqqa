import { describe, it, expect } from 'vitest'
import { formatPrice, formatDate, formatDateTime } from './format'

describe('formatPrice', () => {
  it('formats numeric values as USD currency in Arabic locale', () => {
    expect(formatPrice(100)).toContain('100')
    expect(formatPrice(1234.56)).toContain('1,234.56')
    expect(formatPrice(0)).toContain('0')
  })

  it('handles negative values', () => {
    const result = formatPrice(-50)
    expect(result).toContain('50')
  })

  it('handles large values', () => {
    const result = formatPrice(1000000)
    expect(result).toContain('1,000,000')
  })
})

describe('formatDate', () => {
  it('formats ISO date strings in Arabic locale', () => {
    const result = formatDate('2024-01-15')
    // Result will be in Arabic numerals and month names
    expect(result).toBeTruthy()
    expect(result).toContain('2024')
  })

  it('formats Date objects', () => {
    const date = new Date('2024-06-20')
    const result = formatDate(date)
    expect(result).toBeTruthy()
  })
})

describe('formatDateTime', () => {
  it('formats ISO datetime strings in Arabic locale with time', () => {
    const result = formatDateTime('2024-01-15T14:30:00')
    // Should contain both date and time components
    expect(result).toBeTruthy()
    expect(result).toContain('2024')
  })

  it('formats Date objects with time', () => {
    const date = new Date('2024-06-20T09:15:00')
    const result = formatDateTime(date)
    expect(result).toBeTruthy()
  })
})
