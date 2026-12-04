import { describe, expect, it } from 'vitest'
import { bandFormSchema } from './band-form-schema'

const validBand = {
  name: 'Test band',
  bandType: 'music',
  basePrice: '0',
  memberCount: '',
}

describe('bandFormSchema', () => {
  it('accepts zero prices, empty optional numeric values, and JSON objects', () => {
    const result = bandFormSchema.safeParse({
      ...validBand,
      properties: '{"lighting":"warm"}',
    })

    expect(result.success).toBe(true)
  })

  it('rejects invalid JSON with an Arabic validation message', () => {
    const result = bandFormSchema.safeParse({
      ...validBand,
      properties: '{invalid',
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0]?.message).toBe('تنسيق JSON غير صحيح')
    }
  })

  it('rejects JSON arrays and primitives', () => {
    for (const properties of ['[]', 'null', '42', '"text"']) {
      const result = bandFormSchema.safeParse({ ...validBand, properties })

      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues[0]?.message).toBe(
          'يجب إدخال كائن JSON وليس مصفوفة أو قيمة أخرى'
        )
      }
    }
  })
})
