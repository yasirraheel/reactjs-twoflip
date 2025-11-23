import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'TwoFlip - Shop Smart, Save More | Fast & Affordable Online Shopping',
  description: 'Discover incredible deals on electronics, fashion, home goods & more. Fast shipping, secure checkout, and unbeatable prices. Shop now at TwoFlip!',
  keywords: 'online shopping, ecommerce, deals, discounts, electronics, fashion, home goods',
  openGraph: {
    title: 'TwoFlip - Shop Smart, Save More',
    description: 'Your one-stop shop for incredible deals on everything you need',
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
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
