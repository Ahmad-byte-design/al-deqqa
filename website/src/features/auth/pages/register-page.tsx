import { AppImage } from '@/shared/components/app-image'
import { AuthStage } from '../components/auth-stage'
import { RegisterForm } from '../components/register-form'
import { RegisterVisual } from '../components/register-visual'
import { REGISTER_ASSETS } from '../data/register-content'

export function RegisterPage() {
  return (
    <AuthStage>
      <RegisterVisual className="hidden w-full shrink-0 xl:block xl:h-full xl:w-[466px]" />

      <div className="relative z-10 flex w-full min-w-0 flex-1 items-center justify-center xl:h-full xl:px-6">
        <RegisterForm />
      </div>

      <AppImage
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 z-20 hidden w-[92px] xl:block"
        height={134}
        loading="lazy"
        src={REGISTER_ASSETS.topDecoration}
        width={92}
      />
      <AppImage
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-[29px] top-[616px] z-20 hidden w-[84px] rotate-[12.46deg] xl:block"
        height={99}
        loading="lazy"
        src={REGISTER_ASSETS.plantDecoration}
        width={84}
      />
    </AuthStage>
  )
}
