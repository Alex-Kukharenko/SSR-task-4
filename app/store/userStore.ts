import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
  id: number
  name: string
}

interface UserState {
  user: { id: number; name: string } | null
  isAuthenticated: boolean
  setUser: (user: { id: number; name: string }) => void
  clearUser: () => void
  login: (id: number, name: string) => void
  logout: () => void
  updateName: (name: string) => void
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      setUser: (user) => {
        if (!user.id || !user.name.trim()) {
          console.log('SetUser', 'Невалидный объект пользователя')
          return
        }

        const prev = get().user

        console.log('### Previous state:', prev)
        console.log('### state', user)

        set({ user, isAuthenticated: true })

        console.log('### set() вызван — стейт обновлён')
        console.log('### Новый user в сторе:', get().user)
        console.log('### Сравнение: prevState === state', prev === get().user)
      },

      clearUser: () => {
        const prev = get().user
        if (!prev) {
          console.log('### clearUser: пользователь уже осутствует')
          return
        }

        console.log('### Сброс пользователя', 'id:', prev.id, 'name:', prev.name)
        set({ user: null, isAuthenticated: false })
        console.log('### Set вызван: состояние сброшено')
        console.log('### Состояние после очистки:')
        console.log('   user:', get().user)
        console.log('   isAuthenticated:', get().isAuthenticated)
        console.log('### Сравнение user: prevState === state', prev === get().user)
      },

      login: (id, name) => {
        if (!id || id <= 0) {
          console.log('login', `невалидный id: ${id}`)
          return
        }
        if (!name || !name.trim()) {
          console.log('login', 'имя не может быть пустым')
          return
        }
        if (get().isAuthenticated) {
          console.log('login', 'пользователь уже авторизован')
          return
        }
        const user: User = { id, name: name.trim() }

        set({ user, isAuthenticated: true })
        console.log('### Login set() вызван — стейт обновлён')
        console.log('### Login cтейт после логина:')
        console.log('   user:', get().user)
        console.log('   isAuthenticated:', get().isAuthenticated)
      },

      logout: () => {
        if (!get().isAuthenticated) {
          console.log('### logout', 'пользователь уже не авторизован')
          return
        }
        const prev = get().user
        const isAuthenticated = get().isAuthenticated
        console.log(
          '### Logout: Текущий стейт перед выходом: user:',
          prev,
          'isAuthenticated:',
          isAuthenticated,
        )

        set({ user: null, isAuthenticated: false })
        console.log('### logout: set() вызван — стейт сброшен')
        useUserStore.persist.clearStorage()
        console.log('### logout — сессия завершена, storage очищен')

        console.log(
          '### logout: Стейт после выхода:  user:',
          get().user,
          'isAuthenticated:',
          get().isAuthenticated,
        )

        console.log('### logout: Сравнение:')
        console.log('   prev:', prev)
        console.log('   get().user:', get().user)
        console.log('   prev === get().user:', prev === get().user)
      },

      updateName: (name) => {
        if (!name || !name.trim()) {
          console.log('updateName', 'имя не может быть пустым')
          return
        }

        const { user } = get()
        if (!user) {
          console.log('updateName', 'нет авторизованного пользователя')
          return
        }
        if (user.name === name.trim()) {
          console.log('updateName', `имя совпадает с текущим: "${name}"`)
          return
        }

        const prev = user.name
        console.log(
          '### updateName:  готовимся к обновлению имени: было:',
          prev,
          'станет:',
          name.trim(),
        )
        set({ user: { ...user, name: name.trim() } })
        console.log('### updateName: set() вызван — имя обновлено')
        console.log('### updateName: cтейт после обновления: user:', get().user)

        console.log('### updateName: cравнение:')
        console.log('   prev:', prev)
        console.log('   get().user.name:', get().user?.name)
        console.log('   prev === get().user.name:', prev === get().user?.name)
      },
    }),

    {
      name: 'user-storage',

      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
      onRehydrateStorage: () => (state, error) => {
        if (error) {
          console.log('### UserStore ошибка восстановления из storage:', error)
          return
        }
        if (state?.user) {
          console.log('### UserStore состояние восстановлено из localStorage:', state.user)
        } else {
          console.log('### UserStore localStorage пуст, начинаем с нуля')
        }
      },
    },
  ),
)
