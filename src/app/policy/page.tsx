import type { Metadata } from 'next'
import { PageHeading } from '@/components/PageHeading'
import { Reveal } from '@/components/motion/Reveal'
import { Accordion } from '@/components/Accordion'
import { WhatsAppCta } from '@/components/WhatsAppCta'
import { APPLICATION_KITS, DELIVERY_ZONES, REFUND_POLICY, SITE } from '@/data/site'
import { ENQUIRY_MESSAGES } from '@/lib/whatsapp'

export const metadata: Metadata = {
  title: 'Policy & delivery',
  description:
    'Turnaround, delivery zones, payment and returns for Nailed by B handmade press-on nails in Ghana.',
}

const POLICY = [
  {
    title: 'Turnaround',
    body: `Ready-made sets are already painted and ship as soon as your order is confirmed. Custom sets are made for you and take ${SITE.turnaroundDays} days to paint. Delivery is around ${SITE.deliveryDays} days on top. If you need something for a specific date, say so when you order.`,
  },
  {
    title: 'Returns & refunds',
    body: `${REFUND_POLICY} Every set is handmade, and custom sets are made to your measurements, which is why returns aren't possible — but if something is wrong, tell us and we will sort it out.`,
  },
  {
    title: 'Payment',
    body: 'Orders are confirmed over WhatsApp. Nothing is charged on this website — this site only puts your order together and hands it over. Card payment is available through Paystack, and mobile money on request.',
  },
  {
    title: 'Sizing',
    body: 'Sets are made to the sizes you give us, so measure carefully using the sizing chart, or send us your measurements and we will work them out with you. Between two sizes, always round up.',
  },
  {
    title: 'Free application kit',
    body: `Every set comes with a free application kit — you choose which: ${APPLICATION_KITS.slice(0, 3).join('; ')}. Say which you'd like when you order.`,
  },
]

export default function PolicyPage() {
  return (
    <>
      <PageHeading
        eyebrow="The small print"
        title="Policy & delivery"
        subtitle="Everything worth knowing before you order — turnaround, where we deliver, payment, and what happens if something goes wrong."
      />

      <div className="mx-auto mt-16 max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="glass h-full overflow-hidden rounded-[1.75rem]">
              <div className="border-b border-ink/10 px-7 py-5">
                <h2 className="font-display text-lg font-bold text-ink">Delivery zones</h2>
                <p className="mt-1 text-sm text-ink-soft">
                  {SITE.deliveryLocations}. Rates are confirmed when you order.
                </p>
              </div>
              <ul className="divide-y divide-ink/5">
                {DELIVERY_ZONES.map((zone) => (
                  <li key={zone} className="px-7 py-4 text-sm leading-relaxed text-ink-soft">
                    {zone}
                  </li>
                ))}
                <li className="px-7 py-4 text-sm text-ink-soft/70">
                  Prefer to collect or pay later? Just say so when you order.
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="glass h-full rounded-[1.75rem] p-7 sm:p-9">
              <h2 className="font-display text-lg font-bold text-ink">At a glance</h2>
              <dl className="mt-5 space-y-4 text-sm">
                {[
                  ['Ready-made sets', 'Ship right away'],
                  ['Custom sets', `${SITE.turnaroundDays} days to paint`],
                  ['Delivery', `About ${SITE.deliveryDays} days`],
                  ['Hours', SITE.hours],
                  ['Based in', SITE.address],
                  ['Returns', 'Not accepted — message us if there is a problem'],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-6 border-b border-ink/5 pb-3 last:border-0">
                    <dt className="shrink-0 text-ink-soft">{k}</dt>
                    <dd className="text-right font-medium text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        <div className="mt-6">
          <Accordion items={POLICY} />
        </div>
      </div>

      <WhatsAppCta title="Question we haven't answered?" message={ENQUIRY_MESSAGES.general} />
    </>
  )
}
