import { createFileRoute, redirect } from '@tanstack/react-router'
import { AuthenticatedLayout } from '@/components/layout/authenticated-layout'

export const Route = createFileRoute('/_authenticated')({
  beforeLoad: ({ context, location }) => {
    const { authStore } = context
    const state = authStore.getState()

    // Bootstrap runs in root route beforeLoad, so by the time we get here
    // the status is already set. Just check if authenticated and admin.
    if (
      state.status !== 'authenticated' ||
      !state.user ||
      state.user.role !== 'admin'
    ) {
      throw redirect({
        to: '/sign-in',
        search: { redirect: location.href },
      })
    }
  },
  component: AuthenticatedLayout,
})
