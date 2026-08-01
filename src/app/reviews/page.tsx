import type { Metadata } from 'next'
import { PageHeading } from '@/components/PageHeading'
import { Reveal } from '@/components/motion/Reveal'
import { WhatsAppCta } from '@/components/WhatsAppCta'
import { Gallery } from '@/components/sections/Gallery'
import { REVIEWS } from '@/data/reviews'
import { StarIcon } from '@/components/icons'
import { ENQUIRY_MESSAGES } from '@/lib/whatsapp'

export const metadata: Metadata = {
  title: 'Reviews & nailfies',
  description: 'Real sets, worn by real customers — Nailed by B press-on nails.',
}

export default function ReviewsPage() {
  return (
    <>
      <PageHeading
        eyebrow="Nailfies"
        title="Worn in the wild"
        subtitle="Every photo below is a set we made."
      />

      {REVIEWS.length > 0 && (
        <div className="mx-auto mt-16 max-w-7xl px-5 sm:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {REVIEWS.map((review, i) => (
              <Reveal key={i} delay={(i % 3) * 0.07}>
                <figure className="glass h-full rounded-[1.75rem] p-7">
                  <div className="flex gap-0.5 text-gold">
                    {Array.from({ length: 5 }, (_, s) => (
                      <StarIcon key={s} className="h-4 w-4" />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-sm leading-relaxed text-ink">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-5 font-display text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
                    {review.author}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      )}

      <Gallery />

      <WhatsAppCta
        title="Wore a set? Send us a photo."
        body="We love seeing them out in the world — and yours might end up here."
        message={ENQUIRY_MESSAGES.general}
        label="Send us your nailfie"
      />
    </>
  )
}
