import { useOutlet } from 'react-router'
import { PageTransition } from '@/shared/components/motion'
import { appMainClass, appShellClass } from '@/shared/styles/classes'

export function AuthLayout() {
  const outlet = useOutlet()

  return (
    <div className={appShellClass}>
      <main className={appMainClass}>
        <PageTransition compact>{outlet}</PageTransition>
      </main>
    </div>
  )
}
