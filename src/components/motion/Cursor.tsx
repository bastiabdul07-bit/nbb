'use client'

import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'
import { useFinePointer, useReducedMotion } from './useReducedMotion'

/**
 * Desktop-only custom cursor: a solid dot with a lagging ring.
 *
 * Elements opt into states via data attributes, so no component needs to know
 * this exists:
 *   data-cursor="view"  -> ring expands and shows a label
 *   data-cursor="hide"  -> ring collapses (over buttons, which have their own hover)
 */
export function Cursor() {
  const reduced = useReducedMotion()
  const fine = useFinePointer()
  const enabled = fine && !reduced

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 220, damping: 26, mass: 0.6 })
  const ringY = useSpring(y, { stiffness: 220, damping: 26, mass: 0.6 })

  const [state, setState] = useState<'default' | 'view' | 'hide'>('default')
  const [down, setDown] = useState(false)

  useEffect(() => {
    if (!enabled) return
    document.body.classList.add('has-custom-cursor')

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)

      const el = (e.target as Element | null)?.closest?.('[data-cursor]')
      const next = el?.getAttribute('data-cursor')
      setState(next === 'view' || next === 'hide' ? next : 'default')
    }
    const onDown = () => setDown(true)
    const onUp = () => setDown(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)

    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  const ringSize = state === 'view' ? 76 : state === 'hide' ? 0 : 34

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]">
      <motion.div
        style={{ x, y }}
        className="absolute -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-ink"
      />
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="absolute flex items-center justify-center"
      >
        <motion.div
          animate={{ width: ringSize, height: ringSize, opacity: state === 'hide' ? 0 : 1, scale: down ? 0.85 : 1 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          // -50%/-50% keeps the ring centred on the pointer while its size
          // springs, which a computed margin would only do after each rerender.
          className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ink/25 bg-white/20 backdrop-blur-[1px]"
        >
          <AnimatePresence>
            {state === 'view' && (
              <motion.span
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink"
              >
                View
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  )
}
