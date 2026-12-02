import type { CSSProperties, HTMLAttributes } from 'react'
import type { DotLottie } from '@lottiefiles/dotlottie-react'
import type { AnimationName } from './animation-registry'

export type AnimatedIconTrigger = 'autoplay' | 'hover' | 'click' | 'visible' | 'none'

export interface AnimatedIconProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Registered semantic name. Prefer this over importing animation files directly. */
  name?: AnimationName
  /** Direct .lottie source URL or data. Use when an animation is not in the registry. */
  src?: string
  /** Pixel width. Falls back to `size`, then 24. */
  width?: number | string
  /** Pixel height. Falls back to `size`, then 24. */
  height?: number | string
  /** Convenience size applied to both width and height when explicit dimensions are omitted. */
  size?: number | string
  /** Start playing immediately when mounted. Defaults to false for performance. */
  autoplay?: boolean
  /** Loop playback. Defaults to true. */
  loop?: boolean
  /** Playback speed multiplier. Defaults to 1. */
  speed?: number
  /** Play on pointer hover/focus and pause on leave/blur. */
  playOnHover?: boolean
  /** Play when the icon enters the viewport and pause when it leaves. */
  playWhenInView?: boolean
  /** Play on click. When `loop` is false, replays from the start. */
  playOnClick?: boolean
  /** Optional className for the wrapper element. */
  className?: string
  /** Optional inline styles for the wrapper element. */
  style?: CSSProperties
  /** Accessible label for meaningful icons. */
  'aria-label'?: string
  /** Hide decorative icons from assistive technology. */
  'aria-hidden'?: boolean | 'true' | 'false'
  /** Expose the DotLottie instance for advanced controlled playback. */
  dotLottieRefCallback?: (dotLottie: DotLottie | null) => void
  /** Called when the animation is ready. */
  onReady?: () => void
}
