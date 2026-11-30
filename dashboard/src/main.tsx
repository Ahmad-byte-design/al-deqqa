import { StrictMode, useEffect, useState } from 'react'
import ReactDOM from 'react-dom/client'
import { AxiosError } from 'axios'
import {
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import { RouterProvider, createRouter } from '@tanstack/react-router'
import { toast } from 'sonner'
import { useAuthStore } from '@/stores/auth-store'
import { setUnauthorizedHandler, getErrorMessage } from '@/lib/api'
import { handleServerError } from '@/lib/handle-server-error'
import { refresh, getMe } from '@/features/auth/api/auth.api'
import { sanitizeRedirect } from '@/lib/sanitize-redirect'
import { DirectionProvider } from './context/direction-provider'
import { FontProvider } from './context/font-provider'
import { ThemeProvider } from './context/theme-provider'
// Generated Routes
import { routeTree } from './routeTree.gen'
// Styles
import './styles/index.css'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => {
        if (failureCount > 3) return false

        return !(
          error instanceof AxiosError &&
          [401, 403].includes(error.response?.status ?? 0)
        )
      },
      refetchOnWindowFocus: import.meta.env.PROD,
      staleTime: 10 * 1000,
    },
    mutations: {
      onError: (error) => {
        handleServerError(error)
      },
    },
  },
  queryCache: new QueryCache({
    onError: (error) => {
      if (error instanceof AxiosError) {
        if (error.response?.status === 403) {
          toast.error('ليس لديك صلاحية لتنفيذ هذا الإجراء')
        }
      }
    },
  }),
})

// Create a new router instance
const router = createRouter({
  routeTree,
  context: { queryClient, authStore: useAuthStore },
  defaultPreload: 'intent',
  defaultPreloadStaleTime: 0,
})

// Register the router instance for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

// Set up unauthorized handler for the API client
setUnauthorizedHandler(() => {
  const currentPath = window.location.pathname + window.location.search
  toast.error('انتهت الجلسة، الرجاء تسجيل الدخول مجددًا')
  router.navigate({
    to: '/sign-in',
    search: { redirect: sanitizeRedirect(currentPath) },
  })
})

// Bootstrap component: handles initial auth state
function AppBootstrap({ children }: { children: React.ReactNode }) {
  const [isBootstrapping, setIsBootstrapping] = useState(true)
  const { refreshToken, setSession, setStatus, reset } = useAuthStore()

  useEffect(() => {
    async function bootstrap() {
      if (!refreshToken) {
        setStatus('unauthenticated')
        setIsBootstrapping(false)
        return
      }

      try {
        setStatus('loading')

        // Refresh tokens
        const tokens = await refresh(refreshToken)
        
        // Get user info
        const user = await getMe()

        // Admin-only check
        if (user.role !== 'admin') {
          reset()
          toast.error('هذا الحساب لا يملك صلاحية الوصول إلى لوحة التحكم')
          setIsBootstrapping(false)
          return
        }

        setSession({ ...tokens, user })
      } catch (error) {
        const message = getErrorMessage(error)
        // eslint-disable-next-line no-console
        console.warn('Bootstrap failed:', message)
        reset()
      } finally {
        setIsBootstrapping(false)
      }
    }

    bootstrap()
  }, []) // Run once on mount

  if (isBootstrapping) {
    return (
      <div className='flex min-h-screen items-center justify-center'>
        <div className='animate-spin rounded-full size-8 border-b-2 border-primary' />
      </div>
    )
  }

  return <>{children}</>
}

// Render the app
const rootElement = document.getElementById('root')!
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)
  root.render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <FontProvider>
            <DirectionProvider>
              <AppBootstrap>
                <RouterProvider router={router} />
              </AppBootstrap>
            </DirectionProvider>
          </FontProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </StrictMode>
  )
}
