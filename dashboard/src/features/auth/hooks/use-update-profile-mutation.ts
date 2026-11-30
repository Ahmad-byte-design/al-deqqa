import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useAuthStore } from '@/stores/auth-store'
import { updateMe } from '../api/auth.api'
import type { UpdateProfileRequest } from '@/types'
import { toast } from 'sonner'

export function useUpdateProfileMutation() {
  const queryClient = useQueryClient()
  const setUser = useAuthStore((state) => state.setUser)

  return useMutation({
    mutationFn: (updates: UpdateProfileRequest) => updateMe(updates),
    onSuccess: (user) => {
      setUser(user)
      queryClient.invalidateQueries({ queryKey: ['auth', 'me'] })
      toast.success('تم حفظ التغييرات')
    },
  })
}
