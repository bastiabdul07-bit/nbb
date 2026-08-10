'use client'

import Link from 'next/link'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { useRef } from 'react'
import { RevealWords } from '../motion/Reveal'
import { Magnetic } from '../motion/MagneticButton'
import { FloatingDecor, HERO_DECOR } from '../brand/Decor'
import { useFinePointer, useReducedMotion } from '../motion/useReducedMotion'
import { buildWhatsAppUrl, ENQUIRY_MESSAGES } from '@/lib/whatsapp'
import { SITE } from '@/data/site'
import { ArrowIcon, WhatsAppIcon } from '../icons'
import { EASE } from '@/lib/motion'
import { productsIn } from '@/data/products'
import { formatPrice } from '@/lib/format'
import { HeroNailCycle } from './HeroNailCycle'

// Derived from the live catalogue so the hero can't drift out of date when
// stock is regenerated from Catlog.
const CHEAPEST_SET = Math.min(...productsIn('ready-made-pressons').map((p) => p.priceGhs))

export function Hero() {
  const reduced = useReducedMotion()
  const fine = useFinePointer()
  const stageRef = useRef<HTMLDivElement>(null)

  // Pointer-driven 3D tilt on the hero product.
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotY = useSpring(useTransform(mx, [-1, 1], [-14, 14]), { stiffness: 150, damping: 18 })
  const rotX = useSpring(useTransform(my, [-1, 1], [12, -12]), { stiffness: 150, damping: 18 })

  function onMove(e: React.PointerEvent) {
    if (!fine || reduced || !stageRef.current) return
    const r = stageRef.current.getBoundingClientRect()
    mx.set((e.clientX - (r.left + r.width / 2)) / (r.width / 2))
    my.set((e.clientY - (r.top + r.height / 2)) / (r.height / 2))
  }

  function reset() {
    mx.set(0)
    my.set(0)
  }

  return (
    <section className="relative mx-auto max-w-7xl px-5 pb-8 pt-10 sm:px-8 sm:pt-16">
      <FloatingDecor specs={HERO_DECOR} />

      <div className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-6">
        <div className="relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
            Handmade in Ghana since {SITE.since}
          </motion.span>

          {/* 11vw rather than 13: this headline is half again as long as the
              old one, and at 13vw it broke onto a third line on a 375px screen. */}
          <h1 className="mt-6 font-display text-[11vw] font-bold leading-[0.95] tracking-[-0.03em] text-ink sm:text-6xl lg:text-7xl">
            <RevealWords text="Nails you want" />
            <br />
            <RevealWords text="to" delay={0.15} />
            <span className="text-blue-600">
              <RevealWords text="show off." delay={0.2} />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: EASE }}
            className="mt-6 max-w-md text-base leading-relaxed text-ink-soft"
          >
            Handmade soft-gel press-ons, made in Ghana. Grab a ready-made set that ships
            right away, or have one painted just for you in {SITE.turnaroundDays} days.
            Durable, reusable, and yours.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <Link
                href="/shop"
                data-cursor="hide"
                className="group inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-4 font-display text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-shadow hover:shadow-xl hover:shadow-blue-600/35"
              >
                Shop ready-made sets
                <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Magnetic>

            <Magnetic strength={10}>
              <a
                href={buildWhatsAppUrl(ENQUIRY_MESSAGES.custom)}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hide"
                className="glass inline-flex items-center gap-2 rounded-full px-6 py-4 font-display text-sm font-semibold text-ink transition hover:bg-white/80"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                Ask about a custom set
              </a>
            </Magnetic>
          </motion.div>
        </div>

        {/* Product stage — six sets orbiting, each rotating to the front in turn. */}
        <div
          ref={stageRef}
          onPointerMove={onMove}
          onPointerLeave={reset}
          className="relative z-10 mx-auto w-full max-w-[540px]"
          style={{ perspective: 1200 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: EASE }}
            style={reduced || !fine ? undefined : { rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' }}
          >
            <HeroNailCycle />
          </motion.div>

          {/* Price badge, echoing the reference design's circular tag. Sits
              outside the tilt wrapper so it stays pinned while the ring turns. */}
          <motion.div
            initial={{ scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: -8 }}
            transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 0.9 }}
            className="pointer-events-none absolute -left-2 -top-2 z-20 grid h-20 w-20 place-items-center rounded-full bg-ink text-center text-white shadow-xl sm:h-24 sm:w-24"
          >
            <span className="px-2">
              <span className="block font-display text-[9px] font-medium uppercase tracking-[0.14em] text-white/60">
                Sets from
              </span>
              <span className="block font-display text-lg font-bold leading-tight sm:text-xl">
                {formatPrice(CHEAPEST_SET)}
              </span>
            </span>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="mt-10 flex justify-center lg:mt-2"
      >
        <motion.span
          animate={reduced ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-soft/70"
        >
          Scroll
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M12 5v14M6 13l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.span>
      </motion.div>
    </section>
  )
}
