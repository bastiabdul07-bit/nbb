/**
 * Choices offered when requesting a CUSTOM set.
 *
 * These are deliberately not product categories. Any design can be made in any
 * shape or length, so shape is something you choose when ordering - never a way
 * the catalogue is filed. Ready-made sets already have fixed specs, which live
 * on the product itself (see `Product['specs']` in products.ts).
 *
 * Wording matches how Nailed by B describes sets on Catlog.
 */

/**
 * Order matters - this is the order the picker renders in, running roughly from
 * squarest to most tapered. Every entry needs a matching outline in
 * `SHAPE_PATHS` (lib/nail-shapes.ts); the Record type enforces that.
 */
export const SHAPES = ['Square', 'Almond', 'Almondetto', 'Stiletto', 'Coffin', 'Oval'] as const
export const LENGTHS = ['Extra Short', 'Short', 'Medium', 'Long'] as const
/**
 * Matches the size sets on Nailed by B's own measuring chart. Order matters -
 * this is the order the picker renders in, largest to smallest, with Custom
 * first. The default selection is set explicitly in the form, not taken from
 * the head of this list.
 */
export const SIZES = ['Custom', 'L', 'M', 'S', 'XS'] as const

export type Shape = (typeof SHAPES)[number]
export type Length = (typeof LENGTHS)[number]
export type Size = (typeof SIZES)[number]

/**
 * Not every shape can be made at every length - a stiletto needs length to come
 * to a point, and an extra-short nail has no free edge to taper.
 *
 * Three rules, as set by B:
 *   - Extra Short is only offered on Square and Oval.
 *   - Almondetto stops at Medium.
 *   - Stiletto starts at Medium.
 *
 * Every ready-made set in the catalogue satisfies this, so the picker and the
 * real stock agree.
 */
export const LENGTHS_BY_SHAPE: Record<Shape, readonly Length[]> = {
  Square: ['Extra Short', 'Short', 'Medium', 'Long'],
  Almond: ['Short', 'Medium', 'Long'],
  Almondetto: ['Short', 'Medium'],
  Stiletto: ['Medium', 'Long'],
  Coffin: ['Short', 'Medium', 'Long'],
  Oval: ['Extra Short', 'Short', 'Medium', 'Long'],
}

export const lengthsFor = (shape: Shape): readonly Length[] => LENGTHS_BY_SHAPE[shape]

export const isAvailable = (shape: Shape, length: Length): boolean =>
  LENGTHS_BY_SHAPE[shape].includes(length)

/**
 * The closest available length to the one already chosen, measured along the
 * LENGTHS order. Used to nudge the selection when a new shape doesn't offer the
 * current length, instead of silently leaving an impossible combination set.
 */
export function nearestLength(length: Length, shape: Shape): Length {
  const allowed = LENGTHS_BY_SHAPE[shape]
  if (allowed.includes(length)) return length
  const from = LENGTHS.indexOf(length)
  return [...allowed].sort(
    (a, b) => Math.abs(LENGTHS.indexOf(a) - from) - Math.abs(LENGTHS.indexOf(b) - from)
  )[0]
}
