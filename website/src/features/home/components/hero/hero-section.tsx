import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { PUBLIC_ROUTES } from '@/app/router/routes'
import { heroButtonPrimary, heroButtonSecondary } from '@/shared/styles/classes'

export function HeroSection() {
  const { t } = useTranslation('common')

  return (
    <section
      className="mx-auto grid w-full max-w-6xl grid-cols-1 items-stretch gap-4 px-5 pb-5 pt-6 lg:grid-cols-[1fr_1.05fr]"
      aria-labelledby="home-hero-title"
    >
      <div className="flex flex-col items-start justify-center rounded-[0.25rem] bg-primary p-6 text-primary-contrast sm:p-8">
        <h1 id="home-hero-title" className="max-w-[18ch] text-3xl font-bold lg:text-4xl">
          {t('home.hero.title')}
        </h1>
        <p className="mb-6 mt-4 max-w-[46ch] text-primary-contrast">{t('home.hero.subtitle')}</p>
        <div className="flex flex-wrap items-center gap-3 max-[30rem]:flex-col max-[30rem]:items-stretch">
          <Link
            className={`${heroButtonPrimary} max-[30rem]:w-full`}
            to={PUBLIC_ROUTES.design}
          >
            {t('home.hero.cta')}
          </Link>
          <Link
            className={`${heroButtonSecondary} max-[30rem]:w-full`}
            to={PUBLIC_ROUTES.join}
          >
            {t('home.hero.join')}
          </Link>
        </div>
      </div>
      <img
        className="aspect-video h-auto max-h-72 w-full rounded-[0.25rem] bg-surface object-cover lg:aspect-auto lg:h-full lg:max-h-none lg:min-h-[clamp(20rem,34vw,24rem)]"
        src="/images/home/hero/wedding-band-procession.webp"
        alt={t('home.hero.imageAlt')}
        width={1280}
        height={960}
        fetchPriority="high"
      />
    </section>
  )
}
