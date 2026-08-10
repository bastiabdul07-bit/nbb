/**
 * Choices offered when requesting a CUSTOM set.
 *
 * These are deliberately not product categories. Any design can be made in any
 * shape or length, so shape is something you choose when ordering — never a way
 * the catalogue is filed. Ready-made sets already have fixed specs, which live
 * on the product itself (see `Product['specs']` in products.ts).
 *
 * Wording matches how Nailed by B describes sets on Catlog.
 */

/**
 * Order matters — this is the order the picker renders in, running roughly from
 * squarest to most tapered. Every entry needs a matching outline in
 * `SHAPE_PATHS` (lib/nail-shapes.ts); the Record type enforces that.
 */
export const SHAPES = ['Square', 'Almond', 'Almondetto', 'Stiletto', 'Coffin', 'Oval'] as const
export const LENGTHS = ['Extra Short', 'Short', 'Medium', 'Long'] as const
/** Matches the size sets on Nailed by B's own measuring chart. */
export const SIZES = ['XS', 'S', 'M', 'L', 'Custom'] as const

export type Shape = (typeof SHAPES)[number]
export type Length = (typeof LENGTHS)[number]
export type Size = (typeof SIZES)[number]
