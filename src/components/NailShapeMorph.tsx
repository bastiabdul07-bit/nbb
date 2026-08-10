'use client'

import { motion } from 'motion/react'
import { SHAPES, type Shape } from '@/data/options'
import { SPRING } from '@/lib/motion'
import { SHAPE_PATHS } from '@/lib/nail-shapes'

/** Shape picker with a live SVG preview that morphs between shapes. */
export function NailShapePreview({ shape, className }: { shape: Shape; className?: string }) {
  return (
    <svg viewBox="0 0 80 100" className={className} aria-hidden>
      <defs>
        <linearGradient id="nail-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-blue-300)" />
          <stop offset="100%" stopColor="var(--color-blue-600)" />
        </linearGradient>
      </defs>
      <motion.path
        d={SHAPE_PATHS[shape]}
        animate={{ d: SHAPE_PATHS[shape] }}
        transition={{ type: 'spring', stiffness: 180, damping: 22 }}
        fill="url(#nail-grad)"
      />
      {/* Gloss streak. */}
      <motion.path
        d="M32 22 C29 34 28 50 28 70"
        animate={{ d: 'M32 22 C29 34 28 50 28 70' }}
        stroke="white"
        strokeOpacity="0.5"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

/**
 * Segmented control. The selected background is a shared `layoutId`, so it
 * slides between options instead of cross-fading.
 */
export function ShapeSelector({
  shapes,
  value,
  onChange,
  layoutId = 'shape-pill',
}: {
  shapes: readonly Shape[]
  value: Shape
  onChange: (s: Shape) => void
  layoutId?: string
}) {
  return (
    <div className="inline-flex flex-wrap gap-1 rounded-full border border-ink/10 bg-white/60 p-1">
      {shapes.map((s) => (
        <button
          key={s}
          onClick={() => onChange(s)}
          data-cursor="hide"
          aria-pressed={value === s}
          className="relative rounded-full px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.08em] transition-colors"
        >
          {value === s && (
            <motion.span
              layoutId={layoutId}
              transition={SPRING}
              className="absolute inset-0 rounded-full bg-ink"
            />
          )}
          <span className={`relative ${value === s ? 'text-white' : 'text-ink-soft'}`}>{s}</span>
        </button>
      ))}
    </div>
  )
}

export { SHAPES }
