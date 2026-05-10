import type { Metadata } from 'next'
// @ts-ignore: CSS import declarations not found
import './globals.css'

export const metadata: Metadata = {
  title: 'Кеннеди vs Хрущёв — психологическая дуэль 1962',
  description: 'Интерактивный проект о психологической войне двух лидеров в дни Карибского кризиса',
  keywords: 'Карибский кризис, 1962, психологическая война, Кеннеди, Хрущёв, переговоры',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}
