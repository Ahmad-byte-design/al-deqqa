import { Reveal } from '@/shared/components/motion'
import { AppImage } from '@/shared/components/app-image'
import { LOGIN_ASSETS } from '../data/login-content'

interface LoginVisualProps {
  className?: string
}

/** Decorative drum artwork from frame 318:609; hidden from assistive technology. */
export function LoginVisual({ className = '' }: LoginVisualProps) {
  return (
    <aside aria-hidden="true" className={`relative ${className}`.trim()}>
      <Reveal className="h-full" distance={12} duration={0.85} scaleFrom={0.94}>
        <div className="relative h-[123px] w-full overflow-hidden sm:h-[146px] xl:h-[745px] xl:overflow-visible">
          <AppImage
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-[center_38%] xl:inset-auto xl:left-0 xl:top-0 xl:h-[578px] xl:w-[339px] xl:max-w-none"
            height={1063}
            loading="eager"
            src={LOGIN_ASSETS.hero}
            width={622}
          />
          <AppImage
            alt=""
            className="absolute left-0 top-[592px] hidden w-[460px] max-w-none xl:block"
            height={153}
            loading="eager"
            src={LOGIN_ASSETS.ribbons}
            width={460}
          />
        </div>
      </Reveal>
    </aside>
  )
}
