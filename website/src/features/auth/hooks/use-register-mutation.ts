import { useMutation } from '@tanstack/react-query'
import { register } from '../api/auth.api'
import { useAuthStore } from '../store/auth-store'
import type { RegisterPayload } from '../types'

export function useRegisterMutation() {
  const setSession = useAuthStore((state) => state.setSession)

  return useMutation({
    mutationFn: (payload: RegisterPayload) => register(payload),
    onSuccess: (session) => setSession(session),
  })
}
