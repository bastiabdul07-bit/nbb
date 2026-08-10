'use client'

import { AnimatePresence, motion, useMotionValue } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { useFinePointer, useReducedMotion } from './useReducedMotion'
import { NAIL_TIP_X, nailPath, tipY } from '@/lib/nail-shapes'

/**
 * Desktop-only custom cursor: a stiletto nail tip trailing fairy dust.
 *
 * Elements opt into states via data attributes, so no component needs to know
 * this exists:
 *   data-cursor="view"  -> nail grows and shows a label
 *   data-cursor="hide"  -> nail shrinks (over buttons, which have their own hover)
 *
 * This runs on every pointer move on every page, so the hot path is written for
 * cost, not elegance. See `draw` and the pointermove handler for the specifics.
 */

/**
 * Medium, not Long. The picker's lengths are sized for a nail on a hand; at
 * Long a stiletto is a thin spike, which reads badly at 30px and puts the
 * hotspot a long way from the visual mass of the cursor.
 */
const CURSOR_SHAPE = 'Stiletto' as const
const CURSOR_LENGTH = 'Medium' as const
const CURSOR_NAIL = nailPath(CURSOR_SHAPE, CURSOR_LENGTH)

/** Rendered nail size, and the factor that maps the shape box onto it. */
const NAIL_W = 30
const K = NAIL_W / 80
// Derived, never hardcoded: the tip moves whenever the length table or the
// taper bonus changes, and a stale value here misplaces the click point.
const TIP_X = NAIL_TIP_X * K
const TIP_Y = tipY(CURSOR_SHAPE, CURSOR_LENGTH) * K

/** Tilt that aims the tip up-left, the way a pointer arrow does. */
const TILT = -32

/* --- fairy dust ------------------------------------------------------------ */

/**
 * Glow colours as raw RGB triples, taken from the palette in globals.css.
 * Canvas can't read the CSS custom properties, so these are the one place in
 * the app where those hues are duplicated - keep them in step by hand.
 *
 * Drawn additively, so motes bloom where they overlap instead of stacking into
 * flat dots. Pastels chosen from the mid steps rather than the palest: additive
 * blending on a light sky washes a colour out, and the very pale tints vanish.
 */
const DUST: readonly [number, number, number][] = [
  [246, 185, 199], // blush-300, pink
  [248, 200, 163], // peach-300, orange
  [159, 220, 205], // mint-300
  [232, 207, 135], // gold-soft, yellow
]

/** Px the pointer travels between motes. */
const SPAWN_STEP = 5
/**
 * Capped at 160 rather than 220. A fast drag spawns ~240 motes/second, so the
 * old ceiling was reached routinely during exactly the movement that felt
 * laggy, and cost scales linearly with the count.
 */
const MAX_MOTES = 110
/**
 * Tail length is roughly pointer speed x lifetime, so this is the dial for how
 * far the trail reaches back. Short enough to stay close to the cursor.
 */
const LIFE_MS = 620

/**
 * Every mote appearance is drawn once into an offscreen canvas at startup, then
 * blitted with drawImage.
 *
 * The previous version built a fresh radial gradient per mote per frame - with
 * 220 motes at 60fps that's 13,000 gradient objects a second, all garbage. A
 * mote's look never changes over its life; only its size and alpha do, and
 * drawImage handles both.
 *
 * Measured on this frame's work (software rasterization, 220 motes, 1440×900):
 * gradient-per-mote at dpr 2 cost ~37ms/frame; sprite blits at dpr 1.5 cost
 * ~7ms. Canvas2D defers rasterization, so those numbers only appear if you
 * force a flush - timing the calls alone reports ~2ms and is meaningless.
 *
 * 18 sprites: six hues × (plain, star, star rotated). Baking two star angles in
 * keeps the sparkle varied without a ctx.rotate per mote per frame.
 */
const SPRITE_PX = 40
const SPRITE_R = SPRITE_PX / 2
let SPRITES: HTMLCanvasElement[] | null = null

