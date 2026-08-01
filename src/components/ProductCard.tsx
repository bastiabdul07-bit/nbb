'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { categoryLabel, primaryImage, type Product } from '@/data/products'
import { formatPrice } from '@/lib/format'
import { AddToBagButton } from './bag/AddToBagButton'
import { SPRING } from '@/lib/motion'

/**
 * Catalogue card, following the reference design: a circular product image
 * overhanging the top edge of a frosted card, then details, price and a
 * circular add button. On hover the card lifts and the image pops out of frame.
 *
 * Everything shown here is ready-made stock, so every card can add to the bag.
 * Custom designs use InspirationCard instead — they aren't purchasable.
 */
export function ProductCard({ product }: { product: Product }) {
  const specs = [product.specs.shape, product.specs.length, product.specs.size && `Size ${product.specs.size}`]
    .filter(Boolean)
    .join(' · ')

  return (
    <motion.article
      whileHover="hover"
      initial="rest"
      animate="rest"
      variants={{ rest: {}, hover: {} }}
      className="group relative w-full"
    >
      <motion.div
        variants={{ rest: { y: 0 }, hover: { y: -10 } }}
        transition={SPRING}
        className="glass relative flex h-full flex-col rounded-[1.75rem] px-6 pb-6 pt-20"
      >
        <Link
          href={`/shop/${product.slug}`}
          data-cursor="view"
          className="absolute -top-14 left-1/2 -translate-x-1/2"
          aria-label={`View ${product.name}`}
        >
          <motion.div
            variants={{ rest: { scale: 1, y: 0 }, hover: { scale: 1.08, y: -8 } }}
            transition={SPRING}
          >
            <Image
              src={primaryImage(product)}
              alt={product.name}
              width={220}
              height={220}
              className="product-orb h-28 w-28 sm:h-32 sm:w-32"
            />
          </motion.div>
        </Link>

        <div className="flex min-h-4 items-center justify-between gap-2">
          {/* The shop is overwhelmingly ready-made press-ons, so tagging every set
              with that category says nothing. The other categories still earn it. */}
          {product.category !== 'ready-made-pressons' && (
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-blue-600">
              {categoryLabel(product.category)}
            </span>
          )}
          {!product.available && (
            <span className="rounded-full bg-ink/8 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-ink-soft">
              Sold out
            </span>
          )}
        </div>

        <Link href={`/shop/${product.slug}`} data-cursor="view" className="mt-2 block">
          <h3 className="font-display text-base font-bold leading-snug text-ink">{product.name}</h3>
        </Link>

        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-ink-soft">
          {product.blurb}
        </p>

        {specs && (
          <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.1em] text-ink-soft/70">
            {specs}
          </p>
        )}

        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="font-display text-lg font-bold text-ink">
            {formatPrice(product.priceGhs)}
          </span>
          {product.available && (
            <AddToBagButton
              item={{
                slug: product.slug,
                name: product.name,
                priceGhs: product.priceGhs,
                image: primaryImage(product),
              }}
              variant="icon"
            />
          )}
        </div>
      </motion.div>
    </motion.article>
  )
}
