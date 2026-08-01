'use client'

import { motion } from 'motion/react'
import { SHAPES, type Shape } from '@/data/options'
import { SPRING } from '@/lib/motion'

/**
 * Shape picker with a live SVG preview that morphs between shapes.
 *
 * All four paths deliberately use the SAME command sequence and point count
 * (M, C, C, C, Z) so the renderer can interpolate between them — mismatched
 * path grammars would snap instead of morph.
 */
const SHAPE_PATHS: Record<Shape, string> = {
  //         start        upper curve            tip curve             lower curve
  Square: 'M22 92 C22 60 22 34 22 16 C22 10 30 8 40 8 C50 8 58 10 58 16 C58 34 58 60 58 92 Z',
  Almond: 'M22 92 C22 60 24 40 30 24 C33 14 36 8 40 8 C44 8 47 14 50 24 C56 40 58 60 58 92 Z',
  // Almond tapered to a softly squared-off tip rather than a point.
  Almondetto: 'M22 92 C22 60 24 40 29 22 C31 13 34 10 40 10 C46 10 49 13 51 22 C56 40 58 60 58 92 Z',
  Coffin: 'M22 92 C22 60 25 36 28 16 C29 10 33 8 40 8 C47 8 51 10 52 16 C55 36 58 60 58 92 Z',
  Stiletto: 'M22 92 C22 60 27 38 34 20 C36 12 38 8 40 8 C42 8 44 12 46 20 C53 38 58 60 58 92 Z',
}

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
