import { useEffect, useState } from 'react'

/** Original Figma auth frame dimensions, used as the reference for fit scaling. */
export const AUTH_FRAME_WIDTH = 1440
export const AUTH_FRAME_HEIGHT = 1056

function frameScale(viewportWidth: number, viewportHeight: number) {
  return Math.min(
    viewportWidth / AUTH_FRAME_WIDTH,
    viewportHeight / AUTH_FRAME_HEIGHT,
  )
}

/**
 * Fits the fixed-size auth frame inside the viewport on wide screens.
 * The scale is ignored by the stacked mobile layout, which flows naturally.
 */
export function useAuthFrameScale() {
  const [scale, setScale] = useState(() =>
    typeof window === 'undefined'
      ? 1
      : frameScale(window.innerWidth, window.innerHeight),
  )

  useEffect(() => {
    const updateScale = () =>
      setScale(frameScale(window.innerWidth, window.innerHeight))

    updateScale()
    window.addEventListener('resize', updateScale)
    return () => window.removeEventListener('resize', updateScale)
  }, [])

  return scale
}
