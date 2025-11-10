import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'KASHALOT Protocol - Deep Value Meets Absolute Scarcity',
  description: 'Web3 TEE-Enforced Token Burn & Deflationary Infrastructure on Sui Network',
  keywords: 'KASHALOT, Web3, TEE, Token Burn, Deflationary, Sui, Blockchain, Crypto',
  authors: [{ name: 'KASHALOT Protocol' }],
  openGraph: {
    title: 'KASHALOT Protocol',
    description: 'Deep Value Meets Absolute Scarcity',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
