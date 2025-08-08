import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'NasjonKPI - Multi-dimensjonal simulering',
  description: 'Simuler og analyser KPIer for nasjonal utvikling',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="no">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
