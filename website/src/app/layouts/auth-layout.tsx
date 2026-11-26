import { Outlet } from 'react-router'
import { appMainClass, appShellClass } from '@/shared/styles/classes'

export function AuthLayout() {
  return (
    <div className={appShellClass}>
      <main className={appMainClass}>
        <Outlet />
      </main>
    </div>
  )
}
