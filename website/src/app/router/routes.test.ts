import { describe, expect, it } from 'vitest'
import {
  AUTH_ROUTES,
  PROFILE_ROUTES,
  PUBLIC_NAV_ITEMS,
  PUBLIC_ROUTES,
  buildLoginUrl,
  getBandDetailsRoute,
  getBandCustomizeRoute,
  getBandOccasionRoute,
  getBandSuccessRoute,
  getProfileRoute,
  isSafeReturnTo,
} from './routes'

describe('route helpers', () => {
  it('preserves the intended destination in the login URL', () => {
    expect(buildLoginUrl(PUBLIC_ROUTES.reservations)).toBe(
      `${AUTH_ROUTES.login}?returnTo=%2Freservations`,
    )
  })

  it('accepts only internal return paths', () => {
    expect(isSafeReturnTo('/reservations')).toBe(true)
    expect(isSafeReturnTo('//evil.example')).toBe(false)
    expect(isSafeReturnTo('https://evil.example')).toBe(false)
    expect(isSafeReturnTo(null)).toBe(false)
  })

  it('uses the customer profile placeholder for authenticated visitors', () => {
    expect(getProfileRoute()).toBe(PROFILE_ROUTES.customer)
  })

  it('keeps the wireframe navigation order', () => {
    expect(PUBLIC_NAV_ITEMS.map((item) => item.to)).toEqual([
      PUBLIC_ROUTES.home,
      PUBLIC_ROUTES.about,
      PUBLIC_ROUTES.packages,
    ])
  })

  it('builds a band details route from a band id', () => {
    expect(getBandDetailsRoute('leiali-al-sham')).toBe('/packages/leiali-al-sham')
  })

  it('builds the customize and occasion steps for a band', () => {
    expect(getBandCustomizeRoute('leiali-al-sham')).toBe(
      '/packages/leiali-al-sham/customize',
    )
    expect(getBandOccasionRoute('leiali-al-sham')).toBe(
      '/packages/leiali-al-sham/occasion',
    )
    expect(getBandSuccessRoute('leiali-al-sham')).toBe(
      '/packages/leiali-al-sham/success',
    )
  })
})
