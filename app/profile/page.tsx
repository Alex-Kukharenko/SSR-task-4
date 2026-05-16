'use client'
import { useState, useEffect } from 'react'
interface User {
  id: number
  name: string
  email: string
  phone: string
  website: string
  company: { name: string }
  address: { city: string; street: string }
}

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true) // сразу true — данных ещё нет
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users/1')
      .then((res) => {
        if (!res.ok) throw new Error(`Ошибка: ${res.status}`)
        return res.json()
      })
      .then((data) => {
        setUser(data)
      })
      .catch((err) => {
        setError(err.message)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  if (loading) {
    return <p>Загрузка профиля...</p>
  }

  if (error) {
    return <p>Ошибка: {error}</p>
  }

  return (
    <div>
      <h1>Профиль</h1>
      <p>Имя: {user?.name}</p>
      <p>Email: {user?.email}</p>
      <p>Телефон: {user?.phone}</p>
      <p>Сайт: {user?.website}</p>
      <p>Компания: {user?.company.name}</p>
      <p>Город: {user?.address.city}</p>
    </div>
  )
}
