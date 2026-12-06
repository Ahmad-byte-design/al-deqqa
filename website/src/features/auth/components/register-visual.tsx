import { Reveal } from '@/shared/components/motion'
import { AppImage } from '@/shared/components/app-image'
import { REGISTER_ASSETS } from '../data/register-content'

interface RegisterVisualProps {
  className?: string
}

/** Decorative drum artwork from frame 317:2097; hidden from assistive technology. */
export function RegisterVisual({ className = '' }: RegisterVisualProps) {
  return (
    <aside aria-hidden="true" className={`relative ${className}`.trim()}>
      <Reveal className="h-full" distance={12} duration={0.85} scaleFrom={0.94}>
        <div className="relative h-[123px] w-full overflow-hidden xl:h-[745px] xl:overflow-visible">
          <AppImage
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-[center_38%] xl:inset-auto xl:left-0 xl:top-0 xl:h-[578px] xl:w-[339px] xl:max-w-none"
            height={1063}
            loading="eager"
            src={REGISTER_ASSETS.hero}
            width={622}
          />
          <AppImage
            alt=""
            className="absolute left-0 top-[592px] hidden w-[460px] max-w-none xl:block"
            height={153}
            loading="eager"
            src={REGISTER_ASSETS.ribbons}
            width={460}
          />
        </div>
      </Reveal>
    </aside>
  )
}
