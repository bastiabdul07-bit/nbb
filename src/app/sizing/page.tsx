import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHeading } from '@/components/PageHeading'
import { Reveal } from '@/components/motion/Reveal'
import { WhatsAppCta } from '@/components/WhatsAppCta'
import { ENQUIRY_MESSAGES } from '@/lib/whatsapp'

export const metadata: Metadata = {
  title: 'Find your nail size',
  description:
    'Measure your nails for Nailed by B press-ons: the size chart in millimetres, the default size sets, and how to measure. Measure once and never guess again.',
}

/** Steps as written on Nailed by B's own measuring chart. */
const STEPS = [
  'Place a strip of tape or tissue over the widest part of your bare nail.',
  'Use a pen to mark the sides of your nail bed.',
  'Measure the length between those two marks, in millimetres.',
  'Match it to the chart and note the size for ALL ten fingers, eg. a 10mm pinky is a size 7 pinky.',
]

/** Size number to nail-bed width, straight off the chart. */
const CHART = [
  { size: '0', mm: 18 },
  { size: '1', mm: 16 },
  { size: '2', mm: 15 },
  { size: '3', mm: 14 },
  { size: '4', mm: 13 },
  { size: '5', mm: 12 },
  { size: '6', mm: 11 },
  { size: '7', mm: 10 },
  { size: '8', mm: 9 },
  { size: '9', mm: 8 },
]

/** The stock size sets, thumb → pinkie. */
const DEFAULT_SETS = [
  { label: 'L', sizes: [0, 4, 2, 3, 6] },
  { label: 'M', sizes: [1, 5, 4, 5, 7] },
  { label: 'S', sizes: [2, 6, 5, 7, 8] },
  { label: 'XS', sizes: [3, 8, 6, 7, 9] },
]

export default function SizingPage() {
  return (
    <>
      <PageHeading
        eyebrow="Sizing"
        title="Measure once"
        subtitle="Two minutes with a strip of tape and a ruler, and you never have to think about it again. Send us your ten numbers and we keep them on file."
      />

      <div className="mx-auto mt-16 max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <div className="space-y-6">
            <Reveal>
              <div className="glass rounded-[1.75rem] p-7 sm:p-9">
                <h2 className="font-display text-lg font-bold text-ink">How to measure</h2>
                <ol className="mt-5 space-y-4">
                  {STEPS.map((step, i) => (
                    <li key={i} className="flex gap-3.5 text-sm leading-relaxed text-ink-soft">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-blue-600/12 font-display text-[11px] font-bold text-blue-600">
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
                <p className="mt-6 rounded-2xl bg-blue-600/8 px-5 py-4 text-sm leading-relaxed text-ink-soft">
                  <strong className="font-semibold text-ink">Between two sizes?</strong> Size up.
                  A slightly wide press-on can be filed to fit. A smaller size never will.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="glass overflow-hidden rounded-[1.75rem]">
                <div className="border-b border-ink/10 px-7 py-5">
                  <h2 className="font-display text-lg font-bold text-ink">Size chart</h2>
                  <p className="mt-1 text-sm text-ink-soft">
                    Nail-bed width at the widest point.
                  </p>
                </div>
                <div className="grid grid-cols-5 gap-px bg-ink/5 sm:grid-cols-10">
                  {CHART.map((row) => (
                    <div key={row.size} className="bg-white/70 px-2 py-4 text-center">
                      <div className="font-display text-lg font-bold text-ink">{row.size}</div>
                      <div className="mt-0.5 text-[11px] text-ink-soft">{row.mm}mm</div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="glass overflow-hidden rounded-[1.75rem]">
                <div className="border-b border-ink/10 px-7 py-5">
                  <h2 className="font-display text-lg font-bold text-ink">Default size sets</h2>
                  <p className="mt-1 text-sm text-ink-soft">
                    What comes in each stock size, thumb to pinkie.
                  </p>
                </div>
                <ul className="divide-y divide-ink/5">
                  {DEFAULT_SETS.map((set) => (
                    <li key={set.label} className="flex items-center gap-5 px-7 py-4">
                      <span className="w-8 shrink-0 font-display text-lg font-bold text-ink">
                        {set.label}
                      </span>
                      <span className="flex flex-wrap gap-1.5">
                        {set.sizes.map((s, i) => (
                          <span
                            key={i}
                            className="grid h-8 w-8 place-items-center rounded-full bg-blue-600/10 font-display text-xs font-bold text-blue-700"
                          >
                            {s}
                          </span>
                        ))}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.06}>
            <figure className="glass overflow-hidden rounded-[1.75rem] p-4">
              <Image
                src="/images/brand/sizing-chart.jpg"
                alt="Nailed by B nail sizing chart: sizes 0 to 9, from 18mm down to 8mm, with measuring instructions and default size sets"
                width={1000}
                height={1800}
                className="w-full rounded-2xl"
              />
              <figcaption className="px-3 py-4 text-center text-xs text-ink-soft">
                Save this to your phone. It&apos;s the same chart we use.
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <Reveal>
          <div className="glass mt-6 rounded-[1.75rem] p-7 sm:p-9">
            <h2 className="font-display text-lg font-bold text-ink">Want a custom size?</h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-ink-soft">
              Measure your nails and send us the numbers. You can include a photo of your bare
              nails for reference too, and we&apos;ll size the set exactly to your hands.
            </p>
          </div>
        </Reveal>
      </div>

      <WhatsAppCta
        title="Not sure? Send us your measurements."
        body="Message your ten numbers and we'll tell you exactly what to order."
        message={ENQUIRY_MESSAGES.sizing}
        label="Get sizing help"
      />
    </>
  )
}
