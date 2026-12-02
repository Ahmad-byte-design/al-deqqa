import { motion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { useTranslation } from 'react-i18next'
import { Menu, X } from 'lucide-react'
import { PUBLIC_NAV_ITEMS, PUBLIC_ROUTES } from '@/app/router/routes'
import { AppImage } from '@/shared/components/app-image'
import {
  brandClass,
  publicHeaderActionsClass,
  publicHeaderClass,
  publicHeaderInnerClass,
  publicMenuButtonClass,
  publicNavClass,
} from '@/shared/styles/classes'
import { DesignEventAction } from './components/design-event-action'
import { MobileNavigation } from './components/mobile-navigation'
import { ReservationsAction } from './components/reservations-action'

const MOBILE_NAV_ID = 'public-mobile-nav'
const HEADER_REVEAL_THRESHOLD = 300
const navLinkBase =
  'relative flex h-[42px] items-center px-1 text-base text-brand transition-colors hover:text-event-heading'

export function PublicHeader() {
  const { t } = useTranslation('common')
  const [menuOpen, setMenuOpen] = useState(false)
  const [floating, setFloating] = useState(
    () => typeof window !== 'undefined' && window.scrollY > HEADER_REVEAL_THRESHOLD,
  )
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const scrollY = window.scrollY
      setFloating((current) => {
        if (scrollY > HEADER_REVEAL_THRESHOLD) return true
        if (scrollY <= 0) return false
        return current
      })
    }

    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <motion.header
      animate={floating ? { y: [-18, 0] } : { y: 0 }}
      className={
        floating
          ? 'fixed inset-x-0 top-0 z-50 w-full border-b border-[#40bab2]/30 bg-cream/95 shadow-[0_10px_30px_-20px_rgba(42,87,100,0.45)] backdrop-blur-md'
          : publicHeaderClass
      }
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className={
          floating
            ? 'mx-auto w-full max-w-[1230px] px-3 py-2 sm:px-6'
            : publicHeaderInnerClass
        }
      >
        <nav
          aria-label={t('navigation.primary')}
          className={publicNavClass}
        >

          <div className="hidden flex-1 flex-col items-start gap-4 sm:flex sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          <Link className={`${brandClass} text-brand`} to={PUBLIC_ROUTES.home}>
            {t('app.name')}
          </Link>
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:gap-9">
              {PUBLIC_NAV_ITEMS.map((item) => (
                <NavLink
                  end={item.end}
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `${navLinkBase}${isActive ? ' text-event-heading' : ''}`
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

          <button
            aria-controls={MOBILE_NAV_ID}
            aria-expanded={menuOpen}
            aria-label={t(menuOpen ? 'navigation.closeMenu' : 'navigation.openMenu')}
            className={publicMenuButtonClass}
            onClick={() => setMenuOpen((value) => !value)}
            ref={menuButtonRef}
            type="button"
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </nav>

        <MobileNavigation
          id={MOBILE_NAV_ID}
          onClose={closeMenu}
          open={menuOpen}
          triggerRef={menuButtonRef}
        />
      </div>
    </motion.header>
  )
}
