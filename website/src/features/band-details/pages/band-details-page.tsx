import { useParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import { Reveal } from '@/shared/components/motion'
import { NotFoundPage } from '@/shared/components/feedback/not-found-page'
import { getBandCustomizeRoute } from '@/app/router/routes'
import { getBandDetail } from '../data/band-details-content'
import { BandBookingSection } from '../components/band-booking-section'
import { BandExperiencesSection } from '../components/band-experiences-section'
import { BandHero } from '../components/band-hero'
import { BandNextCta } from '../components/band-next-cta'
import { BandReviewsSection } from '../components/band-reviews-section'
import { BandStepper } from '../components/band-stepper'

export function BandDetailsPage() {
  const { bandId } = useParams<{ bandId: string }>()
  const { t } = useTranslation('common')
  const detail = getBandDetail(bandId)

  if (!detail) {
    return <NotFoundPage />
  }

  return (
    <div className="min-h-full bg-[#F4F6F6]" dir="rtl">
      <div className="mx-auto w-full max-w-[1440px] px-4 pb-16 sm:px-6 lg:px-8 xl:px-[105px]">
        <Reveal className="pt-10 sm:pt-14" distance={16}>
          <BandStepper currentStep="preview" />
        </Reveal>

        <Reveal className="mt-10 sm:mt-12" distance={24}>
          <BandHero detail={detail} />
        </Reveal>

        <Reveal className="mt-14 sm:mt-20" distance={24}>
          <BandExperiencesSection detail={detail} />
        </Reveal>

        <Reveal className="mt-14 sm:mt-20" distance={24}>
          <BandBookingSection detail={detail} />
        </Reveal>

        <Reveal className="mt-14 sm:mt-20" distance={24}>
          <BandReviewsSection detail={detail} />
        </Reveal>

        <Reveal className="mt-10 sm:mt-14" distance={16}>
          <BandNextCta label={t('bandDetails.next')} to={getBandCustomizeRoute(detail.id)} />
        </Reveal>
      </div>
    </div>
  )
}
