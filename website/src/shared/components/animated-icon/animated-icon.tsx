import clx from 'clsx'
import { DotLottieReact, type DotLottie } from '@lottiefiles/dotlottie-react'
import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { getAnimationSrc } from './animation-registry'
import type { AnimatedIconProps } from './animated-icon.types'

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  return reduced
}

function toCssSize(value: number | string | undefined): string | undefined {
  if (value === undefined) return undefined
  return typeof value === 'number' ? `${value}px` : value
}

/**
 * Reusable Lottie/dotLottie icon wrapper.
 * Uses semantic registry names by default and keeps playback accessible and performant.
 */
export const AnimatedIcon = memo(function AnimatedIcon({
  name,
  src,
  width,
  height,
  size = 24,
  autoplay = false,
  loop = true,
  speed = 1,
  playOnHover = false,
  playWhenInView = false,
  playOnClick = false,
  className,
  style,
  dotLottieRefCallback,
  onReady,
  onClick,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
  onKeyDown,
  role,
  tabIndex,
  ...props
}: AnimatedIconProps) {
  const reducedMotion = usePrefersReducedMotion()
  const dotLottieRef = useRef<DotLottie | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const listenerCleanupRef = useRef<(() => void) | null>(null)
  const wasInViewRef = useRef(false)
  const [isReady, setIsReady] = useState(false)
  const [hasCompleted, setHasCompleted] = useState(false)
  const [isInView, setIsInView] = useState(false)

  const resolvedSrc = useMemo(() => {
    if (src) return src
    if (name) return getAnimationSrc(name)
    return undefined
  }, [name, src])

  const effectiveAutoplay = autoplay && !reducedMotion
  const effectiveLoop = loop && !reducedMotion
  const canHoverPlay = playOnHover && !reducedMotion
  const canPlayInView = playWhenInView && !reducedMotion
  const canClickPlay = playOnClick && !reducedMotion

  const resolvedWidth = toCssSize(width ?? size)
  const resolvedHeight = toCssSize(height ?? size)

  const setRefs = useCallback(
    (instance: DotLottie | null) => {
      listenerCleanupRef.current?.()
      listenerCleanupRef.current = null
      dotLottieRef.current = instance
      dotLottieRefCallback?.(instance)
      if (!instance) {
        setIsReady(false)
        return
      }

      const onLoad = () => {
        setIsReady(true)
        setHasCompleted(false)
        if (reducedMotion) {
          instance.pause()
          instance.setFrame(0)
        }
        onReady?.()
      }
      const onComplete = () => setHasCompleted(true)

      instance.addEventListener('load', onLoad)
      instance.addEventListener('complete', onComplete)

      // dotLottie-web may already be loaded by the time callback runs.
      if (instance.isLoaded) onLoad()

      listenerCleanupRef.current = () => {
        instance.removeEventListener('load', onLoad)
        instance.removeEventListener('complete', onComplete)
      }
    },
    [dotLottieRefCallback, onReady, reducedMotion],
  )

  useEffect(() => {
    return () => {
      listenerCleanupRef.current?.()
      listenerCleanupRef.current = null
      dotLottieRef.current = null
    }
  }, [])

  useEffect(() => {
    const instance = dotLottieRef.current
    if (!instance) return
    if (reducedMotion) {
      instance.pause()
      instance.setFrame(0)
      return
    }
    if (effectiveAutoplay && isReady) {
      instance.play()
    }
  }, [effectiveAutoplay, isReady, reducedMotion])

  useEffect(() => {
    if (!canPlayInView) return
    const element = containerRef.current
    if (!element || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        setIsInView(entry?.isIntersecting ?? false)
      },
      { rootMargin: '120px 0px', threshold: 0 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [canPlayInView])

  const playFromStartIfNeeded = useCallback(() => {
    const instance = dotLottieRef.current
    if (!instance || reducedMotion) return
    if (hasCompleted || instance.isStopped || instance.currentFrame >= instance.totalFrames - 1) {
      instance.setFrame(0)
      setHasCompleted(false)
    }
    instance.play()
  }, [hasCompleted, reducedMotion])

  useEffect(() => {
    const instance = dotLottieRef.current
    if (!instance || !canPlayInView || reducedMotion) return
    if (isInView && isReady) {
      const enteredView = !wasInViewRef.current
      wasInViewRef.current = true
      if (!loop && hasCompleted && !enteredView) return
      playFromStartIfNeeded()
    } else if (!isInView) {
      wasInViewRef.current = false
      instance.pause()
    }
  }, [canPlayInView, hasCompleted, isInView, isReady, loop, playFromStartIfNeeded, reducedMotion])

  const handleMouseEnter = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      onMouseEnter?.(event)
      if (!canHoverPlay) return
      playFromStartIfNeeded()
    },
    [canHoverPlay, onMouseEnter, playFromStartIfNeeded],
  )

  const handleMouseLeave = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      onMouseLeave?.(event)
      if (!canHoverPlay) return
      dotLottieRef.current?.pause()
    },
    [canHoverPlay, onMouseLeave],
  )

  const handleFocus = useCallback(
    (event: React.FocusEvent<HTMLDivElement>) => {
      onFocus?.(event)
      if (!canHoverPlay) return
      playFromStartIfNeeded()
    },
    [canHoverPlay, onFocus, playFromStartIfNeeded],
  )

  const handleBlur = useCallback(
    (event: React.FocusEvent<HTMLDivElement>) => {
      onBlur?.(event)
      if (!canHoverPlay) return
      dotLottieRef.current?.pause()
    },
    [canHoverPlay, onBlur],
  )

  const handleClick = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      onClick?.(event)
      if (event.defaultPrevented || !canClickPlay) return
      const instance = dotLottieRef.current
      if (!instance) return
      if (instance.isPlaying) {
        instance.pause()
        return
      }
      playFromStartIfNeeded()
    },
    [canClickPlay, onClick, playFromStartIfNeeded],
  )

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(event)
      if (event.defaultPrevented || !canClickPlay) return
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        const instance = dotLottieRef.current
        if (!instance) return
        if (instance.isPlaying) instance.pause()
        else playFromStartIfNeeded()
      }
    },
    [canClickPlay, onKeyDown, playFromStartIfNeeded],
  )

  if (!resolvedSrc) return null

  const interactive = canClickPlay
  const ariaHidden = props['aria-hidden'] ?? (props['aria-label'] ? undefined : true)

  return (
    <div
      {...props}
      ref={containerRef}
      aria-hidden={ariaHidden}
      className={clx('inline-flex shrink-0 items-center justify-center', className)}
      onBlur={handleBlur}
      onClick={handleClick}
      onFocus={handleFocus}
      onKeyDown={handleKeyDown}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      role={role ?? (interactive ? 'button' : undefined)}
      style={{ width: resolvedWidth, height: resolvedHeight, ...style }}
      tabIndex={tabIndex ?? (interactive ? 0 : undefined)}
    >
      <DotLottieReact
        autoplay={effectiveAutoplay}
        className="h-full w-full"
        dotLottieRefCallback={setRefs}
        loop={effectiveLoop}
        speed={speed}
        src={resolvedSrc}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  )
})
