import { useEffect, useRef, type RefObject } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { NavLink, useLocation } from 'react-router'
import { useTranslation } from 'react-i18next'
import { PUBLIC_NAV_ITEMS } from '@/app/router/routes'
import {
  activeNavLinkClass,
  navLinkClass,
  publicMobileNavActionsClass,
  publicMobileNavClass,
} from '@/shared/styles/classes'
import { HeaderUserActions } from './header-user-actions'

interface MobileNavigationProps {
  id: string
  open: boolean
  onClose: () => void
  triggerRef: RefObject<HTMLButtonElement | null>
}

export function MobileNavigation({ id, open, onClose, triggerRef }: MobileNavigationProps) {
  const { t } = useTranslation('common')
  const location = useLocation()
  const panelRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    onClose()
  }, [location.pathname, onClose])

  useEffect(() => {
    if (!open) return

    panelRef.current?.querySelector<HTMLElement>('a[href]')?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        triggerRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose, triggerRef])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  const duration = reduceMotion ? 0 : 0.18

  return (
    <AnimatePresence initial={false}>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label={t('navigation.closeMenu')}
            className="fixed inset-0 z-0 bg-black/40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration }}
            onClick={() => {
              onClose()
              triggerRef.current?.focus()
            }}
          />
          <motion.nav
            id={id}
            ref={panelRef}
            className={publicMobileNavClass}
            aria-label={t('navigation.primary')}
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration, ease: 'easeOut' }}
          >
            {PUBLIC_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `${navLinkClass}${isActive ? ` ${activeNavLinkClass}` : ''}`
                }
              >
                {t(item.labelKey)}
              </NavLink>
            ))}
            <div className={publicMobileNavActionsClass}>
              <HeaderUserActions layout="mobile" onNavigate={onClose} />
            </div>
          </motion.nav>
        </>
      ) : null}
    </AnimatePresence>
  )
}
