import type { Length, Shape } from '@/data/options'

/**
 * Nail outlines, drawn in an 80×100 box with the tip at (40, 8). Shared by the
 * shape picker and the custom cursor so the two can't drift apart.
 *
 * Anatomy, bottom to top - a nail is not shaped along its whole length:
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
 * and bends from there - tangents match across the join and there's no visible
 * corner. Move a flank's first control point off that x and a kink appears.
 *
 * Every path is therefore: cuticle-to-bed, bed, then FOUR curves of shape
 * (left flank, tip left, tip right, right flank), then bed and cuticle back.
 * The bed and cuticle pieces are shared constants; only the middle four differ.
 */

/**
 * Cuticle edge, closing the path back to the start point.
 *
 * Drawn as two quarter-ellipse arcs meeting at the bottom, with the control
 * points at the circle-approximation distance (0.5523 × radius) from each end.
 * That does two things a hand-picked curve was not: it makes the round even
 * rather than pinched near the corners, and it leaves each end travelling dead
 * vertical, so it flows into the straight nail bed with no change of direction.
 */
const CUTICLE = 'C58 90.8 49.9 98 40 98 C30.1 98 22 90.8 22 82 Z'
/**
 * Nail bed: straight and parallel on both sides, identical for every shape.
 * Starts at y=82 - the cuticle now begins its turn higher up, which is what
 * makes the corner read as rounded rather than as a curve stuck onto a post.
 */
const BED_L = 'C22 77.3 22 72.7 22 68'
const BED_R = 'C58 72.7 58 77.3 58 82'

/**
 * Where a shape needs a straight edge, it's still written as a cubic - with the
 * control points placed on the line itself, at the thirds. A curve with
 * collinear controls renders dead straight, which keeps the grammar uniform.
 * Replacing those with `L` would be simpler to read but would break morphing.
 *
 * All five deliberately use the SAME command sequence and point count
 * (M, C×8, Z) so the renderer can interpolate between them - mismatched path
 * grammars would snap instead of morph. Any new shape must match that grammar.
 */
const shape = (flanks: string) => `M22 82 ${BED_L} ${flanks} ${BED_R} ${CUTICLE}`

/** Where the bed hands over to the free edge - the pivot every length scales about. */
const BED_TOP = 68

/**
 * How far the free edge reaches past the nail bed, per length, before taper.
 *
 * These run past the top of the original 80×100 box on purpose - a long set is
 * genuinely long, and capping it at the box made Long look barely longer than
 * Medium. Callers size their own viewBox; see VIEW_BOX.
 */
const FREE_EDGE: Record<Length, number> = {
  'Extra Short': 19,
  Short: 32,
  Medium: 48,
  Long: 66,
}

/**
 * A taper needs runway. Shapes that narrow toward the tip have to travel further
 * to resolve that narrowing, so at the same nominal length they read stubby
 * beside a blunt shape - and they're built longer in practice too. These four
 * get 20% more free edge than Square and Oval.
 *
 * The ceiling is a tapered shape at Long: 66 × 1.2 = 79.2, putting the tip at
 * y = -11.2. VIEW_BOX is sized around that - raise either number and widen it.
 */
const TAPER_BONUS = 1.2
const TAPERED: readonly Shape[] = ['Almond', 'Almondetto', 'Stiletto', 'Coffin']

/**
 * One-off adjustments where a shape needs a nudge the rules don't capture.
 * Oval at Extra Short is the only one: with almost no free edge left there is
 * barely any tip to round off, so it gets a little more to round into.
 */
const NUDGE: Partial<Record<Shape, Partial<Record<Length, number>>>> = {
  Oval: { 'Extra Short': 1.1 },
}

/** The free-edge height a shape should be drawn at, in user units. */
const freeEdge = (shapeName: Shape, length: Length) =>
  FREE_EDGE[length] *
  (TAPERED.includes(shapeName) ? TAPER_BONUS : 1) *
  (NUDGE[shapeName]?.[length] ?? 1)

