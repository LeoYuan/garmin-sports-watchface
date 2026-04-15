import type { Metadata } from 'next'
import 'antd/dist/reset.css'
import './globals.css'

export const metadata: Metadata = {
  title: 'Palette Dashboard Builder',
  description: 'Mocked AI dashboard editor MVP',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
