import { useQuery } from '@tanstack/react-query'
import { useAuthStore } from '@/stores/auth-store'
import { getMe } from '../api/auth.api'

export function useMeQuery() {
  const accessToken = useAuthStore((state) => state.accessToken)
  const setUser = useAuthStore((state) => state.setUser)

  return useQuery({
    queryKey: ['auth', 'me'],
    queryFn: async () => {
      const user = await getMe()
      
      // Admin-only check
      if (user.role !== 'admin') {
        throw new Error(
          'هذا الحساب لا يملك صلاحية الوصول إلى لوحة التحكم'
        )
      }

      setUser(user)
      return user
    },
    enabled: !!accessToken,
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}
