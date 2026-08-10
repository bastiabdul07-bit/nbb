'use client'

import Link from 'next/link'
import { CATEGORIES, PRODUCTS, productsIn } from '@/data/products'
import { ProductCard } from '../ProductCard'
import { Reveal } from '../motion/Reveal'
import { SectionHeading } from '../SectionHeading'
import { ArrowIcon } from '../icons'
import { featuredSet } from '@/lib/featured'

/** How many ready-made sets to preview on the home page before sending to /shop. */
const PREVIEW = 6

/**
 * Ready-made stock — the things that ship immediately, as opposed to the custom
 * sets above that are painted to order. Shows a slice of the press-ons, with the
 * other categories surfaced as links rather than a wall of 56 cards.
 */
export function ReadyToShip() {
  // The featured set gets its own section immediately below, so keep it out of
  // this preview rather than showing the same product twice in a row.
  const featured = featuredSet()
  const sets = productsIn('ready-made-pressons')
    .filter((p) => p.slug !== featured?.slug)
    .slice(0, PREVIEW)
  const otherCategories = CATEGORIES.filter((c) => c.key !== 'ready-made-pressons')

  return (
    <section className="relative mt-32 sm:mt-40">
      <SectionHeading
        eyebrow="Ready-made"
        title="In stock, ships right away"
        subtitle="Already painted and sitting on the shelf — no waiting, no measuring conversation. Just pick one."
        centered
      />

      <div className="mx-auto mt-14 max-w-7xl px-5 sm:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sets.map((product, i) => (
            <Reveal key={product.slug} delay={(i % 3) * 0.07}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-16 flex flex-wrap items-center justify-center gap-2.5">
            <Link
              href="/shop"
              data-cursor="hide"
              className="group inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-4 font-display text-sm font-semibold text-white shadow-lg shadow-blue-600/25"
            >
              All {PRODUCTS.length} items
              <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            {otherCategories.map((c) => (
              <Link
                key={c.key}
                href="/shop"
                data-cursor="hide"
                className="glass inline-flex items-center gap-2 rounded-full px-5 py-4 font-display text-sm font-semibold text-ink transition hover:bg-white/85"
              >
                <span aria-hidden>{c.emoji}</span>
                {c.label}
                <span className="text-ink-soft/60">{productsIn(c.key).length}</span>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
