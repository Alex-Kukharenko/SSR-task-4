'use client'
import { useState, useMemo } from 'react'
import styles from './UserSearch.module.css'

interface User {
  id: number
  name: string
}

interface Props {
  users: User[]
}

export default function UserSearch({ users }: Props) {
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => {
    if (!query) return users
    return users.filter((u) => u.name.toLowerCase().includes(query.toLowerCase()))
  }, [query, users])

  return (
    <div>
      <input
        className={styles.input}
        type="text"
        placeholder="Поиск по имени..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <ul className={styles.list}>
        {filtered.map((user) => (
          <li className={styles.userItem} key={user.id}>
            {user.name}
          </li>
        ))}
      </ul>
    </div>
  )
}