/**
 * How far each shape's free edge reaches AS AUTHORED below.
 *
 * Not the same for every shape: a pointed tip is drawn to y=8 while a rounded
 * one stops at y=12, because a round tip's apex sits lower than a point's. Each
 * shape is therefore scaled against its own authored height, so `FREE_EDGE`
 * means the same thing for all of them and `tipY` is exact.
 *
 * Scaling everything against a single constant instead - which this did - quietly
 * made the round-tipped shapes shorter than the table claimed (Oval by 3.2
 * units, Almond by 1.9) and put `tipY` out by the same amount.
 */
const authoredSpan = (shapeName: Shape) => {
  const nums = FLANKS[shapeName].match(/-?\d+(?:\.\d+)?/g)!.map(Number)
  // Tip = end of the second of four curves, i.e. the 12th number's y.
  return BED_TOP - nums[11]
}

/** Where the tip lands for a shape and length - the top of the drawn nail. */
export const tipY = (shapeName: Shape, length: Length) => BED_TOP - freeEdge(shapeName, length)

/**
 * Scales a flank's free edge to a given length.
 *
 * Path data alternates x,y,x,y…, so only the odd-indexed numbers move, pivoting
 * about BED_TOP. Leaving x alone is what preserves each shape's character (and
 * keeps every flank's first control point on the handover's x, which is what
 * makes the bed-to-shape join seamless - see the note above).
 */
function atLength(shapeName: Shape, length: Length): string {
  const k = freeEdge(shapeName, length) / authoredSpan(shapeName)
  let i = 0
  return FLANKS[shapeName].replace(/-?\d+(?:\.\d+)?/g, (n) => {
    const v = Number(n)
    const out = i++ % 2 === 0 ? v : BED_TOP - (BED_TOP - v) * k
    return String(Math.round(out * 10) / 10)
  })
}

/** Just the four free-edge curves per shape; bed and cuticle are added by `shape`. */
const FLANKS: Record<Shape, string> = {
  //          left flank          tip (left)        tip (right)      right flank
  // Sides stay vertical the whole way up; flat top with a small corner radius.
  Square: 'C22 48 22 30 22 13 C22 10 25 8 40 8 C55 8 58 10 58 13 C58 30 58 48 58 68',
  // Soft rounded tip, stopping a little short of the point at y=10.
  Almond: 'C22 52 25 33 29 22 C31 15 34 10 40 10 C46 10 49 15 51 22 C55 33 58 52 58 68',
  // Almondetto tapers further, to a narrower and more pointed tip than Almond.
  Almondetto: 'C22 50 26 35 30 24 C33 14 36 8 40 8 C44 8 47 14 50 24 C54 35 58 50 58 68',
  Stiletto: 'C22 52 27 35 34 20 C36 12 38 8 40 8 C42 8 44 12 46 20 C53 35 58 52 58 68',
  // Ballerina: slanted flanks tapering in to a wide flat tip. The second control
  // point sits far along the slant, so the flank eases off the bed and then runs
  // essentially straight - a fully collinear flank would meet the bed at a corner.
  Coffin: 'C22 58 26.9 25.3 29 12 C29.6 9.5 32 8 40 8 C48 8 50.4 9.5 51 12 C53.1 25.3 58 58 58 68',
  // Widest and bluntest: barely tapered flanks and a genuinely circular tip -
  // the two tip curves are quarter arcs of radius 14, with controls at the
  // circle-approximation distance, so the round is even rather than pointy.
  Oval: 'C22 52 23 36 26 26 C26 18.3 32.3 12 40 12 C47.7 12 54 18.3 54 26 C57 36 58 52 58 68',
}

/**
 * The outline for a shape at a length. Every result shares the same command
 * grammar, so the preview can morph between any two of them - across shapes,
 * across lengths, or both at once.
 */
export function nailPath(shapeName: Shape, length: Length = 'Medium'): string {
  return shape(atLength(shapeName, length))
}

/**
 * Every nail is symmetrical about this x, so the tip is always (NAIL_TIP_X,
 * tipY(shape, length)). The y half is computed, not a constant - a shape's tip
 * moves with both its length and its taper bonus, and a stale constant here
 * would silently misplace the cursor's hotspot.
 */
export const NAIL_TIP_X = 40

/**
 * A viewBox that fits any shape at any length, with a little headroom above the
 * longest tip (y = -11.2) and below the cuticle (y = 98). Aspect is 2:3, so a
 * container must match - e.g. `w-24 h-36`.
 */
export const VIEW_BOX = '0 -20 80 120'
