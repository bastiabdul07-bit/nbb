'use client'

import { animate, useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from './useReducedMotion'

/**
 * Counts from 0 to `value` the first time it scrolls into view.
 * Used for price badges and stats.
 */
export function CountUp({
  value,
  duration = 1.2,
  format = (n: number) => Math.round(n).toLocaleString('en-GH'),
  className,
}: {
  value: number
  duration?: number
  format?: (n: number) => string
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduced = useReducedMotion()
  const [animated, setAnimated] = useState(0)

  useEffect(() => {
    if (!inView || reduced) return
    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: setAnimated,
    })
    return () => controls.stop()
  }, [inView, value, duration, reduced])

  // Derived rather than stored: under reduced motion, or before the element has
  // scrolled into view, there's nothing to animate - so no state to set.
  const display = reduced ? value : animated

  return (
    <span ref={ref} className={className}>
      {format(display)}
    </span>
  )
}
