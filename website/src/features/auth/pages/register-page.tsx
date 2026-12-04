import { AppImage } from '@/shared/components/app-image'
import { AuthStage } from '../components/auth-stage'
import { RegisterForm } from '../components/register-form'
import { RegisterVisual } from '../components/register-visual'
import { REGISTER_ASSETS } from '../data/register-content'

export function RegisterPage() {
  return (
    <AuthStage>
      <RegisterVisual className="hidden w-full shrink-0 xl:block xl:h-full xl:w-[665px]" />

      <div className="relative z-10 flex w-full min-w-0 flex-1 items-center justify-center xl:h-full xl:px-8">
        <RegisterForm />
      </div>

      <AppImage
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 z-20 hidden w-[131px] xl:block"
        height={191}
        loading="lazy"
        src={REGISTER_ASSETS.topDecoration}
        width={131}
      />
      <AppImage
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-[42px] top-[880px] z-20 hidden w-[120px] rotate-[12.46deg] xl:block"
        height={142}
        loading="lazy"
        src={REGISTER_ASSETS.plantDecoration}
        width={120}
      />
    </AuthStage>
  )
}
