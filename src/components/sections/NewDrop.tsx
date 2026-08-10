'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Reveal } from '../motion/Reveal'
import { Magnetic } from '../motion/MagneticButton'
import { CountUp } from '../motion/CountUp'
import { FloatingDecor } from '../brand/Decor'
import { ArrowIcon } from '../icons'
import { PRODUCTS, primaryImage, productsIn } from '@/data/products'
import { useReducedMotion } from '../motion/useReducedMotion'

const DECOR = [
  { className: 'left-[4%] top-[14%] h-7 w-7 text-gold', el: 'sparkle' as const, dur: 6, delay: 0.1, rotate: 0 },
  { className: 'left-[12%] bottom-[18%] h-6 w-6 text-lilac-500/80', el: 'gem' as const, dur: 7, delay: 0.3, rotate: 18 },
  { className: 'right-[6%] top-[22%] h-9 w-9 text-peach-400', el: 'tip-almond' as const, dur: 6.5, delay: 0.2, rotate: -22 },
  { className: 'right-[14%] bottom-[12%] h-6 w-6 text-mint-500/80', el: 'sparkle' as const, dur: 8, delay: 0.5, rotate: 0 },
]

/**
 * The reference design's "New Our Dish" — one hero product, oversized.
 *
 * Picks the priciest ready-made set rather than naming a slug, so it can't
 * break when the catalogue is regenerated from Catlog.
 */
export function NewDrop() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1.05, 0.92])
  const rotate = useTransform(scrollYProgress, [0, 1], [-12, 12])

  const sets = productsIn('ready-made-pressons')
  const product = [...sets].sort((a, b) => b.priceGhs - a.priceGhs)[0] ?? PRODUCTS[0]
  if (!product) return null

  return (
    <section ref={ref} className="relative mt-32 overflow-hidden sm:mt-40">
      <FloatingDecor specs={DECOR} />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="relative mx-auto w-full max-w-[420px]">
            <div className="absolute inset-[10%] rounded-full bg-gradient-to-br from-gold/40 to-blue-600/30 blur-3xl" />
            <motion.div style={reduced ? undefined : { scale, rotate }} className="relative">
              <Image
                src={primaryImage(product)}
                alt={`${product.name} — ${product.blurb}`}
                width={640}
                height={640}
                className="product-orb aspect-square w-full"
              />
            </motion.div>

            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.3 }}
              className="absolute -bottom-2 left-2 grid h-24 w-24 place-items-center rounded-full bg-blue-600 text-white shadow-xl sm:h-28 sm:w-28"
            >
              <span className="text-center">
                <span className="block font-display text-[10px] font-medium uppercase tracking-[0.14em] text-white/70">
                  GHS
                </span>
                <span className="block font-display text-2xl font-bold leading-none">
                  <CountUp value={product.priceGhs} />
                </span>
              </span>
            </motion.div>
          </div>

          <div>
            <Reveal>
              <span className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-blue-600">
                Featured set
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.02em] text-ink sm:text-5xl">
                {product.name}
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-5 max-w-md text-base leading-relaxed text-ink-soft">
                {product.description || product.blurb}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-4 text-sm text-ink-soft/80">
                {[product.specs.shape, product.specs.length, product.specs.size && `size ${product.specs.size}`]
                  .filter(Boolean)
                  .join(' · ')}
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-8">
                <Magnetic>
                  <Link
                    href={`/shop/${product.slug}`}
                    data-cursor="hide"
                    className="glass group inline-flex items-center gap-2 rounded-full px-7 py-4 font-display text-sm font-semibold text-ink transition hover:bg-white/85"
                  >
                    See the set
                    <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </Magnetic>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
