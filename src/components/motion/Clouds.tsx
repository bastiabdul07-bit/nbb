'use client'

import { useReducedMotion } from './useReducedMotion'

/**
 * A soft cumulus silhouette. Drawn as overlapping circles rather than a single
 * blob so the edge keeps that lumpy, unmistakably cloud-like profile even when
 * it's blurred almost to nothing.
 */
function CloudShape({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 90" className={className} aria-hidden>
      <g fill="currentColor">
        <circle cx="58" cy="52" r="30" />
        <circle cx="96" cy="38" r="38" />
        <circle cx="138" cy="50" r="28" />
        <circle cx="166" cy="62" r="20" />
        <circle cx="34" cy="64" r="20" />
        <rect x="30" y="58" width="140" height="26" rx="13" />
      </g>
    </svg>
  )
}

type CloudSpec = {
  /** Vertical position, % of the layer. */
  top: string
  /** Width, in vw. */
  width: number
  /** Seconds for one full crossing. Slower = further away. */
  duration: number
  /** Negative delay starts the cloud mid-crossing, so the sky isn't empty. */
  delay: number
  className: string
  blur: number
}

/**
 * Clouds are white and nothing else. The colour in the sky comes from the
 * blooms behind them; a tinted cloud just muddies both.
 *
 * Kept faint and heavily blurred so they sit *in* the background rather than on
 * it — you should notice the sky has depth without ever looking at a cloud.
 * Depth comes from three things moving together: nearer clouds are bigger,
 * faster and slightly sharper; distant ones are small, slow and hazy.
 */
const CLOUDS: readonly CloudSpec[] = [
  { top: '4%', width: 34, duration: 190, delay: -40, className: 'text-white/45', blur: 7 },
  { top: '13%', width: 22, duration: 260, delay: -150, className: 'text-white/28', blur: 11 },
  { top: '26%', width: 46, duration: 150, delay: -90, className: 'text-white/40', blur: 8 },
  { top: '41%', width: 26, duration: 300, delay: -20, className: 'text-white/25', blur: 12 },
  { top: '55%', width: 38, duration: 210, delay: -170, className: 'text-white/38', blur: 9 },
  { top: '68%', width: 20, duration: 330, delay: -60, className: 'text-white/22', blur: 13 },
  { top: '80%', width: 44, duration: 175, delay: -120, className: 'text-white/35', blur: 9 },
  { top: '91%', width: 28, duration: 280, delay: -230, className: 'text-white/24', blur: 12 },
]

/**
 * The cloud layer. Sits inside the fixed sky background, so it scrolls with
 * nothing and simply drifts.
 *
 * Under reduced motion the clouds are still drawn — they're part of the look —
 * but they stop moving.
 */
export function Clouds() {
  const reduced = useReducedMotion()

  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      {CLOUDS.map((cloud, i) => (
        <div
          key={i}
          className={`cloud ${cloud.className}`}
          style={{
            top: cloud.top,
            width: `${cloud.width}vw`,
            filter: `blur(${cloud.blur}px)`,
            animationDuration: `${cloud.duration}s`,
            animationDelay: `${cloud.delay}s`,
            animationPlayState: reduced ? 'paused' : 'running',
          }}
        >
          <div
            className={reduced ? undefined : 'cloud-bob'}
            style={{ animationDelay: `${i * 1.3}s` }}
          >
            <CloudShape className="h-auto w-full" />
          </div>
        </div>
      ))}
    </div>
  )
}
