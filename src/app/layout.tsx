import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'

import { BagProvider } from '@/components/bag/BagProvider'
import { BagDrawer } from '@/components/bag/BagDrawer'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { WhatsAppFab } from '@/components/WhatsAppFab'
import { Cursor } from '@/components/motion/Cursor'
import { MeshBackground } from '@/components/motion/MeshBackground'
import { ScrollProgress } from '@/components/motion/ScrollProgress'
import { SmoothScroll } from '@/components/motion/SmoothScroll'
import { SITE } from '@/data/site'
import { SITE_URL } from '@/lib/config'

const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  weight: ['500', '600', '700'],
})

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE.name} — Handmade press-on nails in Ghana`,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    'press on nails Ghana',
    'press on nails Accra',
    'reusable press ons',
    'soft gel press on nails',
    'custom nails Ghana',
    'Nailed by B',
  ],
  openGraph: {
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    url: SITE_URL,
    siteName: SITE.name,
    locale: 'en_GH',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable} antialiased`}>
      <body className="min-h-screen">
        <BagProvider>
          <MeshBackground />
          <SmoothScroll />
          <ScrollProgress />
          <Cursor />

          <Header />
          <main className="pt-24">{children}</main>
          <Footer />

          <WhatsAppFab />
          <BagDrawer />
        </BagProvider>
      </body>
    </html>
  )
}
