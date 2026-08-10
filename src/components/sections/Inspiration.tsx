'use client'

import { motion } from 'motion/react'
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { INSPIRATION } from '@/data/inspiration'
import { SITE } from '@/data/site'
import { InspirationCard } from '../InspirationCard'
import { Reveal } from '../motion/Reveal'
import { SectionHeading } from '../SectionHeading'
import { SPRING_SNAPPY } from '@/lib/motion'
import { ArrowIcon } from '../icons'

/**
 * The reference design's "Top List" rail, repurposed.
 *
 * These are custom sets already made for other customers — shown as a starting
 * point rather than stock. Implemented as a native scroll-snap rail so it keeps
 * touch momentum and stays keyboard accessible; the arrows just scroll it.
 */
export function Inspiration({
  /** Hidden on /custom, where the form above already is the call to action. */
  showCta = true,
}: {
  showCta?: boolean
} = {}) {
  const railRef = useRef<HTMLDivElement>(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  const sync = useCallback(() => {
    const el = railRef.current
    if (!el) return
    setAtStart(el.scrollLeft < 8)
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8)
  }, [])

  useEffect(() => {
    const el = railRef.current
    if (!el) return
    sync()
    el.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    return () => {
      el.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
    }
  }, [sync])

  function scrollBy(dir: 1 | -1) {
    const el = railRef.current
    if (!el) return
    const card = el.querySelector<HTMLElement>('[data-card]')
    const step = card ? card.offsetWidth + 24 : el.clientWidth * 0.8
    el.scrollBy({ left: step * dir, behavior: 'smooth' })
  }

  return (
    <section className="relative mt-32 sm:mt-40">
      <SectionHeading
        eyebrow="Custom sets"
        title="Need inspiration?"
        subtitle={`Every set here was painted for someone else. Request one as it is, change the shape and colours, or bring your nail dreams to life — custom sets take ${SITE.turnaroundDays} days.`}
        centered
      />

      <div className="relative mt-12">
        <div
          ref={railRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 pt-2 sm:px-8"
        >
          {INSPIRATION.map((design, i) => (
            <div key={design.slug} data-card className="w-[76vw] shrink-0 snap-center sm:w-[300px]">
              <Reveal delay={i * 0.05}>
                <InspirationCard design={design} />
              </Reveal>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-center gap-3">
          <RailButton dir={-1} disabled={atStart} onClick={() => scrollBy(-1)} />
          <RailButton dir={1} disabled={atEnd} onClick={() => scrollBy(1)} />
        </div>

        <div className={`mt-8 flex flex-wrap justify-center gap-2.5 ${showCta ? '' : 'hidden'}`}>
          <Link
            href="/custom"
            data-cursor="hide"
            className="group inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 font-display text-sm font-semibold text-white shadow-lg shadow-blue-600/25"
          >
            Design your own
            <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link
            href="/shop"
            data-cursor="hide"
            className="glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-display text-sm font-semibold text-ink transition hover:bg-white/85"
          >
            Or shop ready-made
          </Link>
        </div>
      </div>
    </section>
  )
}

function RailButton({ dir, disabled, onClick }: { dir: 1 | -1; disabled: boolean; onClick: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.12 }}
      whileTap={{ scale: disabled ? 1 : 0.9 }}
      transition={SPRING_SNAPPY}
      data-cursor="hide"
      aria-label={dir === 1 ? 'Next designs' : 'Previous designs'}
      className="grid h-12 w-12 place-items-center rounded-full bg-blue-600 text-white shadow-lg shadow-blue-600/25 transition-opacity disabled:opacity-25 disabled:shadow-none"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
        <path
          d={dir === 1 ? 'M9 5l7 7-7 7' : 'M15 5l-7 7 7 7'}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </motion.button>
  )
}
