import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { contactMethods } from '@/app/config'
import { PUBLIC_ROUTES } from '@/app/router/routes'
import {
  buttonSecondary,
  contactMethodsClass,
  pageNote,
  pageSection,
} from '@/shared/styles/classes'

/** Contact details must come from verified configuration, never from invented copy. */
export function ContactPage() {
  const { t } = useTranslation('common')

  return (
    <section className={pageSection}>
      <h1 className="text-2xl">{t('contact.title')}</h1>
      <p className="max-w-[62ch] text-text-muted">{t('contact.subtitle')}</p>

      {contactMethods.length > 0 ? (
        <ul className={contactMethodsClass}>
          {contactMethods.map((method) => (
            <li key={method.id}>
              <a
                className={buttonSecondary}
                href={method.href}
                {...(method.href.startsWith('http')
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
              >
                {t(`contact.methods.${method.id}`)}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className={pageNote}>{t('contact.empty')}</p>
      )}

      <Link className={buttonSecondary} to={PUBLIC_ROUTES.design}>
        {t('contact.browse')}
      </Link>
    </section>
  )
}
