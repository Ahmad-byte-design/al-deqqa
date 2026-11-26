import { useTranslation } from 'react-i18next'
import { sectionHeading } from '@/shared/styles/classes'
import { WeddingMomentsCarousel } from './wedding-moments-carousel'

export function WeddingMomentsSection() {
  const { t } = useTranslation('common')

  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-8" aria-labelledby="home-gallery-title">
      <h2 id="home-gallery-title" className={sectionHeading}>
        {t('home.gallery.title')}
      </h2>
      <WeddingMomentsCarousel />
    </section>
  )
}
