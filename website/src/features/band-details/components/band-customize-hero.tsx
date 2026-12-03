import { useTranslation } from 'react-i18next'

export function BandCustomizeHero() {
  const { t } = useTranslation('common')

  return (
    <section className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(102.25deg,#133E4F_0%,#1D5F69_54%,#37BEB8_100%)] px-6 py-10 text-white shadow-[0_24px_55px_rgba(22,58,69,0.15)] sm:px-10 sm:py-14 lg:px-[72px] lg:py-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 [background:linear-gradient(180deg,rgba(255,255,255,0.035)_3.33%,rgba(255,255,255,0)_3.33%),linear-gradient(90deg,rgba(255,255,255,0.035)_3.33%,rgba(255,255,255,0)_3.33%)] [background-size:120px_120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -start-30 size-[300px] rounded-full border-[64px] border-[#F5A623]/12"
      />

      <div className="relative flex flex-col items-center gap-8 lg:flex-row lg:justify-between lg:gap-10">
        <div className="relative order-2 flex shrink-0 items-center justify-center lg:order-2">
          <div className="relative size-[180px] rounded-full bg-[radial-gradient(70.71%_70.71%_at_50%_50%,#112F3B_0%,#173947_55%,#112F3B_100%)] shadow-[0_24px_35px_rgba(5,29,37,0.3)] sm:size-[218px]">
            <div className="absolute inset-[-20px] rounded-full border border-dashed border-white/15" />
            <div className="absolute inset-[31%] rounded-full border-[15px] border-[#F5A623]/90" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex size-[42px] items-center justify-center rounded-full bg-[#FAF9F5]">
                <svg aria-hidden="true" fill="none" height="24" viewBox="0 0 24 24" width="24">
                  <path d="M15 4.5 19.5 9 10.5 18H6v-4.5L15 4.5Z" stroke="#0D7774" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
                  <path d="M13.5 6 18 10.5" stroke="#0D7774" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
                </svg>
              </div>
            </div>
            <div className="absolute -bottom-2 -start-3 flex items-end gap-[5px] opacity-85 sm:-start-4">
              {[22, 38, 54, 30, 68, 45, 58, 26, 72, 42, 60, 34, 50].map((h, i) => (
                <span
                  className="w-[3px] rounded bg-[linear-gradient(0deg,#F5A623_0%,#F9D080_100%)]"
                  key={i}
                  style={{ height: `${h}px` }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="order-1 flex max-w-[528px] flex-col items-start text-start lg:order-1">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/6 px-3 py-2 text-[12px] font-bold tracking-[0.3px] text-[#A5E7E2]">
            {t('bandDetails.customize.heroEyebrow')}
            <svg aria-hidden="true" fill="none" height="16" viewBox="0 0 24 24" width="16">
              <path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" />
            </svg>
          </span>
          <h1 className="mt-6 text-[clamp(2.5rem,7vw,3.8rem)] font-bold leading-[1.25] tracking-[-0.03em] text-white">
            {t('bandDetails.customize.heroTitle')}
            <span className="mt-1 block text-[#F5A623]">
              <span className="relative inline-block">
                {t('bandDetails.customize.heroTitleEmphasis')}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-1 -bottom-1 h-[6px] rounded-full border-t-[2px] border-[#F5A623]/70"
                />
              </span>
            </span>
          </h1>
          <p className="mt-5 max-w-[510px] text-sm font-light leading-7 text-[#C9D9DD] sm:text-[14px]">
            {t('bandDetails.customize.heroDescription')}
          </p>
        </div>
      </div>
    </section>
  )
}