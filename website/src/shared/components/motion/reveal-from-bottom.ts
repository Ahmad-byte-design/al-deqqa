import { useInView, useReducedMotion, type Variants } from 'motion/react'
import { useRef } from 'react'

export const REVEAL_FROM_BOTTOM_DISTANCE = 30
export const REVEAL_FROM_BOTTOM_DURATION = 0.7
export const REVEAL_FROM_BOTTOM_STAGGER = 0.15
export const REVEAL_FROM_BOTTOM_EASE: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
]

/**
 * Shared "reveal from bottom" variants. Elements rise from slightly below and
 * fade in; they never scale. Reduced motion resolves to the final state.
 */
export function revealFromBottomVariants(reduceMotion: boolean): Variants {
  return {
    hidden: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : REVEAL_FROM_BOTTOM_DISTANCE,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : REVEAL_FROM_BOTTOM_DURATION,
        ease: REVEAL_FROM_BOTTOM_EASE,
      },
    },
  }
}

interface StaggerRevealOptions {
  /** Seconds between consecutive children. */
  stagger?: number
  /** Animate only the first time the group enters the viewport. */
  once?: boolean
  /** Fraction of the group that must be visible to trigger. */
  amount?: number
}

/**
 * Scroll-triggered staggered reveal for lists. Spread `containerVariants` on
 * the motion list, `itemVariants` on each motion item, and pass `state` to the
 * list's `animate` prop.
 */
export function useStaggerReveal<T extends HTMLElement = HTMLDivElement>({
  stagger = REVEAL_FROM_BOTTOM_STAGGER,
  once = true,
  amount = 0.2,
}: StaggerRevealOptions = {}) {
  const ref = useRef<T>(null)
  const reduceMotion = Boolean(useReducedMotion())
  const inView = useInView(ref, { once, amount })
  const canObserve = typeof IntersectionObserver !== 'undefined'
  const active = !canObserve || inView

  const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: stagger } },
  }

  return {
    ref,
    state: active ? ('visible' as const) : ('hidden' as const),
    containerVariants,
    itemVariants: revealFromBottomVariants(reduceMotion),
  }
}
