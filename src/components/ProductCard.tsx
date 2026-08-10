'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { categoryLabel, primaryImage, type Product } from '@/data/products'
import { formatPrice } from '@/lib/format'
import { AddToBagButton } from './bag/AddToBagButton'
import { SPRING } from '@/lib/motion'
import { CATEGORY_ACCENT } from '@/lib/accents'

/**
 * Catalogue card.
 *
 * The photo is the product - it's what someone actually buys from - so it gets
 * the top of the card at full width and a square crop, and everything else is
 * secondary to it. The blurb is deliberately small and clamped to a single line:
 * enough to disambiguate two similar sets, not enough to compete with the image.
 *
 * The photo sits *inside* the card. An earlier version had it overhanging the
 * top edge as a circle, which looked handsome but cropped the nails to a circle
 * and forced huge vertical gaps between grid rows to make room.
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
      className="group h-full"
    >
      <motion.div
        variants={{ rest: { y: 0 }, hover: { y: -8 } }}
        transition={SPRING}
        className="glass flex h-full flex-col overflow-hidden rounded-[1.75rem] p-2.5"
      >
        <Link
          href={`/shop/${product.slug}`}
          data-cursor="view"
          aria-label={`View ${product.name}`}
          className="relative block overflow-hidden rounded-[1.35rem] bg-white/50"
        >
          {/* Square crop keeps every card the same height whatever the source
              aspect ratio, and the photos are shot square anyway. */}
          <motion.div
            variants={{ rest: { scale: 1 }, hover: { scale: 1.05 } }}
            transition={SPRING}
            className="aspect-square"
          >
            <Image
              src={primaryImage(product)}
              alt={product.name}
              width={520}
              height={520}
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 340px"
              className="h-full w-full object-cover"
            />
          </motion.div>

          {!product.available && (
            <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-white backdrop-blur-sm">
              Sold out
            </span>
          )}

          {product.category !== 'ready-made-pressons' && (
            <span
              className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] backdrop-blur-sm ${
                CATEGORY_ACCENT[product.category].pill
              }`}
            >
              {categoryLabel(product.category)}
            </span>
          )}
        </Link>

        <div className="flex flex-1 flex-col px-3 pb-2 pt-4">
          <Link href={`/shop/${product.slug}`} data-cursor="view">
            <h3 className="font-display text-base font-bold leading-snug text-ink">
              {product.name}
            </h3>
          </Link>

          <p className="mt-1 line-clamp-1 text-xs leading-relaxed text-ink-soft">
            {specs || product.blurb}
          </p>

          <div className="mt-auto flex items-center justify-between gap-3 pt-4">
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
        </div>
      </motion.div>
    </motion.article>
  )
}
