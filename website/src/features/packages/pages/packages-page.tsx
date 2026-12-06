import { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { getBandDetailsRoute } from '@/app/router/routes'
import { BandCard } from '@/shared/components/band-card'
import { Reveal } from '@/shared/components/motion'
import { localizedBackendText } from '@/shared/lib/localized-text'
import { PackageFilterBar } from '../components/package-filter-bar'
import {
  filterPackageBands,
  selectPackageFilter,
} from '../data/packages-content'
import { usePackageBands } from '../hooks/use-package-bands'
import type { PackageFilterGroup, PackageFilterId } from '../types/packages.types'

const smoothEase: [number, number, number, number] = [0.16, 1, 0.3, 1]

export function PackagesPage() {
  const { t, i18n } = useTranslation('common')
  const reduceMotion = useReducedMotion()
  const [activeFilters, setActiveFilters] = useState<PackageFilterId[]>([])
  const bands = usePackageBands()
  const locale = i18n.language?.toLowerCase().startsWith('ar') ? 'ar-EG' : 'en-US'

  const visibleBands = useMemo(
    () => filterPackageBands(bands, activeFilters),
    [activeFilters, bands],
  )

  const selectFilter = (group: PackageFilterGroup, id: PackageFilterId | null) => {
    setActiveFilters((current) => selectPackageFilter(current, group, id))
  }

  const resetFilters = () => setActiveFilters([])

  return (
    <section
      aria-labelledby="packages-title"
      className="relative min-h-full w-full overflow-hidden"
    >
      

      <div className="relative mx-auto w-full max-w-[1200px] px-3 pb-20 sm:px-6">
       

        <Reveal className="mt-8" distance={22}>
          <PackageFilterBar
            activeFilters={activeFilters}
            count={visibleBands.length}
            onReset={resetFilters}
            onSelectFilter={selectFilter}
          />
        </Reveal>

        {visibleBands.length > 0 ? (
          <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-[26px]">
            {visibleBands.map((band, index) => {
              const formattedRating = new Intl.NumberFormat(locale, {
                maximumFractionDigits: 1,
                minimumFractionDigits: 1,
              }).format(band.rating)
              const formattedPrice = new Intl.NumberFormat(locale).format(
                band.startingPrice,
              )

              return (
                <motion.li
                  className="h-full"
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 64 }}
                  key={band.id}
                  transition={{
                    delay: index * 0.1,
                    duration: 1.1,
                    ease: smoothEase,
                  }}
                  viewport={{ amount: 0.2, once: true }}
                  whileInView={{ opacity: 1, y: 0 }}
                >
                  <Link
                    className="group block h-full rounded-[10px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1aaba3]"
                    to={getBandDetailsRoute(band.id)}
                  >
                    <BandCard
                      bandId={band.id}
                      favoriteHref={getBandDetailsRoute(band.id)}
                      description={localizedBackendText(
                        i18n.language,
                        t(band.descriptionKey),
                        band.description,
                      )}
                      detailsLabel={t('actions.showDetails')}
                      imageAlt={localizedBackendText(
                        i18n.language,
                        t(band.image.altKey),
                        band.image.alt,
                      )}
                      imageHeight={band.image.height}
                      imageSrc={band.image.src}
                      imageWidth={band.image.width}
                      name={localizedBackendText(i18n.language, t(band.nameKey), band.name)}
                      price={t('packages.fromPrice', { price: formattedPrice })}
                      rating={formattedRating}
                    />
                  </Link>
                </motion.li>
              )
            })}
          </ul>
        ) : (
          <Reveal className="mt-12" distance={20}>
            <p
              className="rounded-[16px] border border-filter-border bg-card-cream/80 px-5 py-10 text-center text-lg leading-relaxed text-muted-copy shadow-[0_18px_40px_-34px_rgba(21,91,101,0.55)]"
              role="status"
            >
              {t('packages.noMatches')}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  )
}
