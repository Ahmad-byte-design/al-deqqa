import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { AppImage } from '@/shared/components/app-image'
import { Button } from '@/shared/components/button'
import { CONTACT_ASSETS } from '../data/contact-content'

/** The one bold moment on the page: a gradient banner with a clipped phone graphic. */
export function WhatsappBanner() {
  const { t } = useTranslation('common')
  const [noticeShown, setNoticeShown] = useState(false)

  return (
    <section
      aria-labelledby="contact-whatsapp-title"
      className="relative overflow-  rounded-[clamp(20px,2.5vw,30px)] bg-[linear-gradient(90deg,var(--color-event-gradient-start),var(--color-event-gradient-end))] px-5 py-9  sm:px-8 sm:py-6 sm:ps-[clamp(150px,13vw,190px)] sm:pe-[clamp(70px,8vw,110px)]"
    >
      <div className="relative z-10 mx-auto flex max-w-[790px] flex-col items-center gap-4 text-center sm:flex-row sm:justify-center sm:gap-8">
        <div className="order-2 min-w-0 sm:order-1">
          <h2
            className="text-[clamp(1.375rem,2.5vw,1.875rem)] font-extrabold leading-[1.575] text-white"
            id="contact-whatsapp-title"
          >
            {t('contact.whatsapp.title')}
          </h2>
          <p className="mx-auto mt-1 max-w-[500px] text-[clamp(0.9375rem,1.5vw,1.25rem)] leading-[1.575] text-white">
            {t('contact.whatsapp.subtitle')}
          </p>
        </div>

        <div className="order-1 flex shrink-0 flex-col items-center gap-2 sm:order-2">
          <Button onClick={() => setNoticeShown(true)} variant="whatsapp">
            {t('contact.whatsapp.cta')}
          </Button>
          {noticeShown ? (
            <p className="text-xs leading-5 text-white/90" role="status">
              {t('contact.whatsapp.notice')}
            </p>
          ) : null}
        </div>
      </div>

      <AppImage
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-1/3 start-0 h-[clamp(112px,15vw,175px)] hidden md:inline "
        height={175}
        loading="lazy"
        src={CONTACT_ASSETS.whatsappPhone}
        width={180}
      />
      <AppImage
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-10 top-1/2 -translate-y-1/2 end-3 hidden h-[55px] w-[55px] sm:block"
        height={98}
        loading="lazy"
        src={CONTACT_ASSETS.whatsappIcon}
        width={98}
      />
    </section>
  )
}
