import { useUserStore } from '@/app/store/userStore'
export const useUser = () => {
  const user = useUserStore((state) => state.user)
  const userName = useUserStore((state) => state.user?.name)
  const isAuthenticated = useUserStore((state) => state.isAuthenticated)
  const setUser = useUserStore((state) => state.setUser)
  const clearUser = useUserStore((state) => state.clearUser)
  const login = useUserStore((state) => state.login)
  const logout = useUserStore((state) => state.logout)
  const updateName = useUserStore((state) => state.updateName)
  return { user, userName, isAuthenticated, setUser, clearUser, login, logout, updateName }
}
