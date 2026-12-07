import { useTranslation } from 'react-i18next'
import { aboutAssets, heroPerformers } from '../data/about-content'

/** Section 1 of Figma node 134:1850: heading, intro and four arched portraits. */
export function AboutHero() {
  const { t } = useTranslation('common')

  return (
    <section
      aria-labelledby="about-intro-heading"
      className="mx-auto mt-[22px] w-full max-w-[1201.75px] px-4 pt-[8px] sm:px-6 xl:px-0"
    >
      <div className="grid items-center gap-10 xl:grid-cols-[minmax(0,495px)_minmax(0,662.75px)] xl:gap-[44px]">
        <div className="flex flex-col items-start gap-10">
          <div className="flex w-full flex-col  items-start gap-3">
            <h1
              className="text-[40px] font-bold leading-[60px] tracking-[-1.5px] text-brand max-sm:text-[32px] max-sm:leading-[44px]"
              id="about-intro-heading"
            >
              {t('about.figma.hero.title')}
            </h1>
            <div
              aria-hidden="true"
              className="flex h-4 w-full items-center justify-start gap-[5.1px]"
            >
              <span className="h-[2.5px] w-16 rounded-full bg-mint-light" />
              <img
                alt=""
                className="rotate-45"
                height={14}
                src={aboutAssets.diamondSmall}
                width={14}
              />
              <img
                alt=""
                className="-mx-[2.2px] rotate-45"
                height={16}
                src={aboutAssets.diamondLarge}
                width={16}
              />
              <img
                alt=""
                className="rotate-45"
                height={14}
                src={aboutAssets.diamondSmall}
                width={14}
              />
              <span className="h-[2.5px] w-16 rounded-full bg-mint-light" />
            </div>
          </div>

          <p className="w-full text-justify text-[20px] font-normal leading-[28px] text-about-body max-sm:text-[18px]">
            <span className="block">{t('about.figma.hero.intro1')}</span>
            <span className="block">{ t('about.figma.hero.intro2')}</span>
            <span className="block">{ t('about.figma.hero.intro3')}</span>
          </p>
        </div>

        <div className="flex w-full flex-wrap items-end justify-center gap-[14px] sm:justify-start">
          {heroPerformers.map((performer) => (
            <div
              className="relative flex w-[42%] shrink-0 items-end justify-center sm:w-[calc((100%-42px)/4)]"
              key={performer.id}
              style={{
                height: performer.wrapperHeight,
                paddingBottom: performer.wrapperPaddingBottom,
              }}
            >
              <div className="h-full w-full overflow-hidden rounded-t-full  rounded-b-[20px] border-[3px] border-white p-[3px] shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)]">
                <div className="relative h-full w-full overflow-hidden   rounded-t-full">
                  <img
                    alt={t(performer.altKey)}
                    className="absolute top-0 h-full max-w-none rounded-t-full "
                    src={performer.src}
                    style={{ width: performer.cropWidth, left: performer.cropLeft }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        
      </div>
    </section>
  )
}
