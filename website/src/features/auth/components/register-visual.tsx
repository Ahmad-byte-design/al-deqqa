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
        <div className="relative h-44 w-full overflow-hidden xl:h-[1064px] xl:overflow-visible">
          <AppImage
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-[center_38%] xl:inset-auto xl:left-0 xl:top-0 xl:h-[826px] xl:w-[484px] xl:max-w-none"
            height={1518}
            loading="eager"
            src={REGISTER_ASSETS.hero}
            width={888}
          />
          <AppImage
            alt=""
            className="absolute left-0 top-[845px] hidden w-[657px] max-w-none xl:block"
            height={219}
            loading="eager"
            src={REGISTER_ASSETS.ribbons}
            width={657}
          />
        </div>
      </Reveal>
    </aside>
  )
}