function buildSprites(): HTMLCanvasElement[] {
  const out: HTMLCanvasElement[] = []

  for (const [r, g, b] of DUST) {
    for (const angle of [null, 0, Math.PI / 5]) {
      const c = document.createElement('canvas')
      c.width = SPRITE_PX
      c.height = SPRITE_PX
      const s = c.getContext('2d')!

      // Alphas here are the per-mote ratios from the old inline gradient; the
      // frame loop supplies the overall fade through globalAlpha.
      const glow = s.createRadialGradient(SPRITE_R, SPRITE_R, 0, SPRITE_R, SPRITE_R, SPRITE_R)
      glow.addColorStop(0, `rgba(${r},${g},${b},0.9)`)
      glow.addColorStop(0.4, `rgba(${r},${g},${b},0.28)`)
      glow.addColorStop(1, `rgba(${r},${g},${b},0)`)
      s.fillStyle = glow
      s.fillRect(0, 0, SPRITE_PX, SPRITE_PX)

      if (angle !== null) {
        const len = SPRITE_R * 0.87
        s.translate(SPRITE_R, SPRITE_R)
        s.rotate(angle)
        s.strokeStyle = 'rgba(255,255,255,0.75)'
        s.lineWidth = 3
        s.lineCap = 'round'
        s.beginPath()
        s.moveTo(-len, 0)
        s.lineTo(len, 0)
        s.moveTo(0, -len)
        s.lineTo(0, len)
        s.stroke()
        s.setTransform(1, 0, 0, 1, 0, 0)
      }

      s.fillStyle = 'rgba(255,255,255,0.85)'
      s.beginPath()
      s.arc(SPRITE_R, SPRITE_R, SPRITE_R * 0.11, 0, Math.PI * 2)
      s.fill()

      out.push(c)
    }
  }

  return out
}

type Mote = {
  x: number
  y: number
  vx: number
  vy: number
  born: number
  life: number
  size: number
  sprite: HTMLCanvasElement
  phase: number
}

type Rect = { x: number; y: number; w: number; h: number }

const rand = (min: number, max: number) => min + Math.random() * (max - min)

function spawn(motes: Mote[], x: number, y: number, now: number, force = 1) {
  if (motes.length >= MAX_MOTES) return
  const angle = rand(0, Math.PI * 2)
  const speed = rand(0.05, 0.55) * force
  // A minority are drawn as four-point sparkles; all-stars reads as clutter.
  const variant = Math.random() < 0.32 ? 1 + ((Math.random() * 2) | 0) : 0
  motes.push({
    x: x + rand(-3, 3),
    y: y + rand(-3, 3),
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed - rand(0, 0.12),
    born: now,
    life: LIFE_MS * rand(0.6, 1.3),
    size: rand(1, 2.6),
    sprite: SPRITES![((Math.random() * DUST.length) | 0) * 3 + variant],
    phase: rand(0, Math.PI * 2),
  })
}

/**
 * Advances and paints every live mote, returning the region it touched.
 *
 * Only the previous frame's region is cleared rather than the whole canvas. A
 * full-canvas wipe measured 3.5–4.8ms on its own at a 1440×900 viewport, and
 * ran every frame regardless of how little was on screen. The dust occupies a
 * small band around the pointer, and clearing just that band costs ~0.6ms.
 */
