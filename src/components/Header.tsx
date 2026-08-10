'use client'

import { AnimatePresence, motion, useAnimate, useMotionValueEvent, useScroll } from 'motion/react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Logo } from './brand/Logo'
import { BagIcon } from './icons'
import { useBag } from './bag/BagProvider'
import { SPRING, SPRING_SNAPPY } from '@/lib/motion'

const NAV = [
  // "Available now" rather than "Shop": the catalogue is the ready-made stock
  // that ships immediately, as distinct from /custom.
  { href: '/shop', label: 'Available now' },
  { href: '/custom', label: 'Custom' },
  { href: '/sizing', label: 'Sizing' },
  { href: '/how-to', label: 'How to' },
  { href: '/wholesale', label: 'Wholesale' },
  { href: '/about', label: 'About' },
]

export function Header() {
  const { count, open, lastAdded } = useBag()
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [bagScope, animateBag] = useAnimate()

  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 24))

  // Wiggle the bag icon whenever something lands in it. Driven imperatively:
  // the animation is an external system to update, not React state to hold.
  useEffect(() => {
    if (!lastAdded || !bagScope.current) return
    animateBag(bagScope.current, { rotate: [0, -12, 10, -6, 0] }, { duration: 0.55 })
  }, [lastAdded, animateBag, bagScope])

  return (
    <>
      <motion.header
        initial={false}
        animate={{
          backgroundColor: scrolled ? 'rgba(247,248,251,0.72)' : 'rgba(247,248,251,0)',
          borderColor: scrolled ? 'rgba(14,14,16,0.08)' : 'rgba(14,14,16,0)',
          paddingTop: scrolled ? 10 : 18,
          paddingBottom: scrolled ? 10 : 18,
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-30 border-b backdrop-blur-xl"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" aria-label="Nailed by B — home" data-cursor="hide">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {NAV.map((item) => {
              const active = pathname.startsWith(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-cursor="hide"
                  className="relative px-4 py-2 font-display text-[13px] font-semibold uppercase tracking-[0.1em] text-ink-soft transition-colors hover:text-ink"
                >
                  {active && (
                    // layoutId makes the pill slide between items rather than
                    // cross-fading, which is the whole effect.
                    <motion.span
                      layoutId="nav-pill"
                      transition={SPRING}
                      className="absolute inset-0 rounded-full bg-white/70 shadow-sm"
                    />
                  )}
                  <span className={`relative ${active ? 'text-ink' : ''}`}>{item.label}</span>
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <motion.button
              ref={bagScope}
              onClick={open}
              whileTap={{ scale: 0.92 }}
              data-cursor="hide"
              aria-label={`Open bag${count ? `, ${count} item${count > 1 ? 's' : ''}` : ''}`}
              className="relative rounded-full p-2.5 text-ink transition hover:bg-white/60"
            >
              <BagIcon className="h-5 w-5" />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={SPRING_SNAPPY}
                    className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-blue-600 px-1 text-[11px] font-bold text-white"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <button
              onClick={() => setMenuOpen((v) => !v)}
              data-cursor="hide"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="rounded-full p-2.5 text-ink transition hover:bg-white/60 md:hidden"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                <motion.path
                  animate={menuOpen ? { d: 'M6 6L18 18' } : { d: 'M4 8h16' }}
                  strokeLinecap="round"
                />
                <motion.path
                  animate={menuOpen ? { d: 'M18 6L6 18' } : { d: 'M4 16h16' }}
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu: blob wipe + staggered links. */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: 'circle(0% at 92% 5%)' }}
            animate={{ clipPath: 'circle(150% at 92% 5%)' }}
            exit={{ clipPath: 'circle(0% at 92% 5%)' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-20 bg-paper md:hidden"
          >
            <nav className="flex h-full flex-col justify-center gap-2 px-8">
              {NAV.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={item.href}
                    // Closed here rather than in an effect on `pathname`: the
                    // click is the event, and tapping the current route should
                    // close the menu too.
                    onClick={() => setMenuOpen(false)}
                    className="block py-3 font-display text-3xl font-bold tracking-tight text-ink"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
