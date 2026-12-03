import { useCallback, useRef, useState } from "react";
import { Link, NavLink } from "react-router";
import { useTranslation } from "react-i18next";
import { Menu, X } from "lucide-react";
import { PUBLIC_NAV_ITEMS, PUBLIC_ROUTES } from "@/app/router/routes";
import { AppImage } from "@/shared/components/app-image";
import {
  publicHeaderActionsClass,
  publicHeaderClass,
  publicHeaderInnerClass,
  publicMenuButtonClass,
  publicNavClass,
} from "@/shared/styles/classes";
import { DesignEventAction } from "./components/design-event-action";
import { MobileNavigation } from "./components/mobile-navigation";
import { ReservationsAction } from "./components/reservations-action";

const MOBILE_NAV_ID = "public-mobile-nav";
const navLinkBase =
  "relative flex h-[42px] items-center px-1 text-base text-brand transition-colors hover:text-event-heading";

export function PublicHeader() {
  const { t } = useTranslation("common");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <header className={publicHeaderClass}>
      <div className={publicHeaderInnerClass}>
        <nav aria-label={t("navigation.primary")} className={publicNavClass}>
          <div className="flex w-full flex-1 flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <div className="flex w-full items-center justify-between gap-3 sm:contents">
              <Link
                aria-label={t("app.name")}
                className="inline-flex shrink-0 items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                to={PUBLIC_ROUTES.home}
              >
                <AppImage
                  alt={t("app.name")}
                  className="h-10 w-auto sm:h-12"
                  loading="eager"
                  src="/images/logo.svg"
                />
              </Link>

              <button
                aria-controls={MOBILE_NAV_ID}
                aria-expanded={menuOpen}
                aria-label={t(
                  menuOpen ? "navigation.closeMenu" : "navigation.openMenu",
                )}
                className={publicMenuButtonClass}
                onClick={() => setMenuOpen((value) => !value)}
                ref={menuButtonRef}
                type="button"
              >
                {menuOpen ? (
                  <X aria-hidden="true" />
                ) : (
                  <Menu aria-hidden="true" />
                )}
              </button>
            </div>
            <div className="hidden flex-col items-start gap-4 sm:flex sm:flex-row sm:gap-9">
              {PUBLIC_NAV_ITEMS.map((item) => (
                <NavLink
                  end={item.end}
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `${navLinkBase}${isActive ? " text-event-heading" : ""}`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{t(item.labelKey)}</span>
                      {isActive ? (
                        <AppImage
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-x-0 -bottom-1 h-px w-full"
                          src="/images/home/decorations/nav-underline.svg"
                        />
                      ) : null}
                    </>
                  )}
                </NavLink>
              ))}
            </div>

            <div className={publicHeaderActionsClass}>
              <DesignEventAction />
              <ReservationsAction />
            </div>
          </div>
        </nav>

        <MobileNavigation
          id={MOBILE_NAV_ID}
          onClose={closeMenu}
          open={menuOpen}
          triggerRef={menuButtonRef}
        />
      </div>
    </header>
  );
}
