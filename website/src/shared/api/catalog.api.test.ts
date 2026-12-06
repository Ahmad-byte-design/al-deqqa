import { describe, expect, it, vi } from 'vitest'

const { env } = vi.hoisted(() => ({
  env: { VITE_API_BASE_URL: 'https://api.example.com/api' },
}))

vi.mock('@/app/config', () => ({ env }))

import { resolveApiMediaUrl } from './catalog.api'

describe('resolveApiMediaUrl', () => {
  it('keeps public image assets on the frontend origin', () => {
    const imagePath = '/images/home/bands/leiali-al-sham.png'

    expect(resolveApiMediaUrl(imagePath)).toBe(imagePath)
  })

  it('resolves uploaded media against the API origin', () => {
    expect(resolveApiMediaUrl('/uploads/band.jpg')).toBe(
      'https://api.example.com/uploads/band.jpg',
    )
  })
})
