'use client'

import Image from 'next/image'
import Link from 'next/link'
import { animate, motion, useMotionValue, useTransform, type MotionValue } from 'motion/react'
import { useEffect, useState } from 'react'
import { primaryImage, productsIn, type Product } from '@/data/products'
import { useMediaQuery, useReducedMotion } from '../motion/useReducedMotion'

const COUNT = 6
const STEP_ANGLE = 360 / COUNT
const INTERVAL_MS = 3600
const DURATION = 1.15
/** easeInOutCubic - symmetric, so the travel around the ellipse is legible. */
const ORBIT_EASE = [0.65, 0, 0.35, 1] as const

/** Base orb width, as a percentage of the square stage. */
const ORB_PCT = 38
/** Orbit radii, as percentages of the stage. Wider than tall on desktop. */
const RADIUS_Y = 27.4
const RADIUS_X_MOBILE = 27.4
const RADIUS_X_DESKTOP = 38

const SCALE_BACK = 0.62
const SCALE_FRONT = 1.25

const RAD = Math.PI / 180
/**
 * motion's percentage translations are relative to the element, so a radius
 * expressed as a percentage of the stage has to be restated as a percentage of
 * the orb. The orb and the stage are both square, so one factor covers x and y.
 */
const TO_ORB_PCT = 100 / ORB_PCT

function pickSix(): Product[] {
  const sets = productsIn('ready-made-pressons').filter((p) => p.images.length)
  if (sets.length <= COUNT) return [...sets]
  const stride = sets.length / COUNT
  return Array.from({ length: COUNT }, (_, i) => sets[Math.floor(i * stride)])
}

/**
 * The hero carousel: six sets orbiting an ellipse, each travelling round to the
 * front in turn.
 *
 * A single motion value holds the ring's angle in degrees, and every set derives
 * its own position, scale and depth from it with `useTransform`. Because the
 * *angle* is what animates - not the x/y directly - each set follows the actual
 * curve of the ellipse rather than cutting the chord between two positions.
 *
 * One transform per element, all of it motion-owned. An earlier version rotated
 * a wrapper and counter-rotated the set inside it, which meant several nested
 * transforms (some from CSS classes) competing to write the same property.
 *
 * The angle is never wrapped back to zero, so the ring always turns the same way
 * instead of unwinding when the cycle completes.
 */
