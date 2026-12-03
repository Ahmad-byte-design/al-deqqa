import { describe, it, expect } from 'vitest'
import { sanitizeRedirect } from './sanitize-redirect'

describe('sanitizeRedirect', () => {
  it('accepts valid paths starting with /', () => {
    expect(sanitizeRedirect('/bands')).toBe('/bands')
    expect(sanitizeRedirect('/bands/123')).toBe('/bands/123')
    expect(sanitizeRedirect('/')).toBe('/')
  })

  it('accepts paths with query strings containing colons', () => {
    expect(sanitizeRedirect('/bands?search=a:b')).toBe('/bands?search=a:b')
    expect(sanitizeRedirect('/bands?time=12:30')).toBe('/bands?time=12:30')
  })

  it('accepts paths with hashes', () => {
    expect(sanitizeRedirect('/bands#section')).toBe('/bands#section')
    expect(sanitizeRedirect('/bands?q=test#top')).toBe('/bands?q=test#top')
  })

  it('rejects paths starting with //', () => {
    expect(sanitizeRedirect('//evil.com')).toBe('/')
    expect(sanitizeRedirect('//evil.com/path')).toBe('/')
  })

  it('rejects URLs with protocols', () => {
    expect(sanitizeRedirect('http://example.com')).toBe('/')
    expect(sanitizeRedirect('https://example.com')).toBe('/')
    expect(sanitizeRedirect('javascript:alert(1)')).toBe('/')
    expect(sanitizeRedirect('data:text/html,<script>alert(1)</script>')).toBe(
      '/'
    )
  })

  it('rejects paths containing backslashes', () => {
    expect(sanitizeRedirect('/\\evil.com')).toBe('/')
    expect(sanitizeRedirect('/path\\to\\file')).toBe('/')
  })

  it('rejects empty or non-string values', () => {
    expect(sanitizeRedirect('')).toBe('/')
    expect(sanitizeRedirect(null)).toBe('/')
    expect(sanitizeRedirect(undefined)).toBe('/')
    expect(sanitizeRedirect(123)).toBe('/')
    expect(sanitizeRedirect({})).toBe('/')
  })

  it('rejects paths not starting with /', () => {
    expect(sanitizeRedirect('bands')).toBe('/')
    expect(sanitizeRedirect('example.com')).toBe('/')
  })
})
