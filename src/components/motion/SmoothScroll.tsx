'use client'

import Lenis from 'lenis'
import { useEffect } from 'react'
import { useReducedMotion } from './useReducedMotion'

/**
 * Momentum scrolling. Mounted once in the root layout.
 *
 * Lenis is skipped entirely under reduced motion - hijacking the scroll is
 * exactly what that preference is asking us not to do.
 */
export function SmoothScroll() {
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.6,
    })

    let frame = 0
    const raf = (time: number) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
    }
  }, [reduced])

  return null
}
