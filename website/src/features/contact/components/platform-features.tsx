import { useTranslation } from 'react-i18next'
import { AppImage } from '@/shared/components/app-image'
import { contactFeatures } from '../data/contact-content'
import { ContactSectionHeading } from './contact-section-heading'

/** Six-card benefits grid recovered from the Figma contact frame. */
export function PlatformFeatures() {
  const { t } = useTranslation('common')

  return (
    <section aria-labelledby="contact-features-title">
      <ContactSectionHeading id="contact-features-title">
        {t('contact.features.title')}
      </ContactSectionHeading>

      <ul className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {contactFeatures.map((feature) => (
          <li
            className="rounded-[20px] bg-white p-5 shadow-[0_12px_26px_-18px_rgba(64,51,51,0.75)]"
            key={feature.id}
          >
            <AppImage
              alt=""
              aria-hidden="true"
              className="mx-auto size-[45px]"
              height={45}
              loading="lazy"
              src={feature.iconSrc}
              width={45}
            />
            <h3 className="mt-2 text-center text-[clamp(1.125rem,1.8vw,1.5rem)] font-medium leading-[1.5] text-brand">
              {t(feature.titleKey)}
            </h3>
            <p className="mt-0.5 text-center text-[clamp(0.9375rem,1.3vw,1.1875rem)] leading-[1.5] text-brand">
              {t(feature.descriptionKey)}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
