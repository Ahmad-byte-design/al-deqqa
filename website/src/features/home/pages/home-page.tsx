import { Reveal } from '@/shared/components/motion'
import { AssistanceBanner } from '../components/assistance/assistance-banner'
import { PopularBandsSection } from '../components/bands/popular-bands-section'
import { BookingStepsSection } from '../components/booking/booking-steps-section'
import { MomentsGallery } from '../components/gallery/moments-gallery'
import { HomeHero } from '../components/hero/home-hero'
import { StartHereSection } from '../components/options/start-here-section'
import { StatsCard } from '../components/stats/stats-card'

/** Landing content only; header and footer come from the shared public layout. */
export function HomePage() {
  return (
    <div className="min-h-screen bg-[#f4f6f6]">
      <Reveal distance={18} duration={0.7}>
        <HomeHero />
      </Reveal>
      <Reveal distance={24}>
        <StatsCard />
      </Reveal>
      <Reveal distance={30}>
        <MomentsGallery />
      </Reveal>
      <Reveal distance={30}>
        <PopularBandsSection />
      </Reveal>
      <Reveal distance={26}>
        <StartHereSection />
      </Reveal>
      <Reveal distance={22}>
        <AssistanceBanner />
      </Reveal>
      <Reveal distance={22}>
        <BookingStepsSection />
      </Reveal>
    </div>
  )
}
