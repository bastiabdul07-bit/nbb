'use client'

import { motion, useMotionValue, useSpring } from 'motion/react'
import { useRef, type ReactNode } from 'react'
import { useFinePointer, useReducedMotion } from './useReducedMotion'

type Props = {
  children: ReactNode
  className?: string
  /** How far the element is allowed to travel toward the pointer, in px. */
  strength?: number
}

/**
 * Wraps a control so it leans toward the cursor while the pointer is over it,
 * then springs back. Pointer-only: on touch it renders as a plain span.
 */
export function Magnetic({ children, className, strength = 14 }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduced = useReducedMotion()
  const fine = useFinePointer()

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 240, damping: 18, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 240, damping: 18, mass: 0.5 })

  const enabled = fine && !reduced

  function onMove(e: React.PointerEvent) {
    if (!enabled || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    // Offset from the element's centre, scaled to `strength` at the edges.
    x.set(((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * strength)
    y.set(((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * strength)
  }

  function reset() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.span
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={enabled ? { x: sx, y: sy } : undefined}
      className={`inline-block ${className ?? ''}`}
    >
      {children}
    </motion.span>
  )
}
