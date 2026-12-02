import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { BandCard } from '@/shared/components/band-card'
import { bands } from '../../data/home-content'
import { SectionHeading } from '../shared/section-heading'

const smoothEase: [number, number, number, number] = [0.22, 1, 0.36, 1]

export function PopularBandsSection() {
  const { t } = useTranslation('common')

  return (
    <section
      aria-labelledby="home-bands-title"
      className="mx-auto w-full max-w-[1220px] px-4 pt-20 sm:px-6"
    >
      <SectionHeading id="home-bands-title">{t('home.bands.title')}</SectionHeading>

      <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {bands.map((band, index) => (
          <motion.li
            className="h-full"
            initial={{ opacity: 0, scale: 0 }}
            key={band.id}
            transition={{ duration: 0.55, ease: smoothEase }}
            viewport={{ amount: 0.25, once: false }}
            whileHover={{
              scale: [1, 1.1, 1.05],
              transition: { duration: 0.35, ease: smoothEase, times: [0, 0.6, 1] },
            }}
            whileInView={{
              opacity: [0, 1],
              scale: [0, 1],
              transition: { delay: index * 0.08, duration: 0.55, ease: smoothEase },
            }}
          >
            <BandCard
              description={t(band.descriptionKey)}
              imageAlt={t(band.altKey)}
              imageHeight={band.height}
              imageSrc={band.src}
              imageWidth={band.width}
              name={t(band.nameKey)}
              price={t(band.priceKey)}
              rating={band.rating}
            />
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
