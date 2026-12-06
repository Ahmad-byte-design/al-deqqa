import clx from 'clsx'
import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'

export interface ModalProps {
  open: boolean
  onClose: () => void
  children: ReactNode
  /** Id of the element that names the dialog. */
  labelledBy?: string
  /** Id of the element that describes the dialog. */
  describedBy?: string
  /** When provided, renders a labelled close button. */
  closeLabel?: string
  /** Overrides the dialog panel classes. */
  panelClassName?: string
  /** Overrides the backdrop classes. */
  overlayClassName?: string
  /** Wraps the caller content so each dialog can own its padding. */
  contentClassName?: string
  /** Overrides the close button classes. */
  closeButtonClassName?: string
}

/**
 * Global modal primitive. It owns the overlay, dismissal mechanics, and
 * accessibility wiring; every dialog supplies its own layout and labels.
 */
export function Modal({
  open,
  onClose,
  children,
  labelledBy,
  describedBy,
  closeLabel,
  panelClassName,
  overlayClassName,
  contentClassName,
  closeButtonClassName,
}: ModalProps) {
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

  return createPortal(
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
        aria-describedby={describedBy}
        aria-labelledby={labelledBy}
        aria-modal="true"
        className={clx(
          'relative max-h-[calc(100dvh-2rem)] w-full overflow-y-auto bg-white shadow-[0_20px_60px_rgba(18,54,67,0.2)]',
          panelClassName,
        )}
        role="dialog"
      >
        {closeLabel ? (
          <button
            aria-label={closeLabel}
            className={clx(
              'absolute end-4 top-4 z-10 flex size-[30px] items-center justify-center rounded-full bg-white/85 text-[#8FA5AD] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1AABA3]',
              closeButtonClassName,
            )}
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

        <div className={contentClassName}>{children}</div>
      </div>
    </div>,
    document.body,
  )
}
