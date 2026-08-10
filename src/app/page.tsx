import { Hero } from '@/components/sections/Hero'
import { Inspiration } from '@/components/sections/Inspiration'
import { ReadyToShip } from '@/components/sections/ReadyToShip'
import { NewDrop } from '@/components/sections/NewDrop'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { OrderOnWhatsApp } from '@/components/sections/OrderOnWhatsApp'
import { Gallery } from '@/components/sections/Gallery'
import { Reviews } from '@/components/sections/Reviews'
import { Marquee } from '@/components/motion/Marquee'
import { SITE } from '@/data/site'
import { SITE_URL } from '@/lib/config'

const TICKER = [
  'Handmade in Ghana',
  'Ready-made & custom',
  'Reusable',
  'Free application kit',
  `Custom in ${SITE.turnaroundDays} days`,
  'Soft gel',
  `Since ${SITE.since}`,
]

/** Structured data so search engines and link previews understand the business. */
const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: SITE.name,
  description: SITE.description,
  url: SITE_URL,
  areaServed: 'Ghana',
  address: { '@type': 'PostalAddress', addressLocality: 'Accra', addressCountry: 'GH' },
  sameAs: ['https://www.instagram.com/nailedbyb.gh/', 'https://www.tiktok.com/@nailedbyb.gh'],
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <Hero />
      <Marquee items={TICKER} className="mt-6 border-y border-ink/10 py-5" />
      {/* Explain the two routes first, then lead with what ships today, spotlight
          one of those sets, and only then open up custom work. */}
      <HowItWorks />
      <ReadyToShip />
      <NewDrop />
      <Inspiration />
      <OrderOnWhatsApp />
      <Reviews />
      <Gallery />
    </>
  )
}
