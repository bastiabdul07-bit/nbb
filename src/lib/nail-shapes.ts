import type { Shape } from '@/data/options'

/**
 * Nail outlines, drawn in an 80×100 box with the tip at (40, 8). Shared by the
 * shape picker and the custom cursor so the two can't drift apart.
 *
 * Anatomy, bottom to top — a nail is not shaped along its whole length:
 *
 *   cuticle  y 98..84   rounded edge, follows the finger
 *   nail bed y 84..68   straight and parallel, sitting on the natural nail
 *   free edge y 68..8   where the shape actually happens
 *
 * So the sides run dead vertical at the base and only start slanting, tapering
 * or pointing above y=68. Shaping from the cuticle up reads as a teardrop
 * rather than a nail.
 *
 * The bed hands over at y=68 rather than lower down so the changeover has room
 * to graduate. Every flank's FIRST control point sits directly above the
 * handover at the same x, so each shape leaves the bed travelling straight up
 * and bends from there — tangents match across the join and there's no visible
 * corner. Move a flank's first control point off that x and a kink appears.
 *
 * Every path is therefore: cuticle-to-bed, bed, then FOUR curves of shape
 * (left flank, tip left, tip right, right flank), then bed and cuticle back.
 * The bed and cuticle pieces are shared constants; only the middle four differ.
 */

/** Cuticle edge, closing the path back to the start point. */
const CUTICLE = 'C58 93 50 98 40 98 C30 98 22 93 22 84 Z'
/** Nail bed: straight and parallel on both sides, identical for every shape. */
const BED_L = 'C22 79 22 74 22 68'
const BED_R = 'C58 74 58 79 58 84'

/**
 * Where a shape needs a straight edge, it's still written as a cubic — with the
 * control points placed on the line itself, at the thirds. A curve with
 * collinear controls renders dead straight, which keeps the grammar uniform.
 * Replacing those with `L` would be simpler to read but would break morphing.
 *
 * All five deliberately use the SAME command sequence and point count
 * (M, C×8, Z) so the renderer can interpolate between them — mismatched path
 * grammars would snap instead of morph. Any new shape must match that grammar.
 */
const shape = (flanks: string) => `M22 84 ${BED_L} ${flanks} ${BED_R} ${CUTICLE}`

export const SHAPE_PATHS: Record<Shape, string> = {
  //                left flank          tip (left)        tip (right)      right flank
  // Sides stay vertical the whole way up; flat top with a small corner radius.
  Square: shape('C22 48 22 30 22 13 C22 10 25 8 40 8 C55 8 58 10 58 13 C58 30 58 48 58 68'),
  // Soft rounded tip, stopping a little short of the point at y=10.
  Almond: shape('C22 52 25 33 29 22 C31 15 34 10 40 10 C46 10 49 15 51 22 C55 33 58 52 58 68'),
  // Almondetto tapers further, to a narrower and more pointed tip than Almond.
  Almondetto: shape('C22 50 26 35 30 24 C33 14 36 8 40 8 C44 8 47 14 50 24 C54 35 58 50 58 68'),
  Stiletto: shape('C22 52 27 35 34 20 C36 12 38 8 40 8 C42 8 44 12 46 20 C53 35 58 52 58 68'),
  // Ballerina: slanted flanks tapering in to a wide flat tip. The second control
  // point sits far along the slant, so the flank eases off the bed and then runs
  // essentially straight — a fully collinear flank would meet the bed at a corner.
  Coffin: shape('C22 58 26.9 25.3 29 12 C29.6 9.5 32 8 40 8 C48 8 50.4 9.5 51 12 C53.1 25.3 58 58 58 68'),
  // Widest and bluntest: barely tapered flanks and a fully rounded tip.
  Oval: shape('C22 52 23 36 26 26 C28 17 33 12 40 12 C47 12 52 17 54 26 C57 36 58 52 58 68'),
}

/**
 * The stiletto's point, in the same 80×100 user space — the cursor uses it as
 * its hotspot. Most shapes meet here too; Almond stops a little short at y=10.
 */
export const NAIL_TIP = { x: 40, y: 8 } as const
