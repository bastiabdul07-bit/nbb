'use client'

import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'motion/react'
import { useEffect } from 'react'
import { Clouds } from './Clouds'
import { useFinePointer, useReducedMotion } from './useReducedMotion'

/**
 * The sky the whole site sits on.
 *
 * Three layers, back to front:
 *   1. a vertical gradient — cool blue at the top easing to a warm horizon,
 *      which is what stops a blue page from feeling cold;
 *   2. soft colour blooms in peach, lilac, mint and blue, drifting slowly and
 *      parallaxing with scroll and pointer. These are the pops of colour, kept
 *      heavily blurred so they read as light rather than as shapes;
 *   3. drifting clouds.
 *
 * Fixed and pointer-events-none, so it never interferes with content above it.
 */
export function MeshBackground() {
  const reduced = useReducedMotion()
  const fine = useFinePointer()

  // Pointer parallax, normalised to roughly -1..1 around the viewport centre.
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 40, damping: 20 })
  const sy = useSpring(py, { stiffness: 40, damping: 20 })

  useEffect(() => {
    if (reduced || !fine) return
    const onMove = (e: PointerEvent) => {
      px.set((e.clientX / window.innerWidth - 0.5) * 2)
      py.set((e.clientY / window.innerHeight - 0.5) * 2)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [px, py, reduced, fine])

  const { scrollYProgress } = useScroll()
  const scrollShift = useTransform(scrollYProgress, [0, 1], [0, -160])

  const near = useTransform(sx, (v) => v * 40)
  const nearY = useTransform(sy, (v) => v * 40)
  const far = useTransform(sx, (v) => v * -18)
  const farY = useTransform(sy, (v) => v * -18)

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Sky: cool at the top, warming toward the horizon. */}
      <div className="absolute inset-0 bg-[linear-gradient(178deg,#dbe9fb_0%,#eaf1fd_28%,#f6f7fc_58%,#fdf1e8_88%,#fdeee1_100%)]" />

      {/* Colour blooms. Blurred past recognition on purpose — they tint the
          light rather than sitting on the page as shapes. */}
      <motion.div
        style={{ x: near, y: nearY, top: '-12%', left: '-6%' }}
        className="mesh-blob animate-drift-a h-[52vw] w-[52vw] bg-blue-300/50"
      />
      <motion.div
        style={{ x: far, y: farY, top: '8%', right: '-10%' }}
        className="mesh-blob animate-drift-b h-[42vw] w-[42vw] bg-lilac-300/45"
      />
      <motion.div
        style={{ x: near, y: scrollShift, top: '46%', left: '-8%' }}
        className="mesh-blob animate-drift-b h-[40vw] w-[40vw] bg-mint-200/45"
      />
      <motion.div
        style={{ x: far, y: farY, bottom: '-14%', right: '4%' }}
        className="mesh-blob animate-drift-a h-[48vw] w-[48vw] bg-peach-300/50"
      />
      <motion.div
        style={{ x: near, y: nearY, bottom: '2%', left: '26%' }}
        className="mesh-blob animate-drift-b h-[30vw] w-[30vw] bg-blush-200/45"
      />

      <Clouds />

      {/* A whisper of grain stops the large blurred areas from banding. */}
      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  )
}
