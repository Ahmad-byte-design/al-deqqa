import { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Reveal } from '@/shared/components/motion'
import { PackageBandCard } from '../components/package-band-card'
import { PackageFilterBar } from '../components/package-filter-bar'
import {
  filterPackageBands,
  selectPackageFilter,
} from '../data/packages-content'
import { usePackageBands } from '../hooks/use-package-bands'
import type { PackageFilterGroup, PackageFilterId } from '../types/packages.types'

const smoothEase: [number, number, number, number] = [0.16, 1, 0.3, 1]

export function PackagesPage() {
  const { t } = useTranslation('common')
  const reduceMotion = useReducedMotion()
  const [activeFilters, setActiveFilters] = useState<PackageFilterId[]>([])
  const bands = usePackageBands()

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
      className="relative min-h-full w-full overflow-hidden bg-cream"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -start-40 -top-40 size-[30rem] rounded-full bg-mint/10 blur-3xl" />
        <div className="absolute -end-32 top-1/3 size-[26rem] rounded-full bg-brand/5 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-mint/70 to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-[1248px] px-3 pb-20 sm:px-6">
        <Reveal distance={18}>
          <header className="flex flex-col gap-3 pt-10 text-right">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-mint/40 bg-card-mint/60 px-3 py-1 text-xs font-bold text-brand-deep">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-mint" />
              {t('app.name')}
            </span>
            <h1
              className="text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-tight tracking-tight text-brand-deep"
              id="packages-title"
            >
              {t('packages.title')}
            </h1>
            <span
              aria-hidden="true"
              className="block h-1 w-16 rounded-full bg-gradient-to-r from-mint to-brand"
            />
            <p className="max-w-[62ch] text-base leading-relaxed text-muted-copy">
              {t('packages.subtitle')}
            </p>
          </header>
        </Reveal>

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
            {visibleBands.map((band, index) => (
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
                <PackageBandCard band={band} />
              </motion.li>
            ))}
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
