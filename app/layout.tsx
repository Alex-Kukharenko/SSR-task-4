import type { Metadata } from 'next'
import './globals.css'
import Link from 'next/link'
import styles from './Layout.module.css'
import UserPanel from '@/components/UserPanel/UserPanel'

export const metadata: Metadata = {
  title: 'SSR task 3',
  description: 'Server Component',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru">
      <body>
        <header className={styles.header}>
          <div className={styles.wrapper}>
            <Link className={styles.link} href="/">
              Users
            </Link>
            <UserPanel />
          </div>
        </header>
        {children}
      </body>
    </html>
  )
}

