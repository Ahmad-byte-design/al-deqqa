import { createFileRoute, redirect } from '@tanstack/react-router'
import { AuthenticatedLayout } from '@/components/layout/authenticated-layout'

export const Route = createFileRoute('/_authenticated')({
  beforeLoad: async ({ context, location }) => {
    const { authStore } = context

    const state = authStore.getState()

    // Wait for bootstrap if needed
    if (state.status === 'idle' && state.refreshToken) {
      // Bootstrap will happen in main.tsx
      // For now, just check status after a brief moment
      await new Promise((resolve) => setTimeout(resolve, 100))
    }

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
