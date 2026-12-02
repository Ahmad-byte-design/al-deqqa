import { useTranslation } from 'react-i18next'
import { aboutAssets } from '../data/about-content'

/** Section 2 of Figma node 134:1850: origin story, founding badge and takht photo. */
export function AboutStory({ className = '' }: { className?: string }) {
  const { t } = useTranslation('common')

  return (
    <section
      aria-labelledby="about-story-heading"
      className={`mx-auto w-full max-w-[1118px] px-4 sm:px-0 ${className}`}
    >
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,447px)_minmax(0,639px)] lg:gap-8">
        <div className="flex flex-col items-start">
          <div className="pb-3">
            <h2
              className="text-[clamp(1.75rem,3vw,2.25rem)] font-extrabold leading-[40px] text-brand"
              id="about-story-heading"
            >
              {t('about.figma.story.title')}
            </h2>
          </div>

          <p className="w-full pb-6 text-justify text-[18px] font-medium leading-[28px] text-ink sm:text-[20px]">
            <span className="block">
              {t('about.figma.story.beforeBrand')}
              <strong className="font-extrabold text-price">
                {t('about.figma.story.brand')}
              </strong>
              {t('about.figma.story.afterBrand')}
            </span>
            <span className="block">{t('about.figma.story.line2')}</span>
            <span className="block">{t('about.figma.story.line3')}</span>
          </p>

          <div className="flex items-center gap-3 rounded-[16px] border border-badge-border bg-badge-cream px-[25px] py-[11px] shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
            <img
              alt=""
              aria-hidden="true"
              height={24}
              src={aboutAssets.calendarIcon}
              width={24}
            />
            <span className="text-[18px] font-bold leading-[28px] text-price">
              {t('about.figma.story.founded')}
            </span>
          </div>
        </div>

        <div className="h-[220px] w-full overflow-hidden rounded-[24px] border-4 border-white bg-white shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] sm:h-[288px]">
          <div className="relative h-full w-full">
            <img
              alt={t('about.figma.alts.takht')}
              className="absolute start-0 top-[-11.38%] h-[122.77%] max-w-none w-full"
              height={279}
              src={aboutAssets.takhtEnsemble}
              width={512}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
