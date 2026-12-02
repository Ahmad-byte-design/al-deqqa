import { Reveal } from '@/shared/components/motion'
import { AboutBanner } from '../components/about-banner'
import { AboutCards } from '../components/about-cards'
import { AboutDivider } from '../components/about-divider'
import { AboutHero } from '../components/about-hero'
import { AboutStory } from '../components/about-story'

/** About Us page matching Figma frame 134:1850. */
export function AboutPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-cream pb-[53px]">
      <Reveal distance={18}>
        <AboutHero />
      </Reveal>
      <Reveal distance={22}>
        <AboutDivider className="mt-[26px] lg:relative lg:end-[11px]" />
      </Reveal>
      <Reveal distance={28}>
        <AboutStory className="mt-[70px] lg:relative lg:end-[17px]" />
      </Reveal>
      <Reveal distance={28}>
        <AboutCards className="mt-[70px]" />
      </Reveal>
      <Reveal distance={22}>
        <AboutDivider className="mt-[18px] lg:relative lg:end-[26px]" />
      </Reveal>
      <Reveal distance={24}>
        <AboutBanner className="mt-[70px]" />
      </Reveal>
    </div>
  )
}
