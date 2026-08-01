'use client'

import { useReducedMotion } from './useReducedMotion'

/**
 * Infinite horizontal ticker. The track holds the children twice and slides
 * exactly -50%, so the loop point is seamless.
 */
export function Marquee({
  items,
  speed = 32,
  reverse = false,
  className,
}: {
  items: readonly string[]
  /** Seconds for one full cycle. Higher is slower. */
  speed?: number
  reverse?: boolean
  className?: string
}) {
  const reduced = useReducedMotion()
  const doubled = [...items, ...items]

  return (
    <div className={`group relative overflow-hidden ${className ?? ''}`} aria-hidden>
      {/* Feather the ends so items enter and leave rather than popping. */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-paper to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-paper to-transparent" />

      <div
        className="flex w-max items-center gap-10 group-hover:[animation-play-state:paused]"
        style={
          reduced
            ? undefined
            : {
                animation: `marquee ${speed}s linear infinite`,
                animationDirection: reverse ? 'reverse' : 'normal',
              }
        }
      >
        {doubled.map((item, i) => (
          <span key={i} className="flex shrink-0 items-center gap-10">
            <span className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-ink-soft">
              {item}
            </span>
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
          </span>
        ))}
      </div>
    </div>
  )
}
