import { useTranslation } from 'react-i18next'
import type { ValueIconPart } from '../types/about.types'
import { aboutAssets, coreValues } from '../data/about-content'

function ValueIcon({ parts }: { parts: ValueIconPart[] }) {
  return (
    <span className="relative mb-1 block size-6 shrink-0 overflow-hidden">
      {parts.map((part) => (
        <span className="absolute block" key={part.src} style={{ inset: part.inset }}>
          <img alt="" aria-hidden="true" className="size-full max-w-none" src={part.src} />
        </span>
      ))}
    </span>
  )
}

/** Section 3 of Figma node 134:1850: vision, mission and values cards. */
export function AboutCards({ className = '' }: { className?: string }) {
  const { t } = useTranslation('common')

  return (
    <section
      aria-label={t('about.figma.labels.cards')}
      className={`mx-auto w-full max-w-[1118px] px-4 pt-[16px] sm:px-0 ${className}`}
    >
      <div className="grid gap-5 lg:grid-cols-3">
        <article className="flex min-h-[168px] flex-col items-center rounded-[24px] bg-card-mint p-7 shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
          <div className="flex items-center gap-3 pb-4">
            <span className="flex size-10 items-center justify-center rounded-full border-2 border-brand p-[2px]">
              <img
                alt=""
                aria-hidden="true"
                height={24}
                src={aboutAssets.eyeIcon}
                width={24}
              />
            </span>
            <h2 className="text-[clamp(1.5rem,2.4vw,1.875rem)] font-extrabold leading-[36px] text-brand">
              {t('about.figma.vision.title')}
            </h2>
          </div>
          <div className="px-[2.3px] text-center text-[18px] font-bold leading-[28px] text-brand">
            <p>{t('about.figma.vision.line1')}</p>
            <p>{t('about.figma.vision.line2')}</p>
          </div>
        </article>

        <article className="relative flex min-h-[168px] flex-col items-center rounded-[24px] bg-brand p-7 text-white shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)]">
          <div className="flex items-center gap-3 pb-4">
            <span className="flex size-10 items-center justify-center rounded-full border-2 border-white p-[2px]">
              <img
                alt=""
                aria-hidden="true"
                height={24}
                src={aboutAssets.targetIcon}
                width={24}
              />
            </span>
            <h2 className="text-[clamp(1.5rem,2.4vw,1.875rem)] font-extrabold leading-[36px] text-white">
              {t('about.figma.mission.title')}
            </h2>
          </div>
          <div className="px-[5.5px] text-center text-[18px] font-medium leading-[28px] text-banner-rose">
            <p>{t('about.figma.mission.line1')}</p>
            <p>{t('about.figma.mission.line2')}</p>
          </div>
        </article>

        <article className="flex min-h-[168px] flex-col items-center rounded-[24px] bg-card-mint px-7 pb-8 pt-7 shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
          <div className="flex items-center gap-3 pb-4">
            <img
              alt=""
              aria-hidden="true"
              height={28}
              src={aboutAssets.gemIcon}
              width={28}
            />
            <h2 className="text-[clamp(1.5rem,2.4vw,1.875rem)] font-extrabold leading-[36px] text-brand">
              {t('about.figma.values.title')}
            </h2>
          </div>
          <div className="flex w-full justify-center pt-1">
            {coreValues.map((value, index) => (
              <div
                className={`flex flex-1 flex-col items-center px-1 text-center ${
                  index > 0 ? 'border-s border-line-mint' : ''
                }`}
                key={value.id}
              >
                <ValueIcon parts={value.iconParts} />
                <span className="text-[16px] font-bold leading-[24px] text-brand">
                  {t(value.labelKey)}
                </span>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  )
}
