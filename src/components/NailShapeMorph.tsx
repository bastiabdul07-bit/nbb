'use client'

import { motion } from 'motion/react'
import { useId } from 'react'
import { SHAPES, type Length, type Shape } from '@/data/options'
import { SPRING } from '@/lib/motion'
import { VIEW_BOX, nailPath, tipY } from '@/lib/nail-shapes'

const r = (n: number) => Math.round(n * 10) / 10

/**
 * Live preview that morphs between shapes AND lengths. Every outline shares one
 * path grammar, so a change of either interpolates rather than snapping.
 */
export function NailShapePreview({
  shape,
  length = 'Medium',
  className,
}: {
  shape: Shape
  length?: Length
  className?: string
}) {
  // Ids must be unique per instance - two previews on a page would otherwise
  // share one gradient and one clip, and the second would inherit the first's.
  const uid = useId().replace(/:/g, '')
  const d = nailPath(shape, length)

  // The gloss tracks the real tip, which depends on shape as well as length now
  // that tapered shapes run longer. It also leans toward the centre line as it
  // rises, following the taper instead of running straight up into the edge.
  const top = Math.min(58, tipY(shape, length) + 16)
  const mid = (f: number) => r(top + (72 - top) * f)
  const gloss = `M36 ${r(top)} C33 ${mid(0.35)} 29 ${mid(0.72)} 28 72`

  return (
    <svg viewBox={VIEW_BOX} className={className} aria-hidden>
      <defs>
        <linearGradient id={`nail-grad-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-blue-300)" />
          <stop offset="100%" stopColor="var(--color-blue-600)" />
        </linearGradient>
        {/*
          Clipping the gloss to the nail itself, rather than hand-fitting its
          coordinates per shape. A stiletto is only a few units wide near the
          tip, so any streak wide enough to read lower down will overhang up
          there. Clipping makes that impossible for every shape and length.
        */}
        <clipPath id={`nail-clip-${uid}`}>
          <path d={d} />
        </clipPath>
      </defs>
      <motion.path
        d={d}
        animate={{ d }}
        transition={{ type: 'spring', stiffness: 180, damping: 22 }}
        fill={`url(#nail-grad-${uid})`}
      />
      {/* Gloss streak. */}
      <g clipPath={`url(#nail-clip-${uid})`}>
        <motion.path
          d={gloss}
          animate={{ d: gloss }}
          transition={{ type: 'spring', stiffness: 180, damping: 22 }}
          stroke="white"
          strokeOpacity="0.5"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
      </g>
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
