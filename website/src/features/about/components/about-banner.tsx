import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { PUBLIC_ROUTES } from '@/app/router/routes'
import { aboutAssets } from '../data/about-content'

/** Section 4 of Figma node 134:1850: the plum design-your-event banner. */
export function AboutBanner({ className = '' }: { className?: string }) {
  const { t } = useTranslation('common')

  return (
    <section
      aria-labelledby="about-banner-heading"
      className={`mx-auto w-full max-w-[1118px] px-4 pt-[8px] sm:px-0 ${className}`}
    >
      <Link
        className="relative flex min-h-[172px] w-full items-center overflow-hidden rounded-[26px] bg-price shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] focus-visible:outline-mint-light"
        to={PUBLIC_ROUTES.eventDesign}
      >
        <span aria-hidden="true" className="absolute inset-y-0 end-0 w-[128px] opacity-25">
          <img
            alt=""
            className="absolute top-[6px] h-[160px] max-w-none w-[128px]"
            height={160}
            src={aboutAssets.arabesque}
            width={128}
          />
        </span>

        <span className="relative h-[172px] w-[357.75px] shrink-0 overflow-hidden max-sm:hidden">
          <img
            alt={t('about.figma.alts.lanterns')}
            className="absolute inset-0 h-full max-w-none w-full"
            height={279}
            src={aboutAssets.lanterns}
            width={512}
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-l from-[rgba(105,55,74,0)] to-price opacity-60"
          />
        </span>

        <span className="relative flex min-h-[172px] flex-1 items-center justify-end gap-5 py-4 ps-6 pe-6 text-right sm:ps-[24px] sm:pe-[89.5px]">
          <h2
            className="text-[clamp(1.5rem,2.6vw,1.875rem)] font-black leading-[36px] text-white"
            id="about-banner-heading"
          >
            {t('about.figma.banner.title')}
          </h2>
          <span
            aria-hidden="true"
            className="h-10 w-[1.5px] shrink-0 bg-[rgba(254,205,211,0.4)]"
          />
          <span className="max-w-[448px] text-[16px] font-normal leading-[24px] text-banner-rose">
            <span className="block">{t('about.figma.banner.line1')}</span>
            <span className="block">{t('about.figma.banner.line2')}</span>
          </span>
        </span>
      </Link>
    </section>
  )
}
