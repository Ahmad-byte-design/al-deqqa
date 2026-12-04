import type { ReactNode } from 'react'

interface AuthStageProps {
  children: ReactNode
}

/** Full-width auth canvas that fills the viewport without page scroll. */
export function AuthStage({ children }: AuthStageProps) {
  return (
    <section className="relative -m-6 flex min-h-svh w-[calc(100%+3rem)] flex-col overflow-hidden bg-register-canvas xl:h-screen xl:min-h-0 xl:flex-row rtl:xl:flex-row-reverse">
      {children}
    </section>
  )
}
