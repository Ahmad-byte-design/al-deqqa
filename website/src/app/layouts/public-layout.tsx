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
        className={`flex-1 bg-[#F4F6F6]${isHome ? '' : ' pt-[86px] lg:pt-[82px]'}`}
        id="main-content"
      >
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <div className="absolute -right-20 -top-16 h-[290px] w-[290px] rounded-full border-[30px] border-[#2BBDB8]/20" />
          <div className="absolute right-24 top-44 h-[290px] w-[290px] rounded-full border-[30px] border-[#2BBDB8]/20" />
          <div className="absolute -bottom-20 -left-16 h-[290px] w-[290px] rounded-full border-[30px] border-[#2BBDB8]/20" />
        </div>

        <div className="relative z-10">
          <PageTransition>{outlet}</PageTransition>
        </div>
      </main>
      <PublicFooter />
    </div>
  )
}
