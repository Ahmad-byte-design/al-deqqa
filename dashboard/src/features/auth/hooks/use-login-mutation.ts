import { useMutation } from '@tanstack/react-query'
import type { LoginRequest } from '@/types'
import { useAuthStore } from '@/stores/auth-store'
import { login } from '../api/auth.api'

export function useLoginMutation() {
  const setSession = useAuthStore((state) => state.setSession)

  return useMutation({
    mutationFn: (credentials: LoginRequest) => login(credentials),
    onSuccess: (data) => {
      // Admin-only check
      if (data.user.role !== 'admin') {
        // Don't store the session
        throw new Error('هذا الحساب لا يملك صلاحية الوصول إلى لوحة التحكم')
      }

      setSession(data)
    },
  })
}
