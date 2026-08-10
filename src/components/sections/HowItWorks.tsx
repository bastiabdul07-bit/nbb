'use client'

import { motion } from 'motion/react'
import { HOW_IT_WORKS } from '@/data/site'
import { SectionHeading } from '../SectionHeading'
import { useReducedMotion } from '../motion/useReducedMotion'
import { SPRING } from '@/lib/motion'
import { accentAt } from '@/lib/accents'

/**
 * Step icons, drawn as raw path data so each stroke can be animated with
 * `pathLength` - Motion handles the stroke-dasharray/offset maths, but only on
 * the path elements themselves, which is why these aren't the shared icons.
 */
const ICON_PATHS: readonly (readonly string[])[] = [
  // Pick - a polish bottle
  ['M11 5h10a2 2 0 0 1 2 2v14a6 6 0 0 1-6 6h-2a6 6 0 0 1-6-6V7a2 2 0 0 1 2-2Z', 'M9 13h14'],
  // Measure - a ruler
  ['M3 11h26a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2Z', 'M8 11v5M14 11v7M20 11v5M26 11v7'],
  // Send - a chat bubble
  ['M27 15.5c0 5.2-4.9 9.5-11 9.5a13 13 0 0 1-3.3-.4L6 27l1.6-4.6A9 9 0 0 1 5 15.5C5 10.3 9.9 6 16 6s11 4.3 11 9.5Z'],
  // Delivered - a van
  ['M3 9h15v13H3z', 'M18 13h6l4 4v5h-10z', 'M9 21.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z', 'M23 21.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z'],
]

export function HowItWorks() {
  return (
    <section className="relative mt-32 sm:mt-40">
      <SectionHeading
        eyebrow="How it works"
        title="Four steps, no guesswork"
        subtitle="From picking a design to it arriving at your door."
        centered
      />

      <div className="mx-auto mt-14 grid max-w-7xl gap-5 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
        {HOW_IT_WORKS.map((step, i) => (
          <StepCard key={step.step} step={step} paths={ICON_PATHS[i]} index={i} />
        ))}
      </div>
    </section>
  )
}

function StepCard({
  step,
  paths,
  index,
}: {
  step: (typeof HOW_IT_WORKS)[number]
  paths: readonly string[]
  index: number
}) {
  const reduced = useReducedMotion()

  return (
    <motion.div
      initial="rest"
      whileHover="hover"
      className="glass group relative flex flex-col overflow-hidden rounded-[1.75rem] p-7"
      variants={{ rest: {}, hover: {} }}
      transition={SPRING}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ delay: index * 0.09, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col"
      >
        {/* Sheen sweep on hover. */}
        <motion.span
          aria-hidden
          variants={{ rest: { x: '-160%' }, hover: { x: '260%' } }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 skew-x-12 bg-gradient-to-r from-transparent via-white/55 to-transparent"
        />

        {/* Each step takes the next hue in the rotation, so the four cards
            read as a sequence rather than four identical blue boxes. */}
        <span
          className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 font-display text-[11px] font-bold tracking-[0.2em] ${
            accentAt(index).pill
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${accentAt(index).dot}`} />
          {step.step}
        </span>

        <svg
          viewBox="0 0 32 32"
          className="mt-5 h-9 w-9 text-ink"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          {paths.map((d, i) => (
            <motion.path
              key={i}
              d={d}
              initial={reduced ? { opacity: 0 } : { pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: reduced ? 0.3 : 1,
                delay: reduced ? 0 : 0.25 + index * 0.09 + i * 0.12,
                ease: 'easeInOut',
              }}
            />
          ))}
        </svg>

        <h3 className="mt-5 font-display text-lg font-bold text-ink">{step.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.body}</p>
      </motion.div>
    </motion.div>
  )
}
