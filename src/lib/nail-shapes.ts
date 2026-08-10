import type { Shape } from '@/data/options'

/**
 * Nail outlines, drawn in an 80×100 box with the tip at (40, 8) and the cuticle
 * edge at y = 92. Shared by the shape picker and the custom cursor so the two
 * can't drift apart.
 *
 * All five paths deliberately use the SAME command sequence and point count
 * (M, C, C, C, Z) so the renderer can interpolate between them — mismatched path
 * grammars would snap instead of morph.
 */
export const SHAPE_PATHS: Record<Shape, string> = {
  //         start        upper curve            tip curve             lower curve
  Square: 'M22 92 C22 60 22 34 22 16 C22 10 30 8 40 8 C50 8 58 10 58 16 C58 34 58 60 58 92 Z',
  Almond: 'M22 92 C22 60 24 40 30 24 C33 14 36 8 40 8 C44 8 47 14 50 24 C56 40 58 60 58 92 Z',
  // Almond tapered to a softly squared-off tip rather than a point.
  Almondetto: 'M22 92 C22 60 24 40 29 22 C31 13 34 10 40 10 C46 10 49 13 51 22 C56 40 58 60 58 92 Z',
  Coffin: 'M22 92 C22 60 25 36 28 16 C29 10 33 8 40 8 C47 8 51 10 52 16 C55 36 58 60 58 92 Z',
  Stiletto: 'M22 92 C22 60 27 38 34 20 C36 12 38 8 40 8 C42 8 44 12 46 20 C53 38 58 60 58 92 Z',
}

/** The tip of every path above, in the same 80×100 user space. */
export const NAIL_TIP = { x: 40, y: 8 } as const

/**
 * The stiletto again, but finished with a curved cuticle edge instead of being
 * chopped flat at y = 92.
 *
 * It can't be folded into SHAPE_PATHS: those five have to share a command
 * sequence so they can morph into one another, and rounding the base costs two
 * extra curves. The cursor never morphs, so it's free to be drawn properly.
 */
export const CURSOR_NAIL =
  'M22 84 C22 58 27 38 34 20 C36 12 38 8 40 8 C42 8 44 12 46 20 ' +
  'C53 38 58 58 58 84 C58 93 50 98 40 98 C30 98 22 93 22 84 Z'
