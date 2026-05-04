import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Doçuras da Jessik — Faça seu pedido',
  description: 'Bolos e pudins artesanais. Monte seu pedido online e receba pelo WhatsApp.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-rose-50/30">
        {children}
      </body>
    </html>
  )
}
