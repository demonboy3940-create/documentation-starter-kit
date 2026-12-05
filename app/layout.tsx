import type { Metadata, Viewport } from 'next'
import { Archivo, Inter } from 'next/font/google'
import { WhatsAppButton } from '@/components/whatsapp-button'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-archivo',
  weight: ['500', '600', '700', '800'],
})

export const metadata: Metadata = {
  title: 'Squarify | Real estate consultants in Kolkata',
  description:
    'Squarify is a Kolkata real estate consultancy for every residential and commercial need. Browse flats, shops, houses and land, or download the brochure.',
}

export const viewport: Viewport = {
  themeColor: '#14284f',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${archivo.variable} bg-background`}>
      <body>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  )
}
