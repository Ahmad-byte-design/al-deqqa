import clx from 'clsx'
import { useId } from 'react'
import type { ReactNode } from 'react'
import { Modal } from '../modal'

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
 * Standard dialog with a centered title block. Wraps the global `Modal` so all
 * popups share the same dismissal and accessibility mechanics.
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

  return (
    <Modal
      closeButtonClassName="bg-surface text-text-muted hover:bg-surface-muted"
      closeLabel={closeLabel}
      contentClassName="p-6"
      describedBy={description ? descriptionId : undefined}
      labelledBy={title ? titleId : undefined}
      onClose={onClose}
      open={open}
      overlayClassName={overlayClassName}
      panelClassName={clx('max-w-[420px] rounded-[24px]', className)}
    >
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
    </Modal>
  )
}
