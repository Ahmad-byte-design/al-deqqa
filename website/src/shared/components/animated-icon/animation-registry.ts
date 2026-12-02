/**
 * Central registry for .lottie animations.
 * Files live in `website/public/lottie/` so they are served as static assets.
 * Add new entries here to make them available through `<AnimatedIcon name="..."/>`.
 */
export const animationRegistry = {
  logo: '/lottie/logo.lottie',
} as const

export type AnimationName = keyof typeof animationRegistry

export function getAnimationSrc(name: AnimationName): string {
  return animationRegistry[name]
}
