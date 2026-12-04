import { useSearchParams } from 'react-router'
import { AppImage } from '@/shared/components/app-image'
import { AuthStage } from '../components/auth-stage'
import { LoginForm } from '../components/login'
import { LoginVisual } from '../components/login-visual'
import { LOGIN_ASSETS } from '../data/login-content'

export function LoginPage() {
  const [searchParams] = useSearchParams()
  const returnTo = searchParams.get('returnTo')

  return (
    <AuthStage>
      <LoginVisual className="hidden w-full shrink-0 xl:block xl:h-full xl:w-[665px]" />

      <div className="relative z-10 flex w-full min-w-0 flex-1 items-center justify-center xl:h-full xl:px-8">
        <LoginForm returnTo={returnTo} />
      </div>

      <AppImage
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 z-20 hidden w-[131px] xl:block"
        height={191}
        loading="lazy"
        src={LOGIN_ASSETS.topDecoration}
        width={131}
      />
    </AuthStage>
  )
}
