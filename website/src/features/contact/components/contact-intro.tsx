import { useTranslation } from 'react-i18next'
import { AppImage } from '@/shared/components/app-image'
import { CONTACT_ASSETS } from '../data/contact-content'

/** Figma intro card: centred title and subtitle with the small illustration at the lower edge. */
export function ContactIntro() {
  const { t } = useTranslation('common')

  return (
    <section
      aria-labelledby="contact-intro-title"
      className="relative flex min-h-[210px] flex-col items-center justify-center overflow-hidden rounded-[20px] bg-white px-5 pb-24 pt-5 text-center shadow-[0_6px_18px_-14px_rgba(0,0,0,0.65)] sm:min-h-[200px] sm:px-10 sm:pb-5"
    >
      <h1
        className="max-w-[820px] text-[clamp(2rem,3.4vw,2.8125rem)] font-medium leading-[1.5] text-brand"
        id="contact-intro-title"
      >
        {t('contact.title')}
      </h1>
      <p className="mt-1 max-w-[720px] text-[clamp(1rem,1.6vw,1.375rem)] leading-[1.5] text-brand">
        {t('contact.subtitle')}
      </p>
      <AppImage
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 end-4 h-[85px] w-[72px] sm:end-6"
        height={142}
        loading="eager"
        src={CONTACT_ASSETS.introIllustration}
        width={120}
      />
    </section>
  )
}
