import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import {
  footerContactItems,
  footerQuickLinks,
  footerTrustBadges,
  footerVerifiedIcon,
  imageCredits,
} from "@/app/config";
import {
  AUTH_ROUTES,
  PUBLIC_ROUTES,
  buildLoginUrl,
  getProfileRoute,
} from "@/app/router/routes";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { AppImage } from "@/shared/components/app-image";
import {
  footerBadgeClass,
  footerBadgesClass,
  footerBodyClass,
  footerBrandTitleClass,
  footerClass,
  footerColumnClass,
  footerContactLinkClass,
  footerContactRowClass,
  footerCreditsClass,
  footerCreditsListClass,
  footerCreditsSummaryClass,
  footerDescriptionClass,
  footerGridClass,
  footerHeadingClass,
  footerInnerClass,
  footerLicensedClass,
  footerLinkClass,
} from "@/shared/styles/classes";

export function PublicFooter() {
  const { t } = useTranslation("common");
  const { status, user } = useAuth();

  const reservationsDestination =
    status === "authenticated"
      ? PUBLIC_ROUTES.reservations
      : buildLoginUrl(PUBLIC_ROUTES.reservations);
  const accountDestination = user ? getProfileRoute() : AUTH_ROUTES.login;
  const accountLabelKey = user ? "navigation.profile" : "navigation.login";
  const copyright = t("home.footerHome.copyright");

  return (
    <footer className={footerClass}>
      <div className={footerInnerClass}>
        <div className={footerGridClass}>
          <div className={footerColumnClass}>
            <Link className={footerBrandTitleClass} to={PUBLIC_ROUTES.home}>
              {t("home.footerHome.brand")}
            </Link>
            <p className={footerDescriptionClass}>
              {t("home.footerHome.description")}
            </p>
            <span className={footerLicensedClass}>
              {t("home.footerHome.licensed")}
              <AppImage
                alt=""
                aria-hidden="true"
                className="shrink-0"
                height={13.125}
                src={footerVerifiedIcon}
                width={13.75}
              />
            </span>
            <details className={footerCreditsClass}>
              <summary className={footerCreditsSummaryClass}>
                {t("footer.imageCredits")} · {copyright}
              </summary>
              <ul className={footerCreditsListClass}>
                {imageCredits.map((credit) => (
                  <li key={credit.id}>
                    <a
                      className="underline underline-offset-2"
                      href={credit.sourceUrl}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {credit.id}
                    </a>
                    <span> — {credit.author}, </span>
                    <a
                      className="underline underline-offset-2"
                      href={credit.licenseUrl}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {credit.license}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          </div>

          <nav
            className={footerColumnClass}
            aria-label={t("home.footerHome.linksTitle")}
          >
            <h2 className={footerHeadingClass}>
              {t("home.footerHome.linksTitle")}
            </h2>
            <div className="flex w-full flex-col gap-1.5">
              {footerQuickLinks.map((link) => (
                <Link
                  className={footerLinkClass}
                  key={link.id}
                  to={link.requiresAuth ? reservationsDestination : link.to}
                >
                  {t(link.labelKey)}
                </Link>
              ))}
            </div>
          </nav>

          <section
            className={footerColumnClass}
            aria-labelledby="footer-contact-title"
          >
            <h2 className={footerHeadingClass} id="footer-contact-title">
              {t("home.footerHome.contactTitle")}
            </h2>
            <div className="flex w-full flex-col gap-1.5">
              {footerContactItems.map((item) => {
                const label = t(item.labelKey);
                return (
                  <div className={footerContactRowClass} key={item.id}>
                    {item.href ? (
                      <a
                        className={footerContactLinkClass}
                        dir={item.direction}
                        href={item.href}
                      >
                        {label}
                      </a>
                    ) : (
                      <span className="min-w-0" dir={item.direction}>
                        {label}
                      </span>
                    )}
                    <AppImage
                      alt=""
                      aria-hidden="true"
                      className="shrink-0"
                      height={item.iconHeight}
                      src={item.iconSrc}
                      width={item.iconWidth}
                    />
                  </div>
                );
              })}
              <div className={footerContactRowClass}>
                <Link
                  className={footerContactLinkClass}
                  to={accountDestination}
                >
                  {t(accountLabelKey)}
                </Link>
              </div>
            </div>
          </section>

          <section
            className={footerColumnClass}
            aria-labelledby="footer-trust-title"
          >
            <h2 className={footerHeadingClass} id="footer-trust-title">
              {t("home.footerHome.trustTitle")}
            </h2>
            <p className={footerBodyClass}>
              {t("home.footerHome.trustDescription")}
            </p>
            <ul className={footerBadgesClass}>
              {footerTrustBadges.map((badge) => (
                <li className={footerBadgeClass} key={badge.id}>
                  <span>{t(badge.labelKey)}</span>
                  <AppImage
                    alt=""
                    aria-hidden="true"
                    className="shrink-0"
                    height={badge.iconHeight}
                    src={badge.iconSrc}
                    width={badge.iconWidth}
                  />
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </footer>
  );
}
