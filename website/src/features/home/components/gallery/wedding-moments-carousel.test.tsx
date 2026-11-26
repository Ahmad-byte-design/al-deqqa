import { beforeAll, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { WeddingMomentsCarousel } from './wedding-moments-carousel'

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string, options?: { current?: string; total?: string }) => {
      const strings: Record<string, string> = {
        'home.gallery.label': 'معرض صور الأفراح',
        'home.carousel.previous': 'الصورة السابقة',
        'home.carousel.next': 'الصورة التالية',
        'home.carousel.position': `${options?.current} من ${options?.total}`,
        'home.gallery.captions.levantine': 'رقة شامية',
        'home.gallery.captions.jordanianDabke': 'دبكة أردنية',
        'home.gallery.captions.entrance': 'لحظة دخول',
        'home.gallery.captions.singer': 'غناء حي',
        'home.gallery.captions.drums': 'وصلة طبل',
      }
      return strings[key] ?? key
    },
    i18n: { language: 'ar', dir: () => 'rtl' },
  }),
}))

const format = (value: number) => new Intl.NumberFormat('ar').format(value)

beforeAll(() => {
  Element.prototype.scrollTo = vi.fn()
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockReturnValue({ matches: true }),
  })
})

describe('WeddingMomentsCarousel', () => {
  it('shows five described photos with labelled manual controls', async () => {
    const user = userEvent.setup()
    render(<WeddingMomentsCarousel />)

    expect(screen.getByRole('region', { name: 'معرض صور الأفراح' })).toBeInTheDocument()
    expect(screen.getAllByRole('figure')).toHaveLength(5)
    expect(screen.getAllByRole('img')).toHaveLength(5)
    expect(screen.getByRole('button', { name: 'الصورة السابقة' })).toBeInTheDocument()

    expect(Element.prototype.scrollTo).not.toHaveBeenCalled()
    await user.click(screen.getByRole('button', { name: 'الصورة التالية' }))
    expect(Element.prototype.scrollTo).toHaveBeenCalledTimes(1)
    expect(Element.prototype.scrollTo).toHaveBeenCalledWith(
      expect.objectContaining({ behavior: 'auto' }),
    )
    expect(screen.getByText(`${format(2)} من ${format(5)}`)).toBeInTheDocument()
  })
})
