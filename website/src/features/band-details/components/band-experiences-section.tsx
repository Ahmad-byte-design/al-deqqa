import { useTranslation } from 'react-i18next'
import type { BandDetail, BandDetailExperience } from '../types/band-details.types'

interface BandExperiencesSectionProps {
  detail: BandDetail
}

function ExperienceIcon({ icon }: { icon: BandDetailExperience['icon'] }) {
  const common = 'size-[26px]'
  if (icon === 'arada') {
    return (
      <svg aria-hidden="true" className={common} fill="none" viewBox="0 0 26 26">
        <path
          d="M5.417 5.417v8.125M5.417 5.417h15.166M5.417 5.417V3.25M20.583 5.417v8.125M5.417 13.542A4.333 4.333 0 0 0 9.75 17.875h6.5a4.333 4.333 0 0 0 4.333-4.333M5.417 13.542H20.583"
          stroke="#0C726F"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.95"
        />
      </svg>
    )
  }
  if (icon === 'zaffa') {
    return (
      <svg aria-hidden="true" className={common} fill="none" viewBox="0 0 26 26">
        <path
          d="M13 3.25v13M13 3.25 8.667 7.583M13 3.25l4.333 4.333M4.333 19.5v-2.167A2.167 2.167 0 0 1 6.5 15.167h3.25M21.667 19.5v-2.167a2.167 2.167 0 0 0-2.167-2.166h-3.25M16.25 17.333l2.167 2.167 3.25-3.25"
          stroke="#4E7C92"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.95"
        />
      </svg>
    )
  }
  return (
    <svg aria-hidden="true" className={common} fill="none" viewBox="0 0 26 26">
      <path
        d="M4.333 20.583v-3.25a4.333 4.333 0 0 1 4.334-4.333h.866A4.333 4.333 0 0 1 13.867 17.333v3.25M8.667 9.75a3.25 3.25 0 1 0 0-6.5 3.25 3.25 0 0 0 0 6.5Z"
        stroke="#B87810"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.95"
      />
      <path
        d="M18.417 10.833 20.583 13l3.25-3.25"
        stroke="#B87810"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.95"
      />
    </svg>
  )
}

const iconStyles: Record<BandDetailExperience['icon'], string> = {
  arada: 'bg-[#D9EDEC]',
  zaffa: 'bg-[#DCE7EC]',
  dabke: 'bg-[#F9E8C8]',
}

export function BandExperiencesSection({ detail }: BandExperiencesSectionProps) {
  const { t } = useTranslation('common')

  return (
    <section aria-labelledby="band-experiences-title" className="mx-auto max-w-[1231px]">
      <div className="flex flex-col items-start gap-3 text-start">
        <p className="text-[15px] font-medium text-[#1AA7A1]">
          {t('bandDetails.experiencesEyebrow')}
        </p>
        <h2
          className="text-[clamp(1.75rem,3vw,2.25rem)] font-medium leading-tight text-[#18343E]"
          id="band-experiences-title"
        >
          {t('bandDetails.experiencesTitle')}{' '}
          <span className="text-[#1AA7A1]">{t('bandDetails.experiencesTitleEmphasis')}</span>
        </h2>
      </div>

      <div className="mt-8 space-y-6 sm:mt-10 sm:space-y-8">
        {detail.experiences.map((experience) => (
          <article
            className="grid items-center gap-4 border-b border-[#DDE6E9] pb-6 last:border-b-0 last:pb-0 sm:grid-cols-[auto_auto_minmax(0,1fr)_auto_auto] sm:gap-5"
            key={experience.id}
          >
            <span className="hidden justify-self-start text-sm text-[#8A989E] sm:block">
              {experience.number}
            </span>
            <span
              className={`flex size-[54px] items-center justify-center rounded-[27px_27px_8px_27px] ${iconStyles[experience.icon]}`}
            >
              <ExperienceIcon icon={experience.icon} />
            </span>

            <div className="min-w-0 text-start">
              <h3 className="text-[22px] font-medium leading-6 text-[#18343E]">
                {t(experience.titleKey)}
              </h3>
              <p className="mt-2 text-[15px] font-light leading-6 text-[#797C7D]">
                {t(experience.descriptionKey)}
              </p>
            </div>

            <span className="inline-flex w-fit justify-self-end rounded-full border border-[#CFD9DC] px-3 py-2 text-[10px] text-[#353535]">
              {t(experience.tagKey)}
            </span>

            <span
              aria-hidden="true"
              className="hidden size-5 items-center justify-center text-[#4E7C92] sm:inline-flex"
            >
              <svg fill="none" height="20" viewBox="0 0 20 20" width="20">
                <path
                  d="M12.5 4.167 6.667 10l5.833 5.833"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                />
              </svg>
            </span>
          </article>
        ))}
      </div>
    </section>
  )
}
