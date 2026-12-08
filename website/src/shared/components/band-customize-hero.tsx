import { AppImage } from '@/shared/components/app-image'

interface BandCustomizeHeroProps {
  eyebrow: string
  title: string
  titleAccent: string
  subtitle: string
  titleId?: string
}

export function BandCustomizeHero({
  eyebrow,
  title,
  titleAccent,
  subtitle,
  titleId,
}: BandCustomizeHeroProps) {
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
          <div className="relative h-[180px] min-w-[240px] sm:h-[220px] sm:min-w-[300px]  ">
            <AppImage
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute  bottom-0 left-0 mx-auto z-2  "
              height={100}
              src="/images/packages/waves-music.svg"
              width={100}
            />
            <div className="pointer-events-none absolute left-1/2 top-2/3 z-1 -translate-x-1/2 -translate-y-1/2">
              <AppImage
                alt=""
                aria-hidden="true"
                className="pointer-events-none h-[400px] w-[400px] max-w-none origin-[50%_41%] animate-[spin_6s_linear_infinite]"
                height={600}
                src="/images/packages/vinyl-record.png"
                width={600}
              />
              
            </div>
          </div>
        </div>

        <div className="order-1 flex max-w-[528px] flex-col items-start text-start lg:order-1">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/6 px-3 py-2 text-[12px] font-bold tracking-[0.3px] text-[#A5E7E2]">
            {eyebrow}
            <svg aria-hidden="true" fill="none" height="16" viewBox="0 0 24 24" width="16">
              <path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" />
            </svg>
          </span>
          <h1
            className="mt-6 text-[clamp(2.5rem,7vw,3.8rem)] font-bold leading-[1.25] tracking-[-0.03em] text-white"
            id={titleId}
          >
            {title}
            <span className="mt-1 block text-[#F5A623]">
              <span className="relative inline-block">
                {titleAccent}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-1 -bottom-1 h-[6px] rounded-full border-t-[2px] border-[#F5A623]/70"
                />
              </span>
            </span>
          </h1>
          <p className="mt-5 max-w-[510px] text-sm font-light leading-7 text-[#C9D9DD] sm:text-[14px]">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  )
}
