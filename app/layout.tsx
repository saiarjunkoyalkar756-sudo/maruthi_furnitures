import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Syne } from 'next/font/google'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
})

const syne = Syne({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Maruthi Furnitures & Mattresses — Siddipet | Premium Furniture Showroom',
  description: 'Steel almirahs, orthopedic mattresses, dressing tables, air coolers & sofa cushions. Wholesale & retail. Serving Siddipet since 2010. Custom sizing available.',
  manifest: '/manifest.json',
  icons: {
    icon: '/app.ico',
    apple: '/logo.jpg',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${syne.variable}`}>
      <body className="font-sans bg-[#f6f8f7] text-slate-900 antialiased">
        {children}
      </body>
    </html>
  )
}
