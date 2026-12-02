import clx from 'clsx'
import { motion, useInView, useReducedMotion, type Variants } from 'motion/react'
import { useRef, type ReactNode } from 'react'

const smoothEase: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface RevealProps {
  children: ReactNode
  className?: string
  /** Seconds before the reveal starts once the element enters the viewport. */
  delay?: number
  duration?: number
  /** Vertical offset in pixels. Y-axis keeps the reveal RTL-safe. */
  distance?: number
  scaleFrom?: number
  /** Replay every time the element re-enters the viewport. Defaults to true. */
  repeat?: boolean
}

/**
 * Scroll-triggered reveal. The element animates each time it comes into view
 * instead of only on first load, and stays visible when motion cannot be
 * observed (tests, SSR) or the user prefers reduced motion.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.65,
  distance = 28,
  scaleFrom = 0.98,
  repeat = true,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = Boolean(useReducedMotion())
  const inView = useInView(ref, { once: !repeat, margin: '0px 0px -8% 0px' })
  const canObserve = typeof IntersectionObserver !== 'undefined'
  const active = !canObserve || inView

  const variants: Variants = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : distance,
      scale: reduceMotion ? 1 : scaleFrom,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration, delay, ease: smoothEase },
    },
  }

  return (
    <motion.div
      ref={ref}
      animate={active ? 'visible' : 'hidden'}
      className={clx(className)}
      initial={false}
      variants={variants}
    >
      {children}
    </motion.div>
  )
}

interface RevealGroupProps {
  children: ReactNode
  className?: string
  /** Seconds between each child reveal. */
  stagger?: number
  delay?: number
  repeat?: boolean
}

/** Parent that staggers its `RevealItem` children as the group enters view. */
export function RevealGroup({
  children,
  className,
  stagger = 0.09,
  delay = 0,
  repeat = true,
}: RevealGroupProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: !repeat, margin: '0px 0px -8% 0px' })
  const canObserve = typeof IntersectionObserver !== 'undefined'
  const active = !canObserve || inView

  return (
    <motion.div
      ref={ref}
      animate={active ? 'visible' : 'hidden'}
      className={clx(className)}
      initial={false}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {children}
    </motion.div>
  )
}

interface RevealItemProps {
  children: ReactNode
  className?: string
  distance?: number
}

/** Child of `RevealGroup`; inherits the group's in-view state. */
export function RevealItem({
  children,
  className,
  distance = 26,
}: RevealItemProps) {
  const reduceMotion = Boolean(useReducedMotion())

  return (
    <motion.div
      className={clx(className)}
      variants={{
        hidden: {
          opacity: 0,
          y: reduceMotion ? 0 : distance,
          scale: reduceMotion ? 1 : 0.985,
        },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.6, ease: smoothEase },
        },
      }}
    >
      {children}
    </motion.div>
  )
}
