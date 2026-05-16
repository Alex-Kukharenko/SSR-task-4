import UserSearch from '@/components/UserSearch/UserSearch'
import styles from './page.module.css'

interface User {
  id: number
  name: string
  username: string
  email: string
  company: { name: string }
  address: { city: string }
}

export default async function UsersPage() {
  const res = await fetch('https://jsonplaceholder.typicode.com/users', {
    cache: 'no-store',
  })

  if (!res.ok) {
    throw new Error(`Не удалось загрузить пользователей: ${res.status}`)
  }

  const users: User[] = await res.json()

  return (
    <div className={styles.container}>
      <UserSearch users={users} />
    </div>
  )
}

