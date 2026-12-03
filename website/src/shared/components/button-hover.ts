import type { MouseEvent } from 'react'

/**
 * Keeps the global button hover glow centred on the pointer by updating the
 * `--left` and `--top` custom properties consumed by the `.btn::before` rule.
 */
export function syncButtonHoverOrigin(event: MouseEvent<HTMLElement>) {
  const target = event.currentTarget
  const rect = target.getBoundingClientRect()

  target.style.setProperty('--left', `${event.clientX - rect.left}px`)
  target.style.setProperty('--top', `${event.clientY - rect.top}px`)
}