function draw(
  ctx: CanvasRenderingContext2D,
  motes: Mote[],
  now: number,
  w: number,
  h: number,
  prev: Rect | null
): Rect | null {
  if (prev) ctx.clearRect(prev.x, prev.y, prev.w, prev.h)
  if (motes.length === 0) return null

  /*
    Normal blending, not additive.

    Additive looks lovely with saturated colours on a dark ground, but it ADDS
    to what is behind it, and a pastel on this light sky sums straight past 255:
    every one of pink, orange, mint and yellow resolves to pure white, so the
    trail loses its colour entirely. Painting over the background keeps each
    hue distinct, which is the whole point of a coloured trail.
  */

  let x0 = Infinity
  let y0 = Infinity
  let x1 = -Infinity
  let y1 = -Infinity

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

    // Fade in over the first tenth of life, then ease out over the rest. The
    // exponent shapes the tail: above 1 it thins away progressively instead of
    // ending at a visible edge.
    const fade = Math.min(1, t * 10) * (1 - t) ** 1.8
    // Twinkle settles as a mote ages, so the end of the tail is a smooth fade
    // rather than a flicker.
    const twinkle = 1 - 0.35 * (1 - t) * (0.5 - 0.5 * Math.sin(now * 0.012 + m.phase))
    const a = fade * twinkle
    if (a <= 0.01) continue

    // Sprite spans the mote's full glow, so this is the old radius * 3, doubled.
    const d = m.size * (1 + t * 1.2) * 6
    const half = d / 2
    const px = m.x - half
    const py = m.y - half

    ctx.globalAlpha = a
    ctx.drawImage(m.sprite, px, py, d, d)

    if (px < x0) x0 = px
    if (py < y0) y0 = py
    if (px + d > x1) x1 = px + d
    if (py + d > y1) y1 = py + d
  }

  ctx.globalAlpha = 1

  if (x0 === Infinity) return null

  // Clamp to the canvas and pad a pixel, so antialiased edges clear cleanly.
  const cx = Math.max(0, Math.floor(x0) - 1)
  const cy = Math.max(0, Math.floor(y0) - 1)
  return {
    x: cx,
    y: cy,
    w: Math.min(w, Math.ceil(x1) + 1) - cx,
    h: Math.min(h, Math.ceil(y1) + 1) - cy,
  }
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

    if (!SPRITES) SPRITES = buildSprites()

    let w = 0
    let h = 0
    const resize = () => {
      // Capped at 1.5: the dust is a soft glow with no hard edges, so the extra
      // pixels of a 2x backing store cost fill rate and buy nothing visible.
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const motes: Mote[] = []
    let lastX = -1
    let lastY = -1
    let lastTarget: EventTarget | null = null
    let dirty: Rect | null = null
    let raf = 0
    let running = false

    const tick = () => {
      dirty = draw(ctx, motes, performance.now(), w, h, dirty)
      // Stop dead when the dust is gone. An always-on rAF costs a wake-up and a
      // canvas clear every frame for the entire time the page is open, which is
      // most of a session - the pointer is usually still.
      if (motes.length === 0) {
        running = false
        return
      }
      raf = requestAnimationFrame(tick)
    }
    const start = () => {
      if (running) return
      running = true
      raf = requestAnimationFrame(tick)
    }

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      opacity.set(1)

      // closest() walks the ancestor chain, and pointermove fires up to 120×/s.
      // The element under the pointer changes far less often than the pointer
      // moves, so only re-resolve the cursor state when the target actually
      // changes - this skips the walk and the setState on almost every event.
      if (e.target !== lastTarget) {
        lastTarget = e.target
        const el = (e.target as Element | null)?.closest?.('[data-cursor]')
        const next = el?.getAttribute('data-cursor')
        setState(next === 'view' || next === 'hide' ? next : 'default')
      }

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

      start()
    }

    const onDown = (e: PointerEvent) => {
      setDown(true)
      const now = performance.now()
      for (let i = 0; i < 14; i++) spawn(motes, e.clientX, e.clientY, now, 3)
      start()
    }
    const onUp = () => setDown(false)
    // Park the nail when the pointer leaves the window, so it doesn't sit
    // frozen against the edge of the viewport. Dust already in flight finishes.
    const onLeave = () => {
      opacity.set(0)
      lastX = -1
      lastTarget = null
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

      <motion.div style={{ x, y, opacity }} className="absolute left-0 top-0 will-change-transform">
        {/* Shifts the nail so its tip - not its bounding box - sits on the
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
