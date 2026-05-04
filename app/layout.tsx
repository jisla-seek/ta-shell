import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Te Apuesto — Shell',
  description: 'Shell de preview para Mi Perfil Te Apuesto',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='es'>
      <body>{children}</body>
    </html>
  )
}
