import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '600', '800'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Wi‑FiCharge — Зарядка через Wi‑Fi (жарт)',
  description: 'Яскравий мінімалістичний сайт‑жарт: заряджай пристрої через Wi‑Fi за $2/міс за один пристрій. Після оплати з\'явиться інструкція ;)',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="uk">
      <body className={inter.className}>{children}</body>
    </html>
  )
}

