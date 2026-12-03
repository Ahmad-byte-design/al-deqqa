import { type QueryClient } from '@tanstack/react-query'
import { createRootRouteWithContext, Outlet } from '@tanstack/react-router'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import type { useAuthStore } from '@/stores/auth-store'
import { Toaster } from '@/components/ui/sonner'
import { NavigationProgress } from '@/components/navigation-progress'
import { RootSpinner } from '@/components/root-spinner'
import { GeneralError } from '@/features/errors/general-error'
import { NotFoundError } from '@/features/errors/not-found-error'
import { bootstrapAuth } from '@/features/auth/bootstrap'

interface RouterContext {
  queryClient: QueryClient
  authStore: typeof useAuthStore
}

export const Route = createRootRouteWithContext<RouterContext>()({
  beforeLoad: async () => {
    // Bootstrap authentication state before any route loads
    await bootstrapAuth()
  },
  component: () => {
    return (
      <>
        <NavigationProgress />
        <Outlet />
        <Toaster duration={5000} />
        {import.meta.env.MODE === 'development' && (
          <>
            <ReactQueryDevtools buttonPosition='bottom-left' />
            <TanStackRouterDevtools position='bottom-right' />
          </>
        )}
      </>
    )
  },
  pendingComponent: RootSpinner,
  notFoundComponent: NotFoundError,
  errorComponent: GeneralError,
})
