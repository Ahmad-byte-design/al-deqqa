import clx from 'clsx'
import { useEffect, useId } from 'react'
import type { ReactNode } from 'react'

export interface DialogProps {
  open: boolean
  onClose: () => void
  children: ReactNode
  /** Accessible dialog heading. */
  title?: ReactNode
  /** Optional supporting description. */
  description?: ReactNode
  /** When provided, renders a labelled close button. */
  closeLabel?: string
  /** Overrides the dialog panel classes. */
  className?: string
  /** Overrides the backdrop classes. */
  overlayClassName?: string
}

/**
 * Global modal primitive. It owns only presentation and dismissal mechanics;
 * feature content and translated labels are supplied by the caller.
 */
export function Dialog({
  open,
  onClose,
  children,
  title,
  description,
  closeLabel,
  className,
  overlayClassName,
}: DialogProps) {
  const titleId = useId()
  const descriptionId = useId()

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose, open])

  if (!open) return null

  return (
    <div
      className={clx(
        'fixed inset-0 z-[80] flex items-center justify-center bg-[rgba(16,47,61,0.4)] p-4 backdrop-blur-[5px]',
        overlayClassName,
      )}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      role="presentation"
    >
      <div
        aria-describedby={description ? descriptionId : undefined}
        aria-labelledby={title ? titleId : undefined}
        aria-modal="true"
        className={clx(
          'relative max-h-[calc(100dvh-2rem)] w-full max-w-[420px] overflow-y-auto rounded-[24px] bg-white shadow-[0_20px_60px_rgba(18,54,67,0.2)]',
          className,
        )}
        role="dialog"
      >
        {closeLabel ? (
          <button
            aria-label={closeLabel}
            className="absolute end-4 top-4 flex size-[30px] items-center justify-center rounded-full bg-surface text-text-muted transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2"
            onClick={onClose}
            type="button"
          >
            <svg
              aria-hidden="true"
              fill="none"
              height="20"
              viewBox="0 0 24 24"
              width="20"
            >
              <path
                d="M7 7l10 10M17 7 7 17"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.8"
              />
            </svg>
          </button>
        ) : null}

        <div className="p-6">
          {title ? (
            <h2
              className="text-center text-[22px] font-bold leading-[1.5] text-brand"
              id={titleId}
            >
              {title}
            </h2>
          ) : null}
          {description ? (
            <p
              className="mt-1 text-center text-[11px] leading-[1.5] text-text-muted"
              id={descriptionId}
            >
              {description}
            </p>
          ) : null}
          {children}
        </div>
      </div>
    </div>
  )
}
