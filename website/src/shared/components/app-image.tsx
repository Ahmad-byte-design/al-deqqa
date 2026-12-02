import type { ImgHTMLAttributes } from 'react'

export type AppImageProps = ImgHTMLAttributes<HTMLImageElement>

/**
 * Single image primitive for local and remote `<img>` usage.
 * Decorative callers should pass `alt=""` and `aria-hidden="true"`.
 */
export function AppImage({
  alt = '',
  loading = 'lazy',
  decoding = 'async',
  ...props
}: AppImageProps) {
  return <img alt={alt} decoding={decoding} loading={loading} {...props} />
}
