import { useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { AppImage } from '@/shared/components/app-image'
import { Button } from '@/shared/components/button'
import type { StartingOption } from '../../types/home.types'

interface StartingOptionCardProps {
  option: StartingOption
}

/** Card with one clear CTA button instead of a nested, whole-card link. */
export function StartingOptionCard({ option }: StartingOptionCardProps) {
  const { t } = useTranslation('common')
  const navigate = useNavigate()

  return (
    <article className="grid min-h-60 min-w-0 grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] overflow-hidden rounded-[0.25rem] border border-border bg-bg hover:border-text max-lg:grid-cols-1">
      <AppImage
        alt={t(option.image.altKey)}
        className="col-start-2 row-start-1 h-full min-h-60 w-full bg-surface object-cover ltr:[clip-path:polygon(12%_0,100%_0,100%_100%,0_100%)] rtl:[clip-path:polygon(0_0,100%_0,88%_100%,0_100%)] max-lg:col-start-1 max-lg:row-start-1 max-lg:aspect-video max-lg:h-auto max-lg:min-h-0 max-lg:[clip-path:none]"
        decoding="async"
        height={option.image.height}
        loading="lazy"
        src={option.image.src}
        width={option.image.width}
      />
      <div className="col-start-1 row-start-1 flex flex-col items-start justify-center gap-2 p-6 max-lg:row-start-2">
        <h3 className="text-lg">{t(option.headingKey)}</h3>
        <p className="max-w-[42ch] text-sm text-text-muted">
          {t(option.descriptionKey)}
        </p>
        <Button className="mt-2" onClick={() => navigate(option.to)} variant="outline">
          {t(option.ctaKey)}
        </Button>
      </div>
    </article>
  )
}
