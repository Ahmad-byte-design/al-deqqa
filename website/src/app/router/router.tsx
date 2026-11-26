import { createBrowserRouter } from 'react-router'
import { AuthLayout, PublicLayout } from '@/app/layouts'
import { ProtectedRoute } from '@/app/guards'
import { AboutPage } from '@/features/about/pages/about-page'
import { LoginPage } from '@/features/auth/pages/login-page'
import { RegisterPage } from '@/features/auth/pages/register-page'
import { ContactPage } from '@/features/contact/pages/contact-page'
import { EventDesignPage } from '@/features/events/pages/event-design-page'
import { HomePage } from '@/features/home/pages/home-page'
import { JoinPage } from '@/features/join/pages/join-page'
import { PackagesPage } from '@/features/packages/pages/packages-page'
import { ProfilePage } from '@/features/profile/pages/profile-page'
import { ReservationsPage } from '@/features/reservations/pages/reservations-page'
import { NotFoundPage } from '@/shared/components/feedback'

export const router = createBrowserRouter([
  {
    // Public routes. Paths match PUBLIC_ROUTES in ./routes.ts.
    element: <PublicLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'packages', element: <PackagesPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'events/new', element: <EventDesignPage /> },
      { path: 'join', element: <JoinPage /> },
      {
        path: 'reservations',
        element: <ProtectedRoute />,
        children: [{ index: true, element: <ReservationsPage /> }],
      },
      {
        path: 'profile',
        element: <ProtectedRoute />,
        children: [{ index: true, element: <ProfilePage /> }],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  {
    // Authentication routes. No backend flow is implemented yet.
    path: 'auth',
    element: <AuthLayout />,
    children: [
      { path: 'login', element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
    ],
  },
])