export function HeroNailCycle() {
  const [sets] = useState(pickSix)
  const [step, setStep] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduced = useReducedMotion()
  const wide = useMediaQuery('(min-width: 1024px)')
  const radiusX = wide ? RADIUS_X_DESKTOP : RADIUS_X_MOBILE

  const ringAngle = useMotionValue(0)

  // Drive the ring toward the current step. Motion interpolates the angle, and
  // each set's position falls out of it, so the travel is a genuine arc.
  useEffect(() => {
    const controls = animate(ringAngle, step * STEP_ANGLE, {
      duration: reduced ? 0 : DURATION,
      ease: ORBIT_EASE,
    })
    return () => controls.stop()
  }, [step, ringAngle, reduced])

  // Under prefers-reduced-motion the ring holds still and never auto-advances;
  // the dots still work, they just change instantly.
  useEffect(() => {
    if (reduced || paused || sets.length < 2) return
    const id = window.setInterval(() => setStep((s) => s + 1), INTERVAL_MS)
    return () => window.clearInterval(id)
  }, [reduced, paused, sets.length])

  if (!sets.length) return null

  const activeIndex = ((step % sets.length) + sets.length) % sets.length

  return (
    <div className="relative mx-auto w-full">
      <div
        className="relative aspect-square w-full"
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
      >
        {/* Halo, sized to sit just inside the orbit. */}
        <div
          className="absolute rounded-[50%] bg-gradient-to-br from-blue-300/60 to-blue-600/35 blur-3xl"
          style={{
            left: `${50 - radiusX * 0.9}%`,
            right: `${50 - radiusX * 0.9}%`,
            top: `${50 - RADIUS_Y * 0.9}%`,
            bottom: `${50 - RADIUS_Y * 0.9}%`,
          }}
        />

        {/* Faint guide showing the path the sets travel. */}
        <div
          className="absolute rounded-[50%] border border-ink/10"
          style={{
            left: `${50 - radiusX}%`,
            right: `${50 - radiusX}%`,
            top: `${50 - RADIUS_Y}%`,
            bottom: `${50 - RADIUS_Y}%`,
          }}
        />

        {sets.map((product, i) => (
          <Orbiter
            key={product.slug}
            product={product}
            index={i}
            ringAngle={ringAngle}
            radiusX={radiusX}
            isActive={i === activeIndex}
            priority={i === 0}
            onSelect={() => setStep(step + offsetSteps(i, activeIndex, sets.length))}
          />
        ))}
      </div>

      {/* Dots, both progress indicator and manual control. */}
      <div className="mt-6 flex justify-center gap-2">
        {sets.map((product, i) => (
          <button
            key={product.slug}
            onClick={() => setStep(step + offsetSteps(i, activeIndex, sets.length))}
            data-cursor="hide"
            aria-label={`Show ${product.name}`}
            aria-current={i === activeIndex}
            className="group grid h-6 w-6 place-items-center"
          >
            <span
              className={`block rounded-full transition-all duration-300 ${
                i === activeIndex
                  ? 'h-2 w-6 bg-blue-600'
                  : 'h-2 w-2 bg-ink/20 group-hover:bg-ink/40'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  )
}

/**
 * One set on the ring. Everything it does is derived from the shared angle, so
 * it holds no state and re-renders only when its active/inactive role changes.
 */
function Orbiter({
  product,
  index,
  ringAngle,
  radiusX,
  isActive,
  priority,
  onSelect,
}: {
  product: Product
  index: number
  ringAngle: MotionValue<number>
  radiusX: number
  isActive: boolean
  priority: boolean
  onSelect: () => void
}) {
  /** Where this set sits relative to the front slot, in degrees. */
  const offset = useTransform(ringAngle, (a) => index * STEP_ANGLE - a)

  // -50% centres the orb on the stage; the trig term pushes it out to the orbit.
  const x = useTransform(offset, (d) => `${-50 + radiusX * TO_ORB_PCT * Math.sin(d * RAD)}%`)
  const y = useTransform(offset, (d) => `${-50 + RADIUS_Y * TO_ORB_PCT * Math.cos(d * RAD)}%`)

  /** 1 at the front of the ellipse, 0 at the back. */
  const depth = useTransform(offset, (d) => (Math.cos(d * RAD) + 1) / 2)
  const scale = useTransform(depth, (t) => SCALE_BACK + (SCALE_FRONT - SCALE_BACK) * t)
  const opacity = useTransform(depth, (t) => 0.55 + 0.45 * t)
  const zIndex = useTransform(depth, (t) => Math.round(t * 100))

  const orb = (
    <Image
      src={primaryImage(product)}
      alt={product.name}
      width={420}
      height={420}
      priority={priority}
      sizes="(max-width: 640px) 40vw, 260px"
      className="product-orb aspect-square w-full"
    />
  )

  return (
    <motion.div
      className="absolute left-1/2 top-1/2"
      style={{ width: `${ORB_PCT}%`, x, y, scale, opacity, zIndex }}
    >
      {isActive ? (
        <Link
          href={`/shop/${product.slug}`}
          data-cursor="view"
          aria-label={`View ${product.name}`}
          className="block"
        >
          {orb}
        </Link>
      ) : (
        <button
          onClick={onSelect}
          data-cursor="view"
          aria-label={`Show ${product.name}`}
          tabIndex={-1}
          className="block w-full"
        >
          {orb}
        </button>
      )}
    </motion.div>
  )
}

/**
 * Shortest signed number of steps from the active item to `target`, so clicking
 * a set behind you travels the short way round rather than all the way forward.
 */
function offsetSteps(target: number, active: number, length: number): number {
  const diff = (((target - active) % length) + length) % length
  return diff > length / 2 ? diff - length : diff
}
