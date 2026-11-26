import { AssistanceCTASection } from '../components/assistance/assistance-cta-section'
import { BenefitsStrip } from '../components/benefits/benefits-strip'
import { WeddingMomentsSection } from '../components/gallery/wedding-moments-section'
import { HeroSection } from '../components/hero/hero-section'
import { StartingOptionsSection } from '../components/options/starting-options-section'

export function HomePage() {
  return (
    <>
      <HeroSection />
      <BenefitsStrip />
      <StartingOptionsSection />
      <AssistanceCTASection />
      <WeddingMomentsSection />
    </>
  )
}
