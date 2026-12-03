import { useEffect, useId, useState } from 'react'
import { useTranslation } from 'react-i18next'

interface BandConfirmDialogProps {
  onClose: () => void
  onConfirm: () => void
  open: boolean
}

export function BandConfirmDialog({
  onClose,
  onConfirm,
  open,
}: BandConfirmDialogProps) {
  const { t } = useTranslation('common')
  const titleId = useId()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [notes, setNotes] = useState('')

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
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[rgba(16,47,61,0.4)] p-4 backdrop-blur-[5px]"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      role="presentation"
    >
      <div
        aria-labelledby={titleId}
        aria-modal="true"
        className="relative max-h-[calc(100dvh-2rem)] w-full max-w-[420px] overflow-y-auto rounded-[24px] bg-white shadow-[0_20px_60px_rgba(18,54,67,0.2)]"
        dir="rtl"
        role="dialog"
      >
        <button
          aria-label={t('bandDetails.confirm.close')}
          className="absolute start-4 top-4 flex size-[30px] items-center justify-center rounded-full bg-[#F3F7F7] text-[#8FA5AD] transition hover:bg-[#EAF1F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1AABA3]"
          onClick={onClose}
          type="button"
        >
          <svg aria-hidden="true" fill="none" height="20" viewBox="0 0 24 24" width="20">
            <path d="M7 7l10 10M17 7 7 17" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
          </svg>
        </button>

        <div className="px-7 pb-7 pt-8 sm:px-[30px] sm:pb-[30px]">
          <div className="mx-auto flex size-[65px] items-center justify-center rounded-[20px] bg-[#EDF8F5] text-[#1AABA3]">
            <svg aria-hidden="true" fill="none" height="30" viewBox="0 0 24 24" width="30">
              <path d="M7 3v3M17 3v3M4 8h16M5 6h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
            </svg>
          </div>

          <h2 className="mt-4 text-center text-[22px] font-bold leading-[1.5] text-[#244B59]" id={titleId}>
            {t('bandDetails.confirm.title')}
          </h2>
          <p className="mt-1 text-center text-[11px] leading-[1.5] text-[#94A4AB]">
            {t('bandDetails.confirm.subtitle')}
          </p>

          <form
            className="mt-5 space-y-4"
            onSubmit={(event) => {
              event.preventDefault()
              onConfirm()
            }}
          >
            <label className="block text-start">
              <span className="mb-2 block text-sm font-medium leading-4 text-[#52717F]">
                {t('bandDetails.confirm.nameLabel')}
              </span>
              <input
                autoComplete="name"
                className="h-[41px] w-full rounded-[10px] border border-[#DFE7E9] bg-white px-[14px] text-xs font-semibold text-[#244B59] outline-none transition placeholder:text-[#A3B2B8] focus:border-[#1AABA3] focus:ring-2 focus:ring-[#1AABA3]/15"
                onChange={(event) => setName(event.target.value)}
                placeholder={t('bandDetails.confirm.namePlaceholder')}
                value={name}
              />
            </label>

            <label className="block text-start">
              <span className="mb-2 block text-sm font-medium leading-4 text-[#52717F]">
                {t('bandDetails.confirm.phoneLabel')}
              </span>
              <input
                autoComplete="tel"
                className="h-[41px] w-full rounded-[10px] border border-[#DFE7E9] bg-white px-[14px] text-start text-xs font-semibold text-[#244B59] outline-none transition placeholder:text-[#A3B2B8] focus:border-[#1AABA3] focus:ring-2 focus:ring-[#1AABA3]/15"
                dir="ltr"
                inputMode="tel"
                onChange={(event) => setPhone(event.target.value)}
                placeholder={t('bandDetails.confirm.phonePlaceholder')}
                value={phone}
              />
            </label>

            <label className="block text-start">
              <span className="mb-2 flex items-center justify-start gap-1 text-sm font-medium leading-4 text-[#52717F]">
                <span className="text-[#98ABB3]">{t('bandDetails.confirm.optional')}</span>
                <span>{t('bandDetails.confirm.notesLabel')}</span>
              </span>
              <textarea
                className="min-h-[90px] w-full resize-none rounded-[10px] border border-[#DFE7E9] bg-white px-[14px] py-[10px] text-xs font-semibold leading-[1.5] text-[#244B59] outline-none transition placeholder:text-[#A3B2B8] focus:border-[#1AABA3] focus:ring-2 focus:ring-[#1AABA3]/15"
                onChange={(event) => setNotes(event.target.value)}
                placeholder={t('bandDetails.confirm.notesPlaceholder')}
                value={notes}
              />
            </label>

            <div className="flex items-start justify-start gap-2 rounded-[9px] bg-[#F0F8F6] px-[11px] py-[11px] text-start text-[9px] leading-[1.9] text-[#73968F]">
              <p>{t('bandDetails.confirm.notice')}</p>
              <svg aria-hidden="true" className="mt-0.5 shrink-0" fill="none" height="17" viewBox="0 0 24 24" width="17">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
                <path d="M12 8v5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
                <circle cx="12" cy="16" fill="currentColor" r="0.8" />
              </svg>
            </div>

            <button
              className="flex h-[46px] w-full items-center justify-center rounded-[14px] bg-[#19AAA5] px-6 text-[13px] font-bold text-white shadow-[0_7px_18px_rgba(22,168,162,0.11)] transition hover:bg-[#159892] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#19AAA5]"
              type="submit"
            >
              {t('bandDetails.confirm.submit')}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}