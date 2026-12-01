import type { Metadata } from 'next'
import { Inter, Cormorant_Garamond } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Maruthi Furnitures & Mattresses — Siddipet | Furniture Showroom',
  description: 'Orthopedic mattresses, steel almirahs, dressing tables, air coolers and sofa cushions. Wholesale and retail. Serving Siddipet since 2010.',
  manifest: '/manifest.json',
  icons: {
    icon: '/app.ico',
    apple: '/logo.jpg',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="font-sans bg-cream text-ink antialiased">{children}</body>
    </html>
  )
}
