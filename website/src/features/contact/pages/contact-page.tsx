import { useTranslation } from 'react-i18next'
import { Reveal, RevealGroup, RevealItem } from '@/shared/components/motion'
import { ContactDetails } from '../components/contact-details'
import { ContactForm } from '../components/contact-form'
import { ContactIntro } from '../components/contact-intro'
import { ContactSectionHeading } from '../components/contact-section-heading'
import { PlatformFeatures } from '../components/platform-features'
import { WhatsappBanner } from '../components/whatsapp-banner'

/** Contact page assembled from the Figma frame's four content bands. */
export function ContactPage() {
  const { t } = useTranslation('common')

  return (
    <section className="min-h-full w-full">
      <div className="mx-auto w-full max-w-[1290px] px-3 pb-16 pt-6 sm:px-6 sm:pt-[30px] lg:pb-20">
        <div className="mx-auto flex w-full max-w-[1230px] flex-col gap-[clamp(48px,5vw,64px)]">
          <Reveal distance={18}>
            <ContactIntro />
          </Reveal>
        

          <section aria-labelledby="contact-section-title">
            <Reveal distance={22}>
              <ContactSectionHeading id="contact-section-title">
                {t('contact.details.title')}
              </ContactSectionHeading>
            </Reveal>
            <RevealGroup className="mt-7 grid gap-6 lg:grid-cols-[minmax(0,730fr)_minmax(0,476fr)]">
              
              <RevealItem>
                <ContactForm />
              </RevealItem>
              <RevealItem>
                <ContactDetails />
              </RevealItem>
            </RevealGroup>
          </section>

            <Reveal distance={24}>
            <PlatformFeatures />
          </Reveal>

          <Reveal distance={26}>
            <WhatsappBanner />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
