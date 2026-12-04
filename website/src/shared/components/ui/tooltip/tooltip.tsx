import clx from 'clsx'
import type { ReactNode } from 'react'

export interface TooltipProps {
  content: ReactNode
  children: ReactNode
  /** Preferred placement relative to the trigger. */
  side?: 'top' | 'bottom'
  /** Overrides the tooltip bubble classes. */
  className?: string
}

/**
 * Lightweight hover/focus tooltip. The trigger stays responsible for its own
 * semantics; the bubble is decorative but exposed with `role="tooltip"`.
 */
export function Tooltip({
  content,
  children,
  side = 'top',
  className,
}: TooltipProps) {
  return (
    <span className="group relative inline-flex">
      {children}
      <span
        className={clx(
          'pointer-events-none absolute inset-x-0 z-50 mx-auto w-fit whitespace-nowrap rounded-md bg-brand px-2 py-1 text-xs font-medium text-white opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100',
          side === 'top' ? 'bottom-full mb-2' : 'top-full mt-2',
          className,
        )}
        role="tooltip"
      >
        {content}
      </span>
    </span>
  )
}
