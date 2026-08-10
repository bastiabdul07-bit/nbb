'use client'

import { REVIEWS } from '@/data/reviews'
import { SectionHeading } from '../SectionHeading'
import { StarIcon } from '../icons'
import { useReducedMotion } from '../motion/useReducedMotion'

/**
 * Renders nothing until src/data/reviews.ts has real entries - see the note in
 * that file. Once it does, this becomes a paused-on-hover infinite marquee.
 */
export function Reviews() {
  const reduced = useReducedMotion()
  if (REVIEWS.length === 0) return null

  const doubled = [...REVIEWS, ...REVIEWS]

  return (
    <section className="relative mt-32 sm:mt-40">
      <SectionHeading eyebrow="Reviews" title="What people say" centered />

      <div className="group relative mt-12 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-paper to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-paper to-transparent" />

        <div
          className="flex w-max gap-4 px-4 group-hover:[animation-play-state:paused]"
          style={reduced ? undefined : { animation: 'marquee 44s linear infinite' }}
        >
          {doubled.map((review, i) => (
            <figure key={i} className="glass w-[300px] shrink-0 rounded-2xl p-6">
              <div className="flex gap-0.5 text-gold">
                {Array.from({ length: 5 }, (_, s) => (
                  <StarIcon key={s} className="h-3.5 w-3.5" />
                ))}
              </div>
              <blockquote className="mt-3 text-sm leading-relaxed text-ink">
                &ldquo;{review.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 font-display text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
                {review.author}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
