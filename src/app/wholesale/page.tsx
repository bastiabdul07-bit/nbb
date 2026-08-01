import type { Metadata } from 'next'
import { PageHeading } from '@/components/PageHeading'
import { Reveal } from '@/components/motion/Reveal'
import { WhatsAppCta } from '@/components/WhatsAppCta'
import { ENQUIRY_MESSAGES } from '@/lib/whatsapp'

export const metadata: Metadata = {
  title: 'Wholesale & resellers',
  description:
    'Wholesale press-on nails from Nailed by B. Bulk pricing for salons, boutiques and resellers in Ghana.',
}

/** ⚠ PLACEHOLDER — replace with the real terms from the Wholesale highlight. */
const POINTS = [
  {
    title: 'Who it is for',
    body: 'Salons, boutiques, and individual resellers who want to stock handmade press-ons without making them.',
  },
  {
    title: 'Minimum order',
    body: '⚠ PLACEHOLDER — confirm the minimum quantity from the Wholesale highlight.',
  },
  {
    title: 'Pricing',
    body: '⚠ PLACEHOLDER — confirm the wholesale tiers from the Wholesale highlight.',
  },
  {
    title: 'Lead time',
    body: '⚠ PLACEHOLDER — bulk orders take longer than the standard 4-day turnaround. Confirm the real figure.',
  },
  {
    title: 'Branding',
    body: '⚠ PLACEHOLDER — confirm whether sets can ship unbranded or with reseller packaging.',
  },
]

export default function WholesalePage() {
  return (
    <>
      <PageHeading
        eyebrow="Wholesale"
        title="Stock our sets"
        subtitle="We supply salons, boutiques and resellers across Ghana with the same handmade sets we sell direct."
      />

      <div className="mx-auto mt-16 max-w-7xl px-5 sm:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {POINTS.map((point, i) => (
            <Reveal key={point.title} delay={i * 0.07}>
              <div className="glass h-full rounded-[1.75rem] p-7">
                <h2 className="font-display text-base font-bold text-ink">{point.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{point.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <WhatsAppCta
        title="Let's talk numbers."
        body="Tell us roughly what you'd want to stock and we'll send pricing."
        message={ENQUIRY_MESSAGES.wholesale}
        label="Enquire about wholesale"
      />
    </>
  )
}
