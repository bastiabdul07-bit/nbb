'use client'

import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'motion/react'
import { useEffect } from 'react'
import { useFinePointer, useReducedMotion } from './useReducedMotion'

/**
 * The soft blurred gradient wash the whole site sits on, in the brand's blues.
 *
 * Four blurred blobs drift on long CSS keyframes (cheap, compositor-only) and
 * are additionally parallaxed by scroll and pointer position. Fixed and
 * pointer-events-none, so it never interferes with the content above it.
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
      {/* Base wash so the blobs always sit on something warm rather than pure white. */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_-10%,#ffffff_0%,#f2f5fc_45%,#e8eefa_100%)]" />

      <motion.div
        style={{ x: near, y: nearY, top: '-10%', left: '-5%' }}
        className="mesh-blob animate-drift-a h-[52vw] w-[52vw] bg-blue-300/55"
      />
      <motion.div
        style={{ x: far, y: farY, top: '18%', right: '-12%' }}
        className="mesh-blob animate-drift-b h-[46vw] w-[46vw] bg-blue-600/22"
      />
      <motion.div
        style={{ x: near, y: scrollShift, bottom: '-18%', left: '18%' }}
        className="mesh-blob animate-drift-b h-[48vw] w-[48vw] bg-blue-200/60"
      />
      <motion.div
        style={{ x: far, y: farY, top: '52%', left: '38%' }}
        className="mesh-blob animate-drift-a h-[30vw] w-[30vw] bg-white/70"
      />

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
