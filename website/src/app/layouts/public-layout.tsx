import { useLocation, useOutlet } from 'react-router'
import { PUBLIC_ROUTES } from '@/app/router/routes'
import { PageTransition } from '@/shared/components/motion'
import { PublicFooter } from './public/public-footer'
import { PublicHeader } from './public/public-header'

export function PublicLayout() {
  const outlet = useOutlet()
  const { pathname } = useLocation()
  const isHome = pathname === PUBLIC_ROUTES.home

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <a
        className="fixed start-4 top-[-4rem] z-50 inline-flex min-h-11 items-center rounded-md bg-brand px-4 text-button-on-dark focus:top-4"
        href="#main-content"
      >
        تخطَّ إلى المحتوى الرئيسي
      </a>
      <PublicHeader />
      <main
        className={`flex-1${isHome ? '' : ' pt-[86px] lg:pt-[82px]'}`}
        id="main-content"
      >
        <PageTransition>{outlet}</PageTransition>
      </main>
      <PublicFooter />
    </div>
  )
}
