'use client'

import { AnimatePresence, motion, useMotionValue } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { useFinePointer, useReducedMotion } from './useReducedMotion'
import { CURSOR_NAIL, NAIL_TIP } from '@/lib/nail-shapes'

/**
 * Desktop-only custom cursor: a stiletto nail tip trailing fairy dust.
 *
 * Elements opt into states via data attributes, so no component needs to know
 * this exists:
 *   data-cursor="view"  -> nail grows and shows a label
 *   data-cursor="hide"  -> nail shrinks (over buttons, which have their own hover)
 */

/** Rendered nail size, and the factor that maps the 80×100 shape box onto it. */
const NAIL_W = 30
const K = NAIL_W / 80
const TIP_X = NAIL_TIP.x * K
const TIP_Y = NAIL_TIP.y * K

/** Tilt that aims the tip up-left, the way a pointer arrow does. */
const TILT = -32

/* --- fairy dust ------------------------------------------------------------ */

/**
 * Glow colours as raw RGB triples, taken from the palette in globals.css.
 * Canvas can't read the CSS custom properties, so these are the one place in
 * the app where those hues are duplicated — keep them in step by hand.
 *
 * The pale steps, drawn additively — motes bloom where they overlap instead of
 * stacking into flat dots. Deliberately low-contrast against the light sky.
 */
const DUST: readonly [number, number, number][] = [
  [123, 163, 226], // blue-400
  [155, 131, 214], // lilac-500
  [88, 189, 164], // mint-500
  [242, 171, 122], // peach-400
  [232, 128, 154], // blush-500
  [232, 207, 135], // gold-soft
]

/** Px the pointer travels between motes. */
const SPAWN_STEP = 5
const MAX_MOTES = 220
const LIFE_MS = 900

type Mote = {
  x: number
  y: number
  vx: number
  vy: number
  born: number
  life: number
  size: number
  hue: readonly [number, number, number]
  star: boolean
  phase: number
  spin: number
}

const rand = (min: number, max: number) => min + Math.random() * (max - min)

function spawn(motes: Mote[], x: number, y: number, now: number, force = 1) {
  if (motes.length >= MAX_MOTES) return
  const angle = rand(0, Math.PI * 2)
  const speed = rand(0.05, 0.55) * force
  motes.push({
    x: x + rand(-3, 3),
    y: y + rand(-3, 3),
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed - rand(0, 0.12),
    born: now,
    life: LIFE_MS * rand(0.6, 1.3),
    size: rand(1, 2.6),
    hue: DUST[(Math.random() * DUST.length) | 0],
    // A minority are drawn as four-point sparkles; all-stars reads as clutter.
    star: Math.random() < 0.32,
    phase: rand(0, Math.PI * 2),
    spin: rand(-0.004, 0.004),
  })
}

function draw(ctx: CanvasRenderingContext2D, motes: Mote[], now: number, w: number, h: number) {
  ctx.clearRect(0, 0, w, h)
  // Additive blending is what makes overlapping motes bloom instead of muddy.
  ctx.globalCompositeOperation = 'lighter'

  for (let i = motes.length - 1; i >= 0; i--) {
    const m = motes[i]
    const t = (now - m.born) / m.life
    if (t >= 1) {
      motes.splice(i, 1)
      continue
    }

    m.x += m.vx
    m.y += m.vy
    m.vy += 0.012 // a touch of gravity, so dust settles rather than hangs
    m.vx *= 0.985
    m.vy *= 0.985

    // Fade in over the first tenth of life, out over the rest, and twinkle.
    const fade = Math.min(1, t * 10) * (1 - t) ** 1.6
    const twinkle = 0.65 + 0.35 * Math.sin(now * 0.012 + m.phase)
    const a = fade * twinkle
    if (a <= 0.01) continue

    const [r, g, b] = m.hue
    const radius = m.size * (1 + t * 1.2)

    const glow = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, radius * 3)
    glow.addColorStop(0, `rgba(${r},${g},${b},${a * 0.9})`)
    glow.addColorStop(0.4, `rgba(${r},${g},${b},${a * 0.28})`)
    glow.addColorStop(1, `rgba(${r},${g},${b},0)`)
    ctx.fillStyle = glow
    ctx.beginPath()
    ctx.arc(m.x, m.y, radius * 3, 0, Math.PI * 2)
    ctx.fill()

    if (m.star) {
      const len = radius * 2.6
      ctx.save()
      ctx.translate(m.x, m.y)
      ctx.rotate(m.phase + now * m.spin)
      ctx.strokeStyle = `rgba(255,255,255,${a * 0.75})`
      ctx.lineWidth = 0.8
      ctx.beginPath()
      ctx.moveTo(-len, 0)
      ctx.lineTo(len, 0)
      ctx.moveTo(0, -len)
      ctx.lineTo(0, len)
      ctx.stroke()
      ctx.restore()
    }

    ctx.fillStyle = `rgba(255,255,255,${a * 0.85})`
    ctx.beginPath()
    ctx.arc(m.x, m.y, Math.max(0.5, m.size * 0.32), 0, Math.PI * 2)
    ctx.fill()
  }

  ctx.globalCompositeOperation = 'source-over'
}

