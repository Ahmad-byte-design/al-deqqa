import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { moments } from '../../data/home-content'
import { SectionHeading } from '../shared/section-heading'

const smoothEase: [number, number, number, number] = [0.22, 1, 0.36, 1]

export function MomentsGallery() {
  const { t } = useTranslation('common')

  return (
    <section
      aria-labelledby="home-moments-title"
      className="mx-auto w-full max-w-[1220px] px-4 pt-20 sm:px-6  "
    >
      <SectionHeading id="home-moments-title">{t('home.gallery.title')}</SectionHeading>

      <div className="relative isolate">
        <img
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-8 -z-[1] block h-auto w-full"
          src="/images/home/gallery/wave-top.svg"
        />
        <ul
          aria-label={t('home.moments.label')}
          className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5"
        >
          {moments.map((moment, index) => (
            <li key={moment.id}>
              <figure className="flex flex-col items-center gap-3">
                <div className="relative aspect-[207/283] w-full">
                  <motion.img
                    alt={t(moment.altKey)}
                    className="absolute inset-0 -z-10 size-full rounded-[3px] object-cover"
                    height={moment.height}
                    initial={{ scale: 0 }}
                    src={moment.src}
                    transition={{ duration: 0.85, ease: smoothEase, times: [0, 0.6, 1] }}
                    viewport={{ amount: 0.35, once: false }}
                    whileInView={{
                      scale: [0, 1.1, 1],
                      transition: {
                        delay: index * 0.05,
                        duration: 0.85,
                        ease: smoothEase,
                        times: [0, 0.6, 1],
                      },
                    }}
                    width={moment.width}
                  />
                </div>
                <figcaption className="relative z-0 text-center text-base text-brand sm:text-lg">
                  {t(moment.captionKey)}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <img
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[10px] -z-[1] block h-auto w-full"
          src="/images/home/gallery/wave-bottom.svg"
        />
      </div>
      
    </section>
  )
}
