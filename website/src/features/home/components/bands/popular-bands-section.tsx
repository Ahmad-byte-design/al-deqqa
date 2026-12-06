import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { getBandDetailsRoute } from '@/app/router/routes'
import { BandCard } from '@/shared/components/band-card'
import { useStaggerReveal } from '@/shared/components/motion'
import { usePopularBands } from '../../hooks/use-popular-bands'
import { SectionHeading } from '../shared/section-heading'

export function PopularBandsSection() {
  const { t } = useTranslation('common')
  const bands = usePopularBands()
  const { ref, state, containerVariants, itemVariants } =
    useStaggerReveal<HTMLUListElement>({ stagger: 0.15 })

  return (
    <section
      aria-labelledby="home-bands-title"
      className="mx-auto w-full max-w-[1200px] px-4 pt-20 sm:px-6"
    >
      <SectionHeading id="home-bands-title">{t('home.bands.title')}</SectionHeading>

      <motion.ul
        animate={state}
        className="grid grid-cols-1 gap-[26px] md:grid-cols-3"
        initial={false}
        ref={ref}
        variants={containerVariants}
      >
        {bands.map((band) => (
          <motion.li className="h-full" key={band.id} variants={itemVariants}>
            <Link
              className="group block h-full rounded-[10px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1aaba3]"
              to={getBandDetailsRoute(band.detailId)}
            >
              <BandCard
                bandId={band.detailId}
                favoriteHref={getBandDetailsRoute(band.detailId)}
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
      </motion.ul>
    </section>
  )
}
