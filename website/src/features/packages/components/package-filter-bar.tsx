import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { AppImage } from '@/shared/components/app-image'
import { packageFilters } from '../data/packages-content'
import type { PackageFilterGroup, PackageFilterId } from '../types/packages.types'

const FILTER_ICON = '/images/packages/filter-icon.svg'
const CHEVRON_ICON = '/images/packages/chevron-down.svg'

const filterGroups: readonly {
  group: PackageFilterGroup
  labelKey: string
}[] = [
  { group: 'gender', labelKey: 'packages.filterGroups.gender' },
  { group: 'type', labelKey: 'packages.filterGroups.type' },
  { group: 'performance', labelKey: 'packages.filterGroups.performance' },
]

interface PackageFilterBarProps {
  activeFilters: readonly PackageFilterId[]
  count: number
  onReset: () => void
  onSelectFilter: (group: PackageFilterGroup, id: PackageFilterId | null) => void
}

/** Count badge, reset action and one labelled select per facet. */
export function PackageFilterBar({
  activeFilters,
  count,
  onReset,
  onSelectFilter,
}: PackageFilterBarProps) {
  const { t, i18n } = useTranslation('common')
  const locale = i18n.language?.toLowerCase().startsWith('ar') ? 'ar-EG' : 'en-US'
  const formattedCount = new Intl.NumberFormat(locale).format(count)

  const selectedId = (group: PackageFilterGroup) =>
    activeFilters.find(
      (id) => packageFilters.find((filter) => filter.id === id)?.group === group,
    )

  return (
    <div className="flex flex-wrap items-end justify-between gap-4 rounded-[20px] border border-filter-border/80  p-4 shadow-[0_18px_45px_-34px_rgba(21,91,101,0.55)] sm:p-5">
      <div
        className="order-2 grid w-full gap-3 sm:grid-cols-3 lg:order-1 lg:w-auto"
        id="package-filter-selects"
      >
        {filterGroups.map(({ group, labelKey }) => {
          const selectId = `package-filter-${group}`
          const options = packageFilters.filter((filter) => filter.group === group)
          const value = group === 'gender' ? selectedId(group) ?? 'anyone' : selectedId(group) ?? ''

          return (
            <div className="flex min-w-0 flex-col gap-1.5" key={group}>
              <label
                className="text-xs font-bold tracking-wide text-muted-copy"
                htmlFor={selectId}
              >
                {t(labelKey)}
              </label>
              <div className="relative">
                <select
                  className="h-11 w-full min-w-[150px] appearance-none rounded-xl border border-filter-border bg-filter-field px-3 pe-9 text-sm font-semibold text-ink shadow-inner transition-colors hover:border-mint/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
                  id={selectId}
                  onChange={(event) =>
                    onSelectFilter(
                      group,
                      event.target.value === ''
                        ? null
                        : (event.target.value as PackageFilterId),
                    )
                  }
                  value={value}
                >
                  {group !== 'gender' && (
                    <option value="">{t('packages.filters.all')}</option>
                  )}
                  {options.map((option) => (
                    <option key={option.id} value={option.id}>
                      {t(option.labelKey)}
                    </option>
                  ))}
                </select>
                <AppImage
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2"
                  height={6}
                  src={CHEVRON_ICON}
                  width={11}
                />
              </div>
            </div>
          )
        })}
      </div>

      <div className="order-1 flex items-center gap-2 lg:order-2">
        <div
          aria-live="polite"
          className="flex items-center gap-2 rounded-xl bg-card-mint/70 px-4 py-2 ring-1 ring-inset ring-mint/25"
        >
          <motion.span
            animate={{ scale: [0.85, 1.08, 1] }}
            aria-hidden="true"
            className="flex size-6 items-center justify-center rounded-[8px] bg-brand font-latin text-xs font-bold text-button-on-dark"
            key={count}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            {formattedCount}
          </motion.span>
          <span className="whitespace-nowrap text-sm font-bold text-brand">
            {t('packages.available')}
          </span>
        </div>

        <button
          className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-brand px-5 text-sm font-bold text-button-on-dark shadow-[0_8px_20px_-12px_rgba(21,91,101,0.8)] transition-all hover:-translate-y-0.5 hover:bg-brand-deep active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
          onClick={onReset}
          type="button"
        >
          <span>{t('packages.filter')}</span>
          <span className="flex size-4 items-center justify-center transition-transform duration-200 group-hover:rotate-12">
            <AppImage
              alt=""
              aria-hidden="true"
              height={12}
              src={FILTER_ICON}
              width={12}
            />
          </span>
        </button>
      </div>
    </div>
  )
}
