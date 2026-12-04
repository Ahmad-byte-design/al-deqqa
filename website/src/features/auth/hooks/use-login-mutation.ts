import { useMutation } from '@tanstack/react-query'
import { login } from '../api/auth.api'
import { useAuthStore } from '../store/auth-store'
import type { LoginCredentials } from '../types'

interface LoginMutationInput {
  credentials: LoginCredentials
  remember: boolean
}

export function useLoginMutation() {
  const setSession = useAuthStore((state) => state.setSession)

  return useMutation({
    mutationFn: ({ credentials }: LoginMutationInput) => login(credentials),
    onSuccess: (session, { remember }) => setSession(session, remember),
  })
}
