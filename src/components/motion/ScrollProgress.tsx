'use client'

import { motion, useScroll, useSpring } from 'motion/react'

/** Thin blue line across the top showing how far through the page you are. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 })

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-40 h-[3px] origin-left bg-gradient-to-r from-blue-300 via-blue-600 to-blue-700"
    />
  )
}
