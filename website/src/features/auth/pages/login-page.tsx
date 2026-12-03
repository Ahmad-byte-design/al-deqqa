import { useSearchParams } from 'react-router'
import { isSafeReturnTo } from '@/app/router/routes'
import { AppImage } from '@/shared/components/app-image'
import { LoginForm } from '../components/login-form'
import { LoginVisual } from '../components/login-visual'
import { LOGIN_ASSETS } from '../data/login-content'

export function LoginPage() {
  const [searchParams] = useSearchParams()
  const returnTo = searchParams.get('returnTo')

  return (
    <section className="relative -m-6 min-h-[calc(100%+3rem)] w-[calc(100%+3rem)] overflow-hidden bg-register-canvas">
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col xl:block xl:h-[1056px]">
        <div className="relative z-10 order-2 w-full xl:absolute xl:left-[579px] xl:top-[59px] xl:w-[707px]">
          <LoginForm hasSafeReturnTo={isSafeReturnTo(returnTo)} />
        </div>

        <LoginVisual className="order-first w-full xl:absolute xl:left-[-4px] xl:top-[-8px] xl:w-[665px]" />

        <AppImage
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 z-20 hidden w-[131px] xl:block"
          height={191}
          loading="lazy"
          src={LOGIN_ASSETS.topDecoration}
          width={131}
        />
        <AppImage
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-[42px] top-[880px] z-20 hidden w-[120px] rotate-[12.46deg] xl:block"
          height={142}
          loading="lazy"
          src={LOGIN_ASSETS.cornerDecoration}
          width={120}
        />
      </div>
    </section>
  )
}
