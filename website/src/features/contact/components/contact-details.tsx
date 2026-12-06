import { useTranslation } from 'react-i18next'
import { AppImage } from '@/shared/components/app-image'
import { contactDetails } from '../data/contact-content'

/** Design-provided contact values, presented as sample data rather than verified channels. */
export function ContactDetails() {
  const { t } = useTranslation('common')

  return (
    <section
      aria-labelledby="contact-details-title"
      className="rounded-[20px] bg-white p-6 shadow-[0_12px_26px_-18px_rgba(64,51,51,0.75)] sm:p-9 lg:min-h-[520px]"
    >
      <h3
        className="text-[clamp(1.375rem,2.4vw,1.875rem)] font-medium leading-[1.5] text-brand"
        id="contact-details-title"
      >
        {t('contact.details.cardTitle')}
      </h3>
      <p className="mt-2 text-[clamp(1rem,1.5vw,1.3125rem)] leading-[1.5] text-brand">
        {t('contact.details.cardSubtitle')}
      </p>

      <div aria-hidden="true" className="my-6 h-px bg-contact-divider" />

      <ul className="flex flex-col gap-4">
        {contactDetails.map((detail) => (
          <li
            className="flex min-h-[74px] items-center   gap-4"
            key={detail.id}
          >

                <AppImage
              alt=""
              aria-hidden="true"
              className="shrink-0"
              height={detail.iconHeight}
              loading="lazy"
              src={detail.iconSrc}
              width={detail.iconWidth}
            />

            <span
              className="min-w-0 text-[clamp(1.0625rem,1.8vw,1.5625rem)] leading-[1.5] text-brand"
              dir={detail.direction}
            >
              {t(detail.valueKey)}
            </span>
        
          </li>
        ))}
      </ul>

      <p className="mt-6 max-w-[36ch] text-xs leading-5 text-contact-muted">
        {t('contact.details.sampleNotice')}
      </p>
    </section>
  )
}
