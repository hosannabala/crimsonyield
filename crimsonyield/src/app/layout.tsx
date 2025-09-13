import './globals.css'
import { Inter } from 'next/font/google'
import { ReactNode } from 'react'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata = {
  title: 'Crimsonyield',
  description: 'AI-powered Bitcoin Liquid Staking Optimizer'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="h-full bg-white">
      <body className={`${inter.variable} font-inter antialiased text-slate-900`}>
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  )
}