import { useTranslation } from 'react-i18next'
import { aboutAssets } from '../data/about-content'

/** Section 2 of Figma node 134:1850: origin story, founding badge and takht photo. */
export function AboutStory({ className = '' }: { className?: string }) {
  const { t } = useTranslation('common')

  return (
    <section
      aria-labelledby="about-story-heading"
      className={`mx-auto w-full max-w-[1200px] px-4 sm:px-6 xl:px-0 ${className}`}
    >
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,674px)_minmax(0,443px)] lg:gap-[83px]">
          <div className="h-[220px] w-full overflow-hidden rounded-[15px] bg-white sm:h-[280px]">
          <img
            alt={t('about.figma.alts.takht')}
            className="size-full object-cover"
            height={279}
            src={aboutAssets.takhtEnsemble}
            width={512}
          />
        </div>
        
        <div className="flex flex-col items-start gap-9">
          <div className="flex flex-col gap-6">
            <h2
              className="text-[36px] font-bold leading-[40px] text-brand max-sm:text-[30px]"
              id="about-story-heading"
            >
              {t('about.figma.story.title')}
            </h2>

            <p className="w-full text-justify text-[20px] font-normal leading-[28px] text-about-body max-sm:text-[18px]">
              <span className="block">
                {t('about.figma.story.beforeBrand')}
                <br />
                <strong className="font-extrabold text-price">
                  {t('about.figma.story.brand')}
                </strong>
                {t('about.figma.story.afterBrand')}
              </span>
              <span className="block">{t('about.figma.story.line2')}</span>
              <span className="block">{t('about.figma.story.line3')}</span>
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-[16px] border border-badge-border bg-badge-cream px-6 py-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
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

      
      </div>
    </section>
  )
}
