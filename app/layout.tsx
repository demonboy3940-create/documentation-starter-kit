import type { Metadata, Viewport } from 'next'
import { Archivo, Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-archivo',
  weight: ['500', '600', '700', '800'],
})

export const metadata: Metadata = {
  title: 'Squarify | Flats, shops, houses and land',
  description:
    'Squarify is your property consultant for every residential and commercial need. Browse our catalogue of flats, shops, houses and land, or download the brochure.',
}

export const viewport: Viewport = {
  themeColor: '#1d4b3c',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${archivo.variable} bg-background`}>
      <body>{children}</body>
    </html>
  )
}
