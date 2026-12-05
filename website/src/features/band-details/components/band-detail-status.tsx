import { useTranslation } from 'react-i18next'

/** Matches the band-details shell while the protected detail request resolves. */
export function BandDetailLoading() {
  const { t } = useTranslation('common')

  return (
    <div
      aria-busy="true"
      aria-label={t('bandDetails.loading')}
      className="min-h-full bg-[#F4F6F6]"
      role="status"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 pb-16 sm:px-6 lg:px-8 xl:px-[105px]">
        <div className="mt-10 h-10 w-56 animate-pulse rounded-full bg-[#E2E9EA] sm:mt-14" />
        <div className="mt-10 h-[320px] animate-pulse rounded-[32px] bg-white/80 sm:mt-12 sm:h-[560px] lg:rounded-[40px]" />
        <div className="mt-14 h-56 animate-pulse rounded-[24px] bg-white/60 sm:mt-20" />
        <span className="sr-only">{t('bandDetails.loading')}</span>
      </div>
    </div>
  )
}

interface BandDetailErrorProps {
  onRetry: () => void
}

export function BandDetailError({ onRetry }: BandDetailErrorProps) {
  const { t } = useTranslation('common')

  return (
    <div className="min-h-full bg-[#F4F6F6]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center px-4 py-24 text-center sm:px-6">
        <p className="text-lg text-[#18343E]">{t('bandDetails.loadError')}</p>
        <button
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-[#1AA7A1] px-8 text-sm font-bold text-white transition-colors hover:bg-[#17938e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1AA7A1]"
          onClick={onRetry}
          type="button"
        >
          {t('bandDetails.retry')}
        </button>
      </div>
    </div>
  )
}
