/* eslint-disable react-refresh/only-export-components -- route config owns its lazy page components */
import { lazy } from 'react'
import { createBrowserRouter } from 'react-router'
import { AuthLayout, PublicLayout } from '@/app/layouts'
import { ProtectedRoute } from '@/app/guards'

const AboutPage = lazy(() =>
  import('@/features/about/pages/about-page').then((module) => ({
    default: module.AboutPage,
  })),
)
const LoginPage = lazy(() =>
  import('@/features/auth/pages/login-page').then((module) => ({
    default: module.LoginPage,
  })),
)
const RegisterPage = lazy(() =>
  import('@/features/auth/pages/register-page').then((module) => ({
    default: module.RegisterPage,
  })),
)
const ContactPage = lazy(() =>
  import('@/features/contact/pages/contact-page').then((module) => ({
    default: module.ContactPage,
  })),
)
const HomePage = lazy(() =>
  import('@/features/home/pages/home-page').then((module) => ({
    default: module.HomePage,
  })),
)
const JoinPage = lazy(() =>
  import('@/features/join/pages/join-page').then((module) => ({
    default: module.JoinPage,
  })),
)
const PackagesPage = lazy(() =>
  import('@/features/packages/pages/packages-page').then((module) => ({
    default: module.PackagesPage,
  })),
)
const BandDetailsPage = lazy(() =>
  import('@/features/band-details/pages/band-details-page').then((module) => ({
    default: module.BandDetailsPage,
  })),
)
const BandCustomizePage = lazy(() =>
  import('@/features/band-details/pages/band-customize-page').then((module) => ({
    default: module.BandCustomizePage,
  })),
)
const BandOccasionPage = lazy(() =>
  import('@/features/band-details/pages/band-occasion-page').then((module) => ({
    default: module.BandOccasionPage,
  })),
)
const BandSuccessPage = lazy(() =>
  import('@/features/band-details/pages/band-success-page').then((module) => ({
    default: module.BandSuccessPage,
  })),
)
const ProfilePage = lazy(() =>
  import('@/features/profile/pages/profile-page').then((module) => ({
    default: module.ProfilePage,
  })),
)
const FavoritesPage = lazy(() =>
  import('@/features/favorites/pages/favorites-page').then((module) => ({
    default: module.FavoritesPage,
  })),
)
const NotificationsPage = lazy(() =>
  import('@/features/notifications/pages/notifications-page').then((module) => ({
    default: module.NotificationsPage,
  })),
)
const ReservationsPage = lazy(() =>
  import('@/features/reservations/pages/reservations-page').then((module) => ({
    default: module.ReservationsPage,
  })),
)
const ReservationPaymentPage = lazy(() =>
  import('@/features/reservations/pages/reservation-payment-page').then(
    (module) => ({
      default: module.ReservationPaymentPage,
    }),
  ),
)
const ReservationPaymentSuccessPage = lazy(() =>
  import('@/features/reservations/pages/reservation-payment-success-page').then(
    (module) => ({
      default: module.ReservationPaymentSuccessPage,
    }),
  ),
)
const EventDesignPage = lazy(() =>
  import('@/features/events/pages/event-design-page').then((module) => ({
    default: module.EventDesignPage,
  })),
)
const EventDesignSuccessPage = lazy(() =>
  import('@/features/events/pages/event-design-success-page').then((module) => ({
    default: module.EventDesignSuccessPage,
  })),
)
const NotFoundPage = lazy(() =>
  import('@/shared/components/feedback/not-found-page').then((module) => ({
    default: module.NotFoundPage,
  })),
)

export const router = createBrowserRouter([
  {
    // Public routes. Paths match PUBLIC_ROUTES in ./routes.ts.
    element: <PublicLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'packages', element: <PackagesPage /> },
      { path: 'packages/:bandId', element: <BandDetailsPage /> },
      { path: 'packages/:bandId/customize', element: <BandCustomizePage /> },
      { path: 'packages/:bandId/occasion', element: <BandOccasionPage /> },
      { path: 'packages/:bandId/success', element: <BandSuccessPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'events/new', element: <EventDesignPage /> },
      { path: 'events/new/success', element: <EventDesignSuccessPage /> },
      { path: 'join', element: <JoinPage /> },
      {
        path: 'reservations',
        element: <ProtectedRoute />,
        children: [
          { index: true, element: <ReservationsPage /> },
          {
            path: ':bookingId/payment',
            element: <ReservationPaymentPage />,
          },
          {
            path: ':bookingId/payment/success',
            element: <ReservationPaymentSuccessPage />,
          },
        ],
      },
      {
        path: 'profile',
        element: <ProtectedRoute />,
        children: [{ index: true, element: <ProfilePage /> }],
      },
      {
        path: 'favorites',
        element: <ProtectedRoute />,
        children: [{ index: true, element: <FavoritesPage /> }],
      },
      {
        path: 'notifications',
        element: <ProtectedRoute />,
        children: [{ index: true, element: <NotificationsPage /> }],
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
