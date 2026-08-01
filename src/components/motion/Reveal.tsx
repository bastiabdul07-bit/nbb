'use client'

import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { EASE } from '@/lib/motion'
import { useReducedMotion } from './useReducedMotion'

type Props = {
  children: ReactNode
  className?: string
  delay?: number
  /** Distance travelled on entry. */
  y?: number
  as?: 'div' | 'section' | 'li' | 'span'
}

/**
 * The site's single scroll-reveal primitive. Used everywhere so entrances are
 * consistent; degrades to an instant fade under reduced motion.
 */
export function Reveal({ children, className, delay = 0, y = 28, as = 'div' }: Props) {
  const reduced = useReducedMotion()
  const MotionTag = motion[as]

  return (
    <MotionTag
      className={className}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: reduced ? 0.3 : 0.75, ease: EASE, delay: reduced ? 0 : delay }}
    >
      {children}
    </MotionTag>
  )
}

/**
 * Headline reveal: each word rides up from behind its own overflow mask.
 * Splits on spaces, so it keeps normal text wrapping and stays selectable.
 */
export function RevealWords({
  text,
  className,
  delay = 0,
}: {
  text: string
  className?: string
  delay?: number
}) {
  const reduced = useReducedMotion()
  const words = text.split(' ')

  if (reduced) {
    return (
      <motion.span
        className={className}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.3 }}
      >
        {text}
      </motion.span>
    )
  }

  return (
    <motion.span
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delayChildren: delay, staggerChildren: 0.07 }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          // The word gap comes from mr-[0.25em], not whitespace: a trailing space
          // inside an overflow-hidden inline-block collapses. The pb/-mb pair
          // gives descenders room so the mask can't clip the tails of g, y and p.
          className="mr-[0.25em] -mb-[0.14em] inline-block overflow-hidden pb-[0.14em]"
          aria-hidden
        >
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: '110%' },
              show: { y: 0, transition: { duration: 0.8, ease: EASE } },
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.span>
  )
}
