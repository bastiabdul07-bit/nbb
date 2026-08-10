'use client'

import { motion } from 'motion/react'
import { useReducedMotion } from '../motion/useReducedMotion'
import { HAND_POSE_PATH, HAND_POSE_VIEW_BOX } from './handPose'

/**
 * The flourish on "Pose" at the top of the how-to page: gold sparkles that
 * twinkle on and around the word, and a hand posed the way you'd hold it for a
 * nail photo.
 *
 * Both are inline SVG in the same vector language as the logo and the scattered
 * decor, so they stay crisp at any size and pick up the brand tokens.
 */

/** Where each sparkle sits relative to the word, as a % of its box. */
const SPARKLES = [
  { left: -6, top: -18, size: 15, delay: 0, dur: 2.4 },
  { left: 22, top: -34, size: 10, delay: 0.5, dur: 2.9 },
  { left: 52, top: -22, size: 12, delay: 1.1, dur: 2.6 },
  { left: 88, top: -30, size: 16, delay: 0.3, dur: 3.1 },
  // On the word itself, not only around it.
  { left: 12, top: 34, size: 9, delay: 1.6, dur: 2.7 },
  { left: 68, top: 46, size: 11, delay: 0.9, dur: 2.5 },
  { left: 102, top: 12, size: 13, delay: 1.9, dur: 2.8 },
  { left: 40, top: 78, size: 10, delay: 2.2, dur: 3.0 },
]

/** Four-point star: the classic rhinestone glint, same mark as the page decor. */
function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 0c.6 6.4 5 10.8 12 12-7 1.2-11.4 5.6-12 12-.6-6.4-5-10.8-12-12C7 10.8 11.4 6.4 12 0Z" />
    </svg>
  )
}

/**
 * Wraps a word so sparkles can be positioned against it. The word stays plain
 * text in the DOM, so the heading still reads normally to a screen reader and
 * the sparkles are decorative only.
 */
export function SparkleWord({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion()

  return (
    <span className="relative inline-block">
      {children}
      <span aria-hidden className="pointer-events-none absolute inset-0">
        {SPARKLES.map((s, i) => (
          <motion.span
            key={i}
            className="absolute text-gold"
            style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size }}
            initial={reduced ? { opacity: 0.55, scale: 1 } : { opacity: 0, scale: 0.4 }}
            animate={
              reduced
                ? { opacity: 0.55, scale: 1 }
                : { opacity: [0, 1, 0], scale: [0.4, 1, 0.4], rotate: [0, 90] }
            }
            transition={
              reduced
                ? undefined
                : { duration: s.dur, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }
            }
          >
            <Star className="h-full w-full" />
          </motion.span>
        ))}
      </span>
    </span>
  )
}

/**
 * A hand held the way you'd hold it to show a set off, from the supplied line
 * art. Takes currentColor, so it is coloured by the class on it.
 */
export function PosingHand({ className }: { className?: string }) {
  const reduced = useReducedMotion()

  return (
    <motion.svg
      viewBox={HAND_POSE_VIEW_BOX}
      className={className}
      aria-hidden
      initial={reduced ? undefined : { opacity: 0, y: 12, rotate: -5 }}
      animate={reduced ? undefined : { opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <path d={HAND_POSE_PATH} fill="currentColor" />
    </motion.svg>
  )
}
