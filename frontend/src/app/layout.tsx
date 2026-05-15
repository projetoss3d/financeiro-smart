import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Financeiro Smart - Gestão Financeira Inteligente',
  description: 'Sistema SaaS de gestão financeira para pequenas empresas',
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#0ea5e9',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">{children}</body>
    </html>
  )
}