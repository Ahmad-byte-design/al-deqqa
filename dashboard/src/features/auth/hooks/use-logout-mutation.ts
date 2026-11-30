import { useMutation } from '@tanstack/react-query'
import { useAuthStore } from '@/stores/auth-store'
import { logout } from '../api/auth.api'

export function useLogoutMutation() {
  const refreshToken = useAuthStore((state) => state.refreshToken)
  const reset = useAuthStore((state) => state.reset)

  return useMutation({
    mutationFn: async () => {
      if (refreshToken) {
        await logout(refreshToken)
      }
    },
    onSettled: () => {
      // Always clear local state
      reset()
    },
  })
}
