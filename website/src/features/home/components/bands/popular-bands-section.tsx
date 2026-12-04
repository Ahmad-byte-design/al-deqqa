import { motion, useReducedMotion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { getBandDetailsRoute } from '@/app/router/routes'
import { BandCard } from '@/shared/components/band-card'
import { usePopularBands } from '../../hooks/use-popular-bands'
import { SectionHeading } from '../shared/section-heading'

const smoothEase: [number, number, number, number] = [0.16, 1, 0.3, 1]

export function PopularBandsSection() {
  const { t } = useTranslation('common')
  const reduceMotion = useReducedMotion()
  const bands = usePopularBands()

  return (
    <section
      aria-labelledby="home-bands-title"
      className="mx-auto w-full max-w-[1270px] px-4 pt-20 sm:px-6"
    >
      <SectionHeading id="home-bands-title">{t('home.bands.title')}</SectionHeading>

      <ul className="grid grid-cols-1 gap-[26px] md:grid-cols-3">
        {bands.map((band, index) => (
          <motion.li
            className="h-full"
            initial={{ opacity: 0, y: reduceMotion ? 0 : 64 }}
            key={band.id}
            transition={{
              delay: index * 0.12,
              duration: 1.1,
              ease: smoothEase,
            }}
            viewport={{ amount: 0.2, once: true }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <Link
              className="group block h-full rounded-[10px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1aaba3]"
              to={getBandDetailsRoute(band.detailId)}
            >
              <BandCard
                description={band.description}
                detailsLabel={t('actions.showDetails')}
                imageAlt={band.imageAlt}
                imageHeight={band.imageHeight}
                imageSrc={band.imageSrc}
                imageWidth={band.imageWidth}
                name={band.name}
                price={band.price}
                rating={band.rating}
              />
            </Link>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
