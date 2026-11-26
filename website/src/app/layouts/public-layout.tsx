import { Outlet } from 'react-router'
import { PublicFooter } from './public/public-footer'
import { PublicHeader } from './public/public-header'

export function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        className="fixed start-4 top-[-4rem] z-50 rounded-md bg-primary px-4 py-2 text-primary-contrast focus:top-4"
        href="#main-content"
      >
        تخطَّ إلى المحتوى الرئيسي
      </a>
      <PublicHeader />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <PublicFooter />
    </div>
  )
}
