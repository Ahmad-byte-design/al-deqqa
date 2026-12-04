import { useMutation } from '@tanstack/react-query'
import { logout } from '../api/auth.api'
import { useAuthStore } from '../store/auth-store'

export function useLogoutMutation() {
  const reset = useAuthStore((state) => state.reset)

  return useMutation({
    mutationFn: async () => {
      const { refreshToken } = useAuthStore.getState()
      if (refreshToken) {
        await logout(refreshToken)
      }
    },
    // Clear the local session even if the server call fails.
    onSettled: () => reset(),
  })
}
