'use client'
import { useState } from 'react'
import styles from './UserPanel.module.css'
import { useUser } from '@/app/hooks/useUser'

export default function UserPanel() {
  const { userName, updateName, isAuthenticated, login, logout } = useUser()
  const [name, setName] = useState('')
  return (
    <div className={styles.container}>
      {!isAuthenticated ? (
        <>
          <button className={styles.btnLogin} onClick={() => login(1, 'John Doe')}>
            Login
          </button>
        </>
      ) : (
        <>
          <div className={styles.chengName}>
            <p className={styles.greeting}>Сменить имя</p>
            <input
              id="change-name"
              type="text"
              value={name}
              name="change-name"
              onChange={(e) => setName(e.target.value)}
              placeholder="Ваше имя"
              className={styles.input}
            />
            <button className={styles.btnLogin} onClick={() => updateName(name)}>
              Сменить имя
            </button>
          </div>

          <div>
            <p className={styles.greeting}>Привет, {userName}</p>
            <button className={styles.btnLogout} onClick={logout}>
              Logout
            </button>
          </div>
        </>
      )}
    </div>
  )
}
