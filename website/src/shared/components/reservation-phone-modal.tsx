import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Modal } from '@/shared/components/ui/modal'

interface ReservationPhoneModalProps {
  open: boolean
  initialPhone?: string
  isSubmitting?: boolean
  onClose: () => void
  onConfirm: (phone: string) => void
}

export function ReservationPhoneModal({
  open,
  initialPhone = '',
  isSubmitting = false,
  onClose,
  onConfirm,
}: ReservationPhoneModalProps) {
  const { t } = useTranslation('common')
  const [phone, setPhone] = useState(initialPhone)

  useEffect(() => {
    if (open) setPhone(initialPhone)
  }, [open, initialPhone])

  const handleSubmit = () => {
    if (isSubmitting) return
    onConfirm(phone.trim())
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      panelClassName="w-full max-w-[430px] rounded-[25px] border border-[rgba(21,89,99,0.09)] bg-white shadow-[0px_30px_80px_rgba(5,58,65,0.18)]"
      contentClassName="px-[37.68px] pb-[49.88px] pt-[32.86px]"
      overlayClassName="bg-[rgba(16,47,61,0.4)]"
    >
      <div dir="rtl" className="flex w-full flex-col items-center gap-[11px]">
        <div className="flex w-full flex-col items-center gap-[4px]">
          <div className="flex w-full flex-col items-center gap-[11px]">
            <div className="flex size-[67px] items-center justify-center rounded-[20px] border border-[#CCECE9] bg-[linear-gradient(145deg,#ECFBFA_0%,#DFF6F4_100%)]">
              <svg aria-hidden="true" width="27" height="27" viewBox="0 0 24 24" fill="none" className="rotate-[3deg] text-[#2BBDB8]">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12.81 19.79 19.79 0 0 1 1.08 4.16 2 2 0 0 1 3.06 2h3a2 2 0 0 1 2 1.72c.13 1 .37 1.98.72 2.92a2 2 0 0 1-.45 2.11L7.09 10a16 16 0 0 0 6.91 6.91l1.27-1.27a2 2 0 0 1 2.11-.45c.94.35 1.92.59 2.92.72A2 2 0 0 1 22 17.92Z" stroke="currentColor" strokeWidth="2.025" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            <div className="flex w-full flex-col items-center pt-[6.71px]">
              <h2 className="text-center font-['Baloo_Bhaijaan_2'] text-[22px] font-bold leading-[33px] tracking-[-0.5px] text-[#155B65]">
                {t('events.design.phoneConfirm.title')}
              </h2>
            </div>
          </div>

          <div className="flex w-full max-w-[330px] flex-col items-center">
            <p className="text-center font-['Baloo_Bhaijaan_2'] text-[10px] font-normal leading-[19px] text-[#708B8E]">
              {t('events.design.phoneConfirm.subtitle')}
            </p>
          </div>
        </div>

        <div className="w-full">
          <div className="mt-[10px] flex w-full flex-col gap-2">
            <label htmlFor="reservation-phone" className="block w-full text-end font-['Baloo_Bhaijaan_2'] text-[9px] leading-[14px] text-[#4C6D71]">
              {t('events.design.phoneConfirm.phoneLabel')}
            </label>

            <div className="flex h-[52.64px] w-full items-stretch overflow-hidden rounded-[11px] border border-[#DCE8E7] bg-[#FBFCFC]">
              <input
                id="reservation-phone"
                dir="ltr"
                inputMode="tel"
                autoComplete="tel"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t('events.design.phoneConfirm.phonePlaceholder')}
                className="min-w-0 flex-1 bg-transparent px-[15px] py-[17px] font-['Alexandria'] text-[12px] leading-[15px] tracking-[0.6px] text-[#155963] outline-none placeholder:text-[#AEBCBD]"
              />
              <div className="flex w-[108px] shrink-0 items-center justify-center gap-[7px] bg-[#EDF8F7]">
                <span className="font-['Alexandria'] text-[17px] font-semibold leading-[26px] text-[#155963]" aria-hidden="true">🇸🇾</span>
                <span className="font-['Alexandria'] text-[11px] font-semibold leading-[16px] text-[#155963]">+963</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col gap-[11px] pt-[11px]">
          <div className="flex w-full flex-col gap-[9px]">
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="inline-flex h-[46px] w-full items-center justify-center rounded-[11px] bg-[linear-gradient(97.43deg,#2BC0BB_0%,#138B93_100%)] px-4 font-['Baloo_Bhaijaan_2'] text-[10px] font-semibold leading-[15px] text-white shadow-[0px_10px_22px_rgba(20,148,151,0.2)] transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {t('events.design.phoneConfirm.confirm')}
            </button>
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="inline-flex h-[46px] w-full items-center justify-center rounded-[11px] border border-[#D9E5E4] bg-white px-4 font-['Baloo_Bhaijaan_2'] text-[10px] font-semibold leading-[15px] text-[#617E81] transition hover:bg-[#FAFCFC] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {t('events.design.phoneConfirm.skip')}
            </button>
          </div>

          <div className="flex w-full items-center justify-center gap-[6px] pt-[7px]">
            <p className="text-center font-['Baloo_Bhaijaan_2'] text-[7.5px] leading-[11px] text-[#96A8AA]">
              {t('events.design.phoneConfirm.safety')}
            </p>
            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" className="shrink-0 text-[#2BBDB8]">
              <path d="M7 10V7a5 5 0 0 1 10 0v3" stroke="currentColor" strokeWidth="0.975" strokeLinecap="round" />
              <rect x="5" y="10" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="0.975" />
            </svg>
          </div>
        </div>
      </div>
    </Modal>
  )
}
