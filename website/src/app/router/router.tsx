import { createBrowserRouter } from 'react-router'
import { AuthLayout, DashboardLayout, PublicLayout } from '@/app/layouts'
import { ProtectedRoute } from '@/app/guards'
import { DashboardPage } from '@/features/admin/pages/dashboard-page'
import { LoginPage } from '@/features/auth/pages/login-page'
import { RegisterPage } from '@/features/auth/pages/register-page'
import { BandsPage } from '@/features/bands'
import { DiscoverPage } from '@/features/discovery/pages/discover-page'
import { HomePage } from '@/features/discovery/pages/home-page'
import { NotFoundPage } from '@/shared/components/feedback'

export const router = createBrowserRouter([
  {
    // Public routes
    element: <PublicLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'discover', element: <DiscoverPage /> },
      { path: 'bands', element: <BandsPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  {
    // Authentication routes
    path: 'auth',
    element: <AuthLayout />,
    children: [
      { path: 'login', element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
    ],
  },
  {
    // Dashboard routes (protected)
    path: 'dashboard',
    element: <ProtectedRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [{ index: true, element: <DashboardPage /> }],
      },
    ],
  },
])
