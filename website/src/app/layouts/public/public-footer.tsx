import { Link, NavLink } from 'react-router'
import { useTranslation } from 'react-i18next'
import { imageCredits } from '@/app/config'
import { PUBLIC_NAV_ITEMS, PUBLIC_ROUTES } from '@/app/router/routes'
import {
  activeNavLinkClass,
  brandClass,
  footerBrandClass,
  footerClass,
  footerCopyrightClass,
  footerCreditsClass,
  footerGroupClass,
  footerHeadingClass,
  footerInnerClass,
  footerLinkClass,
  publicAction,
} from '@/shared/styles/classes'
import { AccountAction } from './components/account-action'
import { DesignEventAction } from './components/design-event-action'
import { ReservationsAction } from './components/reservations-action'

export function PublicFooter() {
  const { t } = useTranslation('common')

  return (
    <footer className={footerClass}>
      <div className={footerInnerClass}>
        <div className={footerBrandClass}>
          <Link to={PUBLIC_ROUTES.home} className={brandClass}>
            {t('app.name')}
          </Link>
          <p className="max-w-[42ch] text-sm text-text-muted">{t('footer.description')}</p>
        </div>

        <nav className={footerGroupClass} aria-label={t('navigation.quickLinks')}>
          <h2 className={footerHeadingClass}>{t('navigation.quickLinks')}</h2>
          {PUBLIC_NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `${footerLinkClass}${isActive ? ` ${activeNavLinkClass}` : ''}`
              }
            >
              {t(item.labelKey)}
            </NavLink>
          ))}
        </nav>

        <nav className={footerGroupClass} aria-label={t('navigation.usefulLinks')}>
          <h2 className={footerHeadingClass}>{t('navigation.usefulLinks')}</h2>
          <DesignEventAction />
          <ReservationsAction />
          <AccountAction />
          <Link className={`${publicAction} border-transparent text-text-muted hover:underline hover:underline-offset-4`} to={PUBLIC_ROUTES.contact}>
            {t('navigation.contact')}
          </Link>
        </nav>
      </div>

      <details className={footerCreditsClass}>
        <summary className="cursor-pointer">{t('footer.imageCredits')}</summary>
        <ul className="mt-2 grid gap-1">
          {imageCredits.map((credit) => (
            <li key={credit.id}>
              <a className="underline underline-offset-2" href={credit.sourceUrl} target="_blank" rel="noopener noreferrer">
                {credit.id}
              </a>
              <span> — {credit.author}, </span>
              <a className="underline underline-offset-2" href={credit.licenseUrl} target="_blank" rel="noopener noreferrer">
                {credit.license}
              </a>
            </li>
          ))}
        </ul>
      </details>

      <p className={footerCopyrightClass}>
        © {new Date().getFullYear()} {t('app.name')}. {t('footer.rights')}
      </p>
    </footer>
  )
}
