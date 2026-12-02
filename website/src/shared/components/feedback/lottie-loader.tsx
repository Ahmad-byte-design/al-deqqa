import clx from 'clsx'
import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { AnimatedIcon } from '@/shared/components/animated-icon'

interface LottieLoaderProps {
  /** Overrides the translated "Loading..." label. */
  label?: string
  className?: string
  /** Fills the viewport for full-page route suspense. */
  fullPage?: boolean
  /** Smaller mark for inline actions. */
  compact?: boolean
}

/**
 * Accessible loading state built from the brand's dotLottie logo.
 * The animation is decorative; `role="status"` announces the text label.
 */
export function LottieLoader({
  label,
  className,
  fullPage = false,
  compact = false,
}: LottieLoaderProps) {
  const { t } = useTranslation('common')
  const markSize = compact ? 58 : 104

  return (
    <div
      className={clx(
        'flex flex-col items-center justify-center gap-4 text-center',
        fullPage && 'min-h-[60vh] w-full',
        className,
      )}
      role="status"
    >
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.04, 1] }}
        className="relative grid place-items-center"
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="absolute size-[7rem] rounded-full bg-mint/20 blur-2xl max-[30rem]:size-[5rem]" />
        <span className="absolute size-[6rem] rounded-full border border-mint/25 max-[30rem]:size-[4.5rem]" />
        <AnimatedIcon
          autoplay
          className="relative drop-shadow-[0_10px_25px_rgba(21,91,101,0.25)]"
          height={markSize}
          loop
          name="logo"
          width={markSize}
        />
      </motion.div>

      <div className="flex flex-col items-center gap-2">
        <p className="text-sm font-semibold tracking-wide text-brand">
          {label ?? t('app.loading')}
        </p>
        <span aria-hidden="true" className="flex gap-1.5">
          {[0, 1, 2].map((dot) => (
            <motion.span
              animate={{ opacity: [0.25, 1, 0.25], y: [0, -3, 0] }}
              className="size-1.5 rounded-full bg-mint"
              key={dot}
              transition={{
                duration: 1.1,
                delay: dot * 0.16,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </span>
      </div>
    </div>
  )
}
