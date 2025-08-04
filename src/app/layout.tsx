import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Aditya | Developer Portfolio',
  description: 'Fullstack developer portfolio with stunning cosmic animations',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-b from-black via-gray-900 to-black text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
