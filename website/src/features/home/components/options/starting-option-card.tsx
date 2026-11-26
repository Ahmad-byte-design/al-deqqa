import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { buttonSecondary } from '@/shared/styles/classes'
import type { StartingOption } from '../../types/home.types'

interface StartingOptionCardProps {
  option: StartingOption
}

/** One semantic link wraps the whole card; the CTA is a visual label, not a nested link. */
export function StartingOptionCard({ option }: StartingOptionCardProps) {
  const { t } = useTranslation('common')

  return (
    <Link
      className="grid min-h-60 min-w-0 grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] overflow-hidden rounded-[0.25rem] border border-border bg-bg hover:border-text max-lg:grid-cols-1"
      to={option.to}
    >
      <img
        className="col-start-2 row-start-1 h-full min-h-60 w-full bg-surface object-cover ltr:[clip-path:polygon(12%_0,100%_0,100%_100%,0_100%)] rtl:[clip-path:polygon(0_0,100%_0,88%_100%,0_100%)] max-lg:col-start-1 max-lg:row-start-1 max-lg:aspect-video max-lg:h-auto max-lg:min-h-0 max-lg:[clip-path:none]"
        src={option.image.src}
        alt={t(option.image.altKey)}
        width={option.image.width}
        height={option.image.height}
        loading="lazy"
        decoding="async"
      />
      <div className="col-start-1 row-start-1 flex flex-col items-start justify-center gap-2 p-6 max-lg:row-start-2">
        <h3 className="text-lg">{t(option.headingKey)}</h3>
        <p className="max-w-[42ch] text-sm text-text-muted">{t(option.descriptionKey)}</p>
        <span className={`${buttonSecondary} mt-2`}>{t(option.ctaKey)}</span>
      </div>
    </Link>
  )
}