export function Cursor() {
  const reduced = useReducedMotion()
  const fine = useFinePointer()
  const enabled = fine && !reduced

  const x = useMotionValue(-200)
  const y = useMotionValue(-200)
  const opacity = useMotionValue(0)

  const canvasRef = useRef<HTMLCanvasElement>(null)

  const [state, setState] = useState<'default' | 'view' | 'hide'>('default')
  const [down, setDown] = useState(false)

  useEffect(() => {
    if (!enabled) return
    document.body.classList.add('has-custom-cursor')

    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    let w = 0
    let h = 0
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const motes: Mote[] = []
    let lastX = -1
    let lastY = -1
    let raf = 0

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      opacity.set(1)

      const el = (e.target as Element | null)?.closest?.('[data-cursor]')
      const next = el?.getAttribute('data-cursor')
      setState(next === 'view' || next === 'hide' ? next : 'default')

      if (lastX < 0) {
        lastX = e.clientX
        lastY = e.clientY
        return
      }

      // Spawn by distance travelled, not per event: pointermove fires at wildly
      // different rates across devices, and dust density should track the hand.
      const dx = e.clientX - lastX
      const dy = e.clientY - lastY
      const dist = Math.hypot(dx, dy)
      if (dist < SPAWN_STEP) return // hold the anchor so slow drags still accumulate

      const now = performance.now()
      const steps = Math.floor(dist / SPAWN_STEP)
      for (let i = 1; i <= steps; i++) {
        const t = (i * SPAWN_STEP) / dist
        spawn(motes, lastX + dx * t, lastY + dy * t, now)
      }

      // Advance to the last mote rather than to the pointer, so the leftover
      // distance carries into the next event and spacing stays even.
      const used = (steps * SPAWN_STEP) / dist
      lastX += dx * used
      lastY += dy * used
    }

    const frame = () => {
      raf = requestAnimationFrame(frame)
      draw(ctx, motes, performance.now(), w, h)
    }
    raf = requestAnimationFrame(frame)

    const onDown = (e: PointerEvent) => {
      setDown(true)
      const now = performance.now()
      for (let i = 0; i < 14; i++) spawn(motes, e.clientX, e.clientY, now, 3)
    }
    const onUp = () => setDown(false)
    // Park the nail when the pointer leaves the window, so it doesn't sit
    // frozen against the edge of the viewport. Dust already in flight finishes.
    const onLeave = () => {
      opacity.set(0)
      lastX = -1
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('resize', resize)
    document.documentElement.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(raf)
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('resize', resize)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [enabled, x, y, opacity])

  if (!enabled) return null

  const scale = (state === 'view' ? 1.45 : state === 'hide' ? 0.72 : 1) * (down ? 0.82 : 1)

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100] overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0" />

      <motion.div style={{ x, y, opacity }} className="absolute left-0 top-0">
        {/* Shifts the nail so its tip — not its bounding box — sits on the
            pointer, leaving the rotation below to pivot around that same point. */}
        <div style={{ transform: `translate(${-TIP_X}px, ${-TIP_Y}px)` }}>
          <motion.svg
            viewBox="0 0 80 100"
            width={NAIL_W}
            height={NAIL_W * 1.25}
            style={{ transformOrigin: `${TIP_X}px ${TIP_Y}px` }}
            animate={{ rotate: down ? TILT + 10 : TILT, scale }}
            transition={{ type: 'spring', stiffness: 340, damping: 26 }}
          >
            <defs>
              <linearGradient id="cursor-nail" x1="0" y1="0" x2="0.4" y2="1">
                <stop offset="0%" stopColor="var(--color-blue-200)" />
                <stop offset="55%" stopColor="var(--color-blue-500)" />
                <stop offset="100%" stopColor="var(--color-blue-700)" />
              </linearGradient>
            </defs>
            <path
              d={CURSOR_NAIL}
              fill="url(#cursor-nail)"
              stroke="white"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {/* Gloss streak down the length of the nail. */}
            <path
              d="M34 26 C31 40 30 58 30 80"
              stroke="white"
              strokeOpacity="0.55"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
          </motion.svg>
        </div>

        <AnimatePresence>
          {state === 'view' && (
            <motion.span
              initial={{ opacity: 0, y: 6, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.8 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              className="absolute left-7 top-11 whitespace-nowrap rounded-full bg-ink px-2.5 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.14em] text-white"
            >
              View
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
