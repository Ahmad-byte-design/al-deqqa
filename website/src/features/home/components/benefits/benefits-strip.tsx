import { CalendarDays, Headset, ShieldCheck, Sparkles, type LucideIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { benefits } from '../../data/home-content'
import type { BenefitIcon } from '../../types/home.types'

const icons: Record<BenefitIcon, LucideIcon> = {
  calendar: CalendarDays,
  sparkle: Sparkles,
  shield: ShieldCheck,
  headset: Headset,
}

export function BenefitsStrip() {
  const { t } = useTranslation('common')

  return (
    <section className="border-y border-border bg-surface" aria-labelledby="home-benefits-title">
      <div className="mx-auto max-w-6xl px-5 py-3.5">
        <h2 id="home-benefits-title" className="sr-only">
          {t('home.benefits.title')}
        </h2>
        <ul className="grid grid-cols-1 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => {
            const Icon = icons[benefit.icon]
            return (
              <li
                className="flex min-w-0 items-center gap-2 border-s border-border ps-4 text-sm font-semibold first:border-s-0 first:ps-0 max-lg:odd:border-s-0 max-lg:odd:ps-0 max-sm:border-s-0 max-sm:ps-0"
                key={benefit.id}
              >
                <Icon className="h-5 w-5 shrink-0 text-text-muted" aria-hidden="true" />
                <span>{t(benefit.labelKey)}</span>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
