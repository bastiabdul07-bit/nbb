import type { Transition, Variants } from 'motion/react'

/** Shared springs, so every moving thing on the site feels like one object. */
export const SPRING: Transition = { type: 'spring', stiffness: 260, damping: 30 }
export const SPRING_SOFT: Transition = { type: 'spring', stiffness: 140, damping: 22 }
export const SPRING_SNAPPY: Transition = { type: 'spring', stiffness: 420, damping: 26 }

export const EASE = [0.22, 1, 0.36, 1] as const

/** Parent that staggers its children in as it enters the viewport. */
export const stagger = (delayChildren = 0, staggerChildren = 0.08): Variants => ({
  hidden: {},
  show: { transition: { delayChildren, staggerChildren } },
})

export const riseIn: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, ease: EASE } },
}

/** Word-by-word headline reveal from behind a mask. */
export const wordMask: Variants = {
  hidden: { y: '110%' },
  show: { y: 0, transition: { duration: 0.8, ease: EASE } },
}
