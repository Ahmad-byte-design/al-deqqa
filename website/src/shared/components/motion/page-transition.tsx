import { AnimatePresence, motion } from 'motion/react'
import { lazy, Suspense, useEffect, type ReactNode } from 'react'
import { useLocation } from 'react-router'
import { useTranslation } from 'react-i18next'

const LottieLoader = lazy(() =>
  import('@/shared/components/feedback/lottie-loader').then((module) => ({
    default: module.LottieLoader,
  })),
)

interface PageTransitionProps {
  children: ReactNode
  /** Shorter movement for dense auth screens. */
  compact?: boolean
}

/**
 * Route-aware page transition. Each pathname gets its own animated layer, and
 * lazily loaded pages show the dotLottie loader while their chunk is fetched.
 */
export function PageTransition({ children, compact = false }: PageTransitionProps) {
  const { pathname, hash } = useLocation()
  const { t } = useTranslation('common')

  useEffect(() => {
    if (!hash && typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [hash, pathname])

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        className="relative min-h-[inherit] w-full"
        exit={{ opacity: 0, y: compact ? -6 : -12, filter: 'blur(3px)' }}
        initial={{ opacity: 0, y: compact ? 8 : 16, filter: 'blur(5px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        key={pathname}
        transition={{ duration: compact ? 0.28 : 0.34, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px origin-start bg-gradient-to-r from-transparent via-mint to-transparent"
          initial={{ opacity: 0.9, scaleX: 0 }}
          animate={{ opacity: 0, scaleX: 1 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
        />
        <Suspense
          fallback={
            <div
              className="grid min-h-[60vh] w-full place-items-center text-sm font-semibold text-brand"
              role="status"
            >
              {t('app.loading')}
            </div>
          }
        >
          <Suspense fallback={<LottieLoader fullPage />}>{children}</Suspense>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  )
}
