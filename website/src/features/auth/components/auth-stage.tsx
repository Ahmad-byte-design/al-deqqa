import type { CSSProperties, ReactNode } from 'react'
import { useAuthFrameScale } from '../hooks/use-auth-frame-scale'

interface AuthStageProps {
  children: ReactNode
}

/**
 * Shared auth canvas. The Figma frame is laid out at its original size and
 * scaled as a whole on wide screens, so every element keeps its design
 * proportions and stays inside a viewport of at least one screen height.
 */
export function AuthStage({ children }: AuthStageProps) {
  const scale = useAuthFrameScale()

  return (
    <section
      className="relative -m-6 min-h-screen w-[calc(100%+3rem)] overflow-hidden bg-register-canvas xl:flex xl:items-center xl:justify-center"
      style={{ '--auth-frame-scale': scale } as CSSProperties}
    >
      <div className="relative mx-auto flex min-h-screen w-full max-w-[1440px] flex-col xl:block xl:h-[calc(1056px*var(--auth-frame-scale))] xl:max-w-none xl:w-[calc(1440px*var(--auth-frame-scale))]">
        <div className="contents xl:absolute xl:inset-0 xl:block xl:h-[1056px] xl:w-[1440px] xl:origin-top-left xl:scale-[var(--auth-frame-scale)]">
          {children}
        </div>
      </div>
    </section>
  )
}
