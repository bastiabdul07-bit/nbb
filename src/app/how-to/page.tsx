import type { Metadata } from 'next'
import { PageHeading } from '@/components/PageHeading'
import { Reveal, RevealWords } from '@/components/motion/Reveal'
import { PosingHand, SparkleWord } from '@/components/brand/PoseFlourish'
import { WhatsAppCta } from '@/components/WhatsAppCta'
import { Accordion } from '@/components/Accordion'
import { FAQS } from '@/data/faq'
import { ENQUIRY_MESSAGES } from '@/lib/whatsapp'

export const metadata: Metadata = {
  title: 'How to apply, remove & care',
  description:
    'Apply, remove and care for your Nailed by B press-on nails so a set lasts and can be worn again.',
}

/** ⚠ PLACEHOLDER steps: replace with the wording from the How To highlight. */
const APPLY = [
  'Wash and dry your hands, then push your cuticles back gently.',
  'Buff the surface of each natural nail lightly, so it is matte rather than shiny.',
  'Wipe each nail with alcohol and let it dry completely. This is the step people skip, and it is the one that decides how long the set lasts.',
  'Lay the sets out and match every press-on to the right finger before you glue anything.',
  'Apply glue to your natural nail and a thin layer to the press-on. Press down from the cuticle and hold for 20–30 seconds.',
  'Wait an hour before water or heat.',
]

const REMOVE = [
  'Soak your fingertips in warm soapy water for 10–15 minutes. Never pull a set off dry.',
  'Work a cuticle stick gently under the edge until the press-on lifts on its own.',
  'If it resists, soak it longer. Forcing it damages your natural nail and ruins the set.',
  'Scrape the old glue off the underside, wipe with alcohol, and store them back in their case.',
]

const CARE = [
  'A drop of cuticle oil at the base of each nail, daily.',
  'Wear gloves for washing up and cleaning.',
  'Do not use your nails as tools: no opening cans, no picking at labels.',
  'Keep each set in its own case so the tips do not knock together.',
]

export default function HowToPage() {
  return (
    <>
      <PageHeading
        eyebrow="How to"
        title={
          <span className="inline-flex flex-wrap items-center gap-x-3">
            <RevealWords text="Prep. Press." />
            <SparkleWord>
              <RevealWords text="Pose." delay={0.12} />
            </SparkleWord>
            <PosingHand className="h-[1.9em] w-auto shrink-0 text-blue-600" />
          </span>
        }
        subtitle="Proper nail prep is the secret to flawless-looking and long-lasting press-ons."
      />

      <div className="mx-auto mt-16 max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          <StepList title="Applying" items={APPLY} delay={0} />
          <StepList title="Removing" items={REMOVE} delay={0.08} />
          <StepList title="Caring" items={CARE} delay={0.16} />
        </div>

        <div className="mt-20">
          <Reveal>
            <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-ink">
              Common questions
            </h2>
          </Reveal>
          <div className="mt-8">
            <Accordion items={FAQS.map((f) => ({ title: f.q, body: f.a }))} />
          </div>
        </div>
      </div>

      <WhatsAppCta
        title="Still stuck?"
        body="Send us a photo and we will talk you through it."
        message={ENQUIRY_MESSAGES.general}
      />
    </>
  )
}

function StepList({ title, items, delay }: { title: string; items: string[]; delay: number }) {
  return (
    <Reveal delay={delay}>
      <div className="glass h-full rounded-[1.75rem] p-7">
        <h2 className="font-display text-lg font-bold text-ink">{title}</h2>
        <ol className="mt-5 space-y-4">
          {items.map((item, i) => (
            <li key={i} className="flex gap-3.5 text-sm leading-relaxed text-ink-soft">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-blue-600/12 font-display text-[10px] font-bold text-blue-600">
                {i + 1}
              </span>
              {item}
            </li>
          ))}
        </ol>
      </div>
    </Reveal>
  )
}
