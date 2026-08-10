import { PRODUCTS, productsIn, type Product } from '@/data/products'

/**
 * The one set spotlighted in the "Featured set" section - the priciest
 * ready-made set, so it's the most detailed thing on the shelf.
 *
 * Chosen by rule rather than by slug so it survives the catalogue being
 * regenerated from Catlog. Shared with ReadyToShip, which sits directly above
 * it on the home page and filters this set out of its preview - otherwise the
 * same product could appear twice in a row.
 */
export function featuredSet(): Product | undefined {
  const sets = productsIn('ready-made-pressons')
  return [...sets].sort((a, b) => b.priceGhs - a.priceGhs)[0] ?? PRODUCTS[0]
}
