'use client'

import { Clouds } from './Clouds'

/**
 * The sky the whole site sits on.
 *
 * Three layers, back to front:
 *   1. a vertical gradient - cool blue at the top easing to a warm horizon,
 *      which is what stops a blue page from feeling cold;
 *   2. soft colour blooms in peach, lilac, mint and blue, drifting slowly.
 *      These are the pops of colour, soft enough to read as light rather than
 *      as shapes;
 *   3. drifting clouds.
 *
 * Fixed and pointer-events-none, so it never interferes with content above it.
 *
 * Everything here animates through CSS keyframes on the compositor. There is
 * deliberately no JavaScript driving it: the blooms used to carry spring-driven
 * pointer parallax, which wrote transforms to five huge elements on every
 * pointermove - and none of it was ever visible, because the drift keyframes
 * set `transform` too and a CSS animation outranks an inline style. It was pure
 * cost on the one interaction where the site could least afford it.
 */

/** Soft round bloom: full-strength core, easing to nothing at the edge. */
const bloom = (rgb: string, alpha: number) =>
  `radial-gradient(closest-side, rgba(${rgb},${alpha}), rgba(${rgb},${alpha * 0.55}) 45%, rgba(${rgb},0) 100%)`

export function MeshBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Sky: cool at the top, warming toward the horizon. */}
      <div className="absolute inset-0 bg-[linear-gradient(178deg,#dbe9fb_0%,#eaf1fd_28%,#f6f7fc_58%,#fdf1e8_88%,#fdeee1_100%)]" />

      {/* Colour blooms: they tint the light rather than sitting on the page as
          shapes. Colours are the palette's blue-300, lilac-300, mint-200,
          peach-300 and blush-200. */}
      <div
        style={{ top: '-12%', left: '-6%', backgroundImage: bloom('169,199,238', 0.5) }}
        className="mesh-blob animate-drift-a h-[52vw] w-[52vw]"
      />
      <div
        style={{ top: '8%', right: '-10%', backgroundImage: bloom('200,184,233', 0.45) }}
        className="mesh-blob animate-drift-b h-[42vw] w-[42vw]"
      />
      <div
        style={{ top: '46%', left: '-8%', backgroundImage: bloom('198,235,225', 0.45) }}
        className="mesh-blob animate-drift-b h-[40vw] w-[40vw]"
      />
      <div
        style={{ bottom: '-14%', right: '4%', backgroundImage: bloom('248,200,163', 0.5) }}
        className="mesh-blob animate-drift-a h-[48vw] w-[48vw]"
      />
      <div
        style={{ bottom: '2%', left: '26%', backgroundImage: bloom('251,213,221', 0.45) }}
        className="mesh-blob animate-drift-b h-[30vw] w-[30vw]"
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
