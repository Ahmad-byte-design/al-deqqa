import { MotionConfig } from 'motion/react'
import type { PropsWithChildren } from 'react'
import { AuthBootstrap } from '@/features/auth/hooks/use-auth-bootstrap'
import { I18nProvider } from './i18n-provider'
import { QueryProvider } from './query-provider'
import { ThemeProvider } from './theme-provider'

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <I18nProvider>
      <ThemeProvider>
        <AuthBootstrap />
        <MotionConfig reducedMotion="user">
          <QueryProvider>{children}</QueryProvider>
        </MotionConfig>
      </ThemeProvider>
    </I18nProvider>
  )
}
