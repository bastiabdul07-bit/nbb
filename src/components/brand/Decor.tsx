'use client'

import { motion } from 'motion/react'
import { LogoMark } from './Logo'
import { useReducedMotion } from '../motion/useReducedMotion'

/**
 * The floating scatter elements. The reference design orbits its hero with
 * leaves, tomato slices and seeds; the equivalent here is loose nail tips,
 * rhinestones and the polish bottle.
 *
 * Drawn as SVG rather than cut out from photos: crisp at any size, a couple of
 * hundred bytes each, and tintable from the theme.
 */

export function NailTip({ className, shape = 'almond' }: { className?: string; shape?: 'almond' | 'coffin' | 'square' }) {
  const paths = {
    // Rounded point.
    almond: 'M12 1c5 0 9 6 9 13 0 6-4 9-9 9s-9-3-9-9C3 7 7 1 12 1Z',
    // Tapered with a flat tip, curved off at the cuticle like the others.
    coffin: 'M7 1h10l3 13-1.4 7C18.2 22.9 15.4 23.6 12 23.6s-6.2-.7-6.6-2.6L4 14 7 1Z',
    // Straight sides, soft corners.
    square: 'M6 1h12a2 2 0 0 1 2 2v17a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V3a2 2 0 0 1 2-2Z',
  }
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d={paths[shape]} fill="currentColor" />
      {/* Gloss streak, so it reads as a lacquered nail rather than a blob. */}
      <path d="M9 4c-1.6 2-2.4 5-2.2 8.4" stroke="white" strokeOpacity="0.55" strokeWidth="1.4" strokeLinecap="round" fill="none" />
    </svg>
  )
}

export function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      {/* Four-point star: the classic rhinestone glint. */}
      <path d="M12 0c.6 6.4 5 10.8 12 12-7 1.2-11.4 5.6-12 12-.6-6.4-5-10.8-12-12C7 10.8 11.4 6.4 12 0Z" fill="currentColor" />
    </svg>
  )
}

export function Gem({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M12 2 22 9l-10 13L2 9Z" fill="currentColor" />
      <path d="M12 2 22 9H2Z" fill="white" fillOpacity="0.28" />
    </svg>
  )
}

type FloatSpec = {
  className: string
  el: 'tip-almond' | 'tip-coffin' | 'tip-square' | 'sparkle' | 'gem' | 'bottle'
  /** Seconds for the idle bob. */
  dur: number
  delay: number
  rotate: number
}

function render(el: FloatSpec['el']) {
  switch (el) {
    case 'tip-almond':
      return <NailTip shape="almond" className="h-full w-full" />
    case 'tip-coffin':
      return <NailTip shape="coffin" className="h-full w-full" />
    case 'tip-square':
      return <NailTip shape="square" className="h-full w-full" />
    case 'sparkle':
      return <Sparkle className="h-full w-full" />
    case 'gem':
      return <Gem className="h-full w-full" />
    case 'bottle':
      return <LogoMark className="h-full w-full" />
  }
}

/**
 * Scatters the decorative elements around a section. Absolutely positioned and
 * inert, so it can be dropped into any `relative` container.
 */
export function FloatingDecor({ specs }: { specs: readonly FloatSpec[] }) {
  const reduced = useReducedMotion()

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {specs.map((s, i) => (
        <motion.div
          key={i}
          className={`absolute ${s.className}`}
          initial={{ opacity: 0, scale: 0.6, rotate: s.rotate }}
          whileInView={{ opacity: 1, scale: 1, rotate: s.rotate }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8, delay: s.delay, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="h-full w-full"
            style={
              reduced
                ? undefined
                : { animation: `float-y ${s.dur}s ease-in-out ${s.delay}s infinite` }
            }
          >
            {render(s.el)}
          </div>
        </motion.div>
      ))}
    </div>
  )
}

/**
 * Preset scatter for the hero. Deliberately spread across the palette — one
 * element per hue — so the colour reads as intentional rather than as a blue
 * page with stray accents.
 */
export const HERO_DECOR: readonly FloatSpec[] = [
  { className: 'left-[6%] top-[18%] h-10 w-10 text-blue-600/80', el: 'tip-almond', dur: 6, delay: 0.1, rotate: -18 },
  { className: 'left-[14%] bottom-[16%] h-7 w-7 text-lilac-500/85', el: 'gem', dur: 7.5, delay: 0.35, rotate: 12 },
  { className: 'right-[8%] top-[12%] h-8 w-8 text-gold', el: 'sparkle', dur: 5.5, delay: 0.2, rotate: 0 },
  { className: 'right-[16%] bottom-[22%] h-11 w-11 text-peach-400', el: 'tip-coffin', dur: 6.8, delay: 0.5, rotate: 24 },
  { className: 'left-[46%] top-[6%] h-6 w-6 text-mint-500/80', el: 'sparkle', dur: 8, delay: 0.65, rotate: 0 },
  { className: 'left-[2%] top-[52%] h-6 w-6 text-blush-300', el: 'gem', dur: 6.4, delay: 0.9, rotate: -8 },
  { className: 'right-[38%] bottom-[8%] h-9 w-9', el: 'bottle', dur: 7, delay: 0.8, rotate: -12 },
]
